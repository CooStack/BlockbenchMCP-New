import { armMatrix, blocks, correctionMatrix, units } from './first-person.js'
import { thirdPersonCode } from './third-person-code.js'
import { headHeight } from './third-person.js'
import { mappingTarget as supported } from './mapping-help.js'
import { resolveViewAnimation } from './view-animation.js'

// 生成时按预览的同一规则解析；只为有视角后缀的动作生成分支。
function animationCases(animations) {
  const variants = new Map()
  for (const clip of animations) {
    if (/\.(fp|tp)$/.test(clip.name)) variants.set(clip.name.slice(0, -3), clip)
  }
  const literal = JSON.stringify
  return Array.from(variants, ([base, clip]) => {
    const fp = literal(resolveViewAnimation(animations, clip, 'fp')?.name ?? null)
    const tp = literal(resolveViewAnimation(animations, clip, 'tp')?.name ?? null)
    const shared = animations.some(item => item.name === base) ? literal(base) : 'null'
    const other = tp === shared ? shared : `third ? ${tp} : ${shared}`
    return `            case ${literal(base)} -> ${fp === shared ? other : `first ? ${fp} : ${other}`};\n`
  }).join('')
}

function javaMatrix(values) {
  const rows = [0, 4, 8, 12].map(i => values.slice(i, i + 4).map(n => `${n}F`).join(', '))
  return `new Matrix4f(\n                ${rows.join(',\n                ')})`
}

export function mappingCode({ config, arms, view, bindSpan, project }, options = {}) {
  const target = { ...supported }
  for (const [key, value] of Object.entries(options)) {
    if (!Object.hasOwn(supported, key) || typeof value !== 'string' || !/^[\w.+-]{1,64}$/.test(value)) throw Error(`目标参数 ${key} 无效，请用 minecraft、loader、mappings、geckolib 版本或标识字符串`)
    target[key] = value.toLowerCase()
  }
  const root = blocks(view)
  const cases = animationCases(project?.animations ?? [])
  const fallback = '(fp && !first || tp && !third) ? null : action'
  const selection = `        if (action == null || action.isEmpty()) return null;
        boolean fp = action.endsWith(".fp");
        boolean tp = action.endsWith(".tp");
${cases ? `        String base = fp || tp ? action.substring(0, action.length() - 3) : action;
        return switch (base) {
${cases}            default -> ${fallback};
        };` : `        return ${fallback};`}`
  const first = config.firstAdjust && blocks(correctionMatrix(config.firstAdjust))
  const third = config.thirdAdjust && blocks(correctionMatrix(config.thirdAdjust))
  const span = arms.length === 2 ? Math.fround(bindSpan / units) : undefined
  const focal = 1 / Math.tan(config.fov * Math.PI / 360)
  const parts = arms.map(arm => ({
    name: arm.group.name, side: arm.side,
    wide: blocks(armMatrix(arm, false)), slim: blocks(armMatrix(arm, true))
  }))
  if (Object.keys(supported).some(k => target[k] !== supported[k])) {
    return `接入伪代码（未适配目标 ${JSON.stringify(target)}，非 Java 源码）
第三人称为通用玩家层模板，不含工程的根轨混合。需沿用实际驱动，勿直接覆盖现有玩家层。
矩阵按列存储，列向量，单位格；+X 右、+Y 上、-Z 前。Geo 模型按 Blockbench 轴向解码。
view = ${JSON.stringify(root)}
arms = ${JSON.stringify(parts)}
在物品控制器中按实际绘制上下文选择动作：仅第一人称持物时 first=true，仅第三人称持物时 third=true，其他显示位两者均为 false。只回退到同名共享动作。动作时钟由调用方同步。
animationName(action, first, third):
${selection}
返回 null 时停止该视角的控制器（PlayState.STOP），仅有片段名时才调用 thenPlay。
所有视角：只跳过 arms 中同名骨的直属灰模盒；继续采样轨道和遍历子骨。以下 B、A 每帧在控制器混合完成后计算，两个分支独立。
B(arm) = 从根到 arm.name 逐骨累乘(平移、移到轴、旋转、缩放、移回) * T(本骨绝对轴点 / ${units})。相当于逐骨 prepMatrixForBone，最后 translateToPivotPoint 一次。缺骨、本骨隐藏或父级隐藏子骨时跳过该臂。
A(arm) = B(arm) * (持有者细臂 ? arm.slim : arm.wide)。仅原版手臂需要的轴翻转和掌心偏移已包含在这两个矩阵中。
掌(arm) = ((右?-1:1)*(slim?0.5:1),8,0)/16。修正(root,C)：若 C 为空，返回 root；否则 p = root * A(${config.primary}) * 点(掌(${config.primary}))，返回 T(p) * C * T(-p) * root。每帧取当下主握点，不叠加上帧修正。
firstAdjust = ${JSON.stringify(first ?? null)}
thirdAdjust = ${JSON.stringify(third ?? null)}
if 第一人称且当前物理持物侧 == ${config.primary}:
  透视投影(垂直角=${config.fov}°, 宽高比=${config.aspect}, near=0.05, far=1024)
  eyeRoot = 修正(view,firstAdjust)。局部栈重置为 inverse(着色器全局 ModelView) * eyeRoot，抵消外层相机、持物、摇晃、展示位和居中变换。
  按当前混合完成的骨架画物品。以下 M 是最终眼空间矩阵，若全局 ModelView 仍在，提交前同样左乘它的逆。
  for arm in arms:
    M = eyeRoot * A(arm)${first?' * T(掌(arm)) * S(1/'+config.firstAdjust.scale+') * T(-掌(arm))，抵消物品倍率，保持真手大小':''}
    用 M 画对应侧姿态清零、缩放为 1 的玩家臂${config.sleeves ? '和已启用的同侧袖层' : ''}，最后恢复共享状态。
if 第三人称且当前物理持物侧 == ${config.primary}:
  客户端为宽、细玩家注册玩家层。玩家绘制前，按当前被绘玩家主臂方向选槽，仅接管使用本渲染器的该栈。旁观、隐身、胸甲槽非空${parts.length === 2 ? '或另一手非空' : ''}时回退。
  暂隐绑定侧的臂和袖，常规持物层只跳过该栈该侧。玩家层用 P = 玩家模型局部栈 * T(0,24/16,0) * S(-1,-1,1)，不叠加 translateToHand、展示位、物品居中或第一人称投影。
  控制器只求值一次，首个顶层骨提交前取 root = 修正(T(0,(${headHeight}-head.y)/16,0) * view,thirdAdjust)。
  for arm in ${[config.primary,...parts.map(p=>p.side).filter(s=>s!==config.primary)].join(' → ')}:
    raw = root * A(arm)；part 取本帧同侧玩家臂。肩 = (-part.x,24-part.y,part.z)/16，掌 = ((右?-1:1)*(slim?0.5:1),8,0)/16。目标 = raw * 点(掌)。
${parts.length === 2 ? `    辅助侧且双臂有效时，先拟合双手：A = 已解出的主掌，G = 目标 - A，r = |G|，N = 肩 - A，d = |N|，L = |掌|。
      松手量 t = max(abs(r / ${config.thirdAdjust?.scale ?? 1} - ${span}), abs(d-L)-r, r-d-L) / (2/16)。若 t >= 1 或 min(d,r) < 1e-5/16，跳过拟合。
      N 归一化，h = clamp((r²+d²-L²)/(2d), -r, r)。V = G - N*(G·N)，共线过渡带 b = min(r,L)/8。
      若 |V| < b：V += b*(1-|V|²/b²)² * (0,-N.z²,-1)，再投影 V -= N*(V·N)。t = max(t,1-4*|V|/b)，若 t >= 1 则跳过拟合。
      F = h*N + sqrt(r²-h²)*normalize(V)。W = slerp(从 G 到 F 的最短弧, 单位旋转, t²*(3-2t))。
      root 和 raw 都左乘 T(A)*W*T(-A)，按新 raw 重算目标。保持主掌位置和物品尺寸。
` : ''}    x = normalize(raw列0)，z = normalize(x × raw列1)，任一零向量则跳过该臂。R = 列矩阵(x, z × x, z)。
    a = normalize(R * 掌)，d = 目标 - 肩。${parts.length===2?'仅辅助臂：d.z = min(d.z, -max(0, 右?-d.x:d.x, 2/16-abs(d.y)))，保留原目标算误差。':''}若 |d|² <= 1e-10/256，Q 取单位旋转；否则 b = normalize(d)，Q = normalize(四元数(a × b, 1 + a·b))。
    当 a·b < -0.999999 时改用 180° 旋转，轴为 normalize(|a.x| > |a.z| ? (-a.y,a.x,0) : (0,-a.z,a.y))。
    arm.pose = T(肩) * Q * R；仅 ${config.primary} 侧令 root = T(arm.pose * 点(掌) - 目标) * root。两臂均为原长直臂。
  每个顶层骨用 P * root 画一次，子骨继承。物品提交后以 P * arm.pose 画姿态清零、缩放为 1 的同侧真手${config.sleeves ? '和玩家已开启的袖层' : '，不画袖层'}。finally 或玩家绘制结束时恢复可见性、姿态、栈和接管标记。
  接入实际根轨混合后再用 show.thirdPerson.itemRoot 与 arms[].matrix 校验，不含 P。`
  }
  const proxies = parts.map(p => `"${p.name}".equals(bone.getName())`).join(' || ')
  const calls = parts.map(p => `        drawArm(stack, buffers, light, player, renderer, ${p.side === 'right'},
                thirdModel == null ? ${first ? 'firstArm' : 'sampledArm'}(model, ${p.side === 'right'}, slim) : ${p.side === config.primary ? 'primaryArm' : 'supportArm'});`).join('\n')
  const sample = parts.map((p,i) => `        ${i === 0 && parts.length === 2 ? 'if (right) ' : ''}return sample(model, "${p.name}", slim ? ${javaMatrix(p.slim)} : ${javaMatrix(p.wide)});`).join('\n')
  return `import com.mojang.blaze3d.systems.RenderSystem;
import com.mojang.blaze3d.vertex.PoseStack;
import com.mojang.blaze3d.vertex.VertexConsumer;
import java.util.IdentityHashMap;
import java.util.Map;
import net.minecraft.client.Minecraft;
import net.minecraft.client.model.PlayerModel;
import net.minecraft.client.model.geom.ModelPart;
import net.minecraft.client.model.geom.PartPose;
import net.minecraft.client.player.AbstractClientPlayer;
import net.minecraft.client.renderer.MultiBufferSource;
import net.minecraft.client.renderer.RenderType;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.client.renderer.entity.player.PlayerRenderer;
import net.minecraft.client.renderer.texture.OverlayTexture;
import net.minecraft.client.resources.PlayerSkin;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.HumanoidArm;
${config.sleeves ? 'import net.minecraft.world.entity.player.PlayerModelPart;\n' : ''}import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemDisplayContext;
import net.minecraft.world.item.ItemStack;
import net.neoforged.bus.api.EventPriority;
import net.neoforged.bus.api.IEventBus;
import net.neoforged.neoforge.client.event.EntityRenderersEvent;
import net.neoforged.neoforge.client.event.RenderLivingEvent;
import net.neoforged.neoforge.client.event.RenderPlayerEvent;
import net.neoforged.neoforge.common.NeoForge;
import org.joml.Matrix3f;
import org.joml.Matrix4f;
import org.joml.Quaternionf;
import org.joml.Vector3f;
import software.bernie.geckolib.animatable.GeoAnimatable;
import software.bernie.geckolib.animatable.client.GeoRenderProvider;
import software.bernie.geckolib.animation.AnimationState;
import software.bernie.geckolib.cache.object.BakedGeoModel;
import software.bernie.geckolib.cache.object.GeoBone;
import software.bernie.geckolib.constant.DataTickets;
import software.bernie.geckolib.model.GeoModel;
import software.bernie.geckolib.renderer.GeoItemRenderer;
import software.bernie.geckolib.util.RenderUtil;

/**
 * Minecraft 1.21.1 · NeoForge · Mojmap · GeckoLib 4.8.4 · 仅客户端渲染线程。
 * 持物时最终选中的物品模型（含 overrides 分支）须启用自定义渲染，例如 {@code {"parent":"builtin/entity"}}。
 * 普通 item/generated 或 item/handheld 模型会绕过第一人称渲染器，并可能在第三人称重复绘制。
 * 在 GeoItem 物品类里接入（导入 {@link java.util.function.Consumer}，替换 MyItemModel，已有提供器则仅替换其渲染器实例）：
 * <pre>{@code
 * @Override
 * public void createGeoRenderer(Consumer<GeoRenderProvider> consumer) {
 *     consumer.accept(MappedItemRenderer.provider(new MyItemModel()));
 * }
 * }</pre>
 * 绑定 ${config.primary} 物理持物侧；客户端模组构造阶段调用一次 {@code MappedItemRenderer.installThirdPerson(modBus)} 启用第三人称。
 * modBus 是模组事件总线；安装器自行注册玩家层与游戏事件。勿再叠加 translateToHand、物品展示位或渲染第二份物品。
 * 此通用模板不含工程的根轨混合，勿覆盖已有玩家层。接入实际驱动后再对照 show：thirdRoot 对应 thirdPerson.itemRoot，
 * primaryArm${parts.length === 2 ? '、supportArm 依次' : ''}对应 thirdPerson.arms 中的 matrix。均为玩家脚底局部矩阵（列主序、平移为格），不含父栈。
 * 胸甲槽非空${parts.length === 2 ? '或另一手有物品' : ''}时第三人称回退原版。双手第一人称由物品逻辑协调另一槽。其他显示位只隐藏灰模。
 * 参考镜头：垂直 ${config.fov}°，宽高比 ${config.aspect}，近面 0.05 格，预览为${config.slim ? '细' : '宽'}臂。对照时使用相同宽高比和玩家外观。
 * @param <T> 当前物品的可动画类型
 */
public class MappedItemRenderer<T extends Item & GeoAnimatable> extends GeoItemRenderer<T> {
    /** 传入此物品的模型，例如 {@code new MappedItemRenderer<>(model)}。 */
    public MappedItemRenderer(GeoModel<T> model) {
        super(model);
    }

    /** 为该物品惰性创建并复用渲染器，控制器仍由原物品注册。 */
    public static <I extends Item & GeoAnimatable> GeoRenderProvider provider(GeoModel<I> model) {
        return new GeoRenderProvider() {
            private MappedItemRenderer<I> renderer;

            @Override
            public MappedItemRenderer<I> getGeoItemRenderer() {
                if (renderer == null) renderer = new MappedItemRenderer<>(model);
                return renderer;
            }
        };
    }

    /**
     * GeoItem 覆写 {@code isPerspectiveAware()} 返回 true，使各显示位使用独立控制器状态。
     * 持物优先本视角片段，其他显示位只用共享动作。增删或改名后请重新生成。调用方同步进度并去重事件。
     * 在客户端物品控制器的谓词内先判空，缺少片段时停止该控制器：
     * <pre>{@code
     * String clip = MappedItemRenderer.animationName(state, "animation.reload");
     * if (clip == null) return PlayState.STOP;
     * return state.setAndContinue(RawAnimation.begin().thenPlay(clip));
     * }</pre>
     * @param state 本次物品绘制的动画状态
     * @param action 完整基础动画名，也可传入带 .fp 或 .tp 的片段名
     * @return 当前视角的动画名，缺少可用片段时返回 null。未列出的基础名原样返回，专用名仅限本侧。
     */
    public static String animationName(AnimationState<?> state, String action) {
        ItemDisplayContext context = state.getData(DataTickets.ITEM_RENDER_PERSPECTIVE);
        boolean first = context == ItemDisplayContext.FIRST_PERSON_LEFT_HAND || context == ItemDisplayContext.FIRST_PERSON_RIGHT_HAND;
        boolean third = context == ItemDisplayContext.THIRD_PERSON_LEFT_HAND || context == ItemDisplayContext.THIRD_PERSON_RIGHT_HAND;
${selection}
    }

    /** 物理侧由显示上下文决定，与主副手槽分开。 */
    private boolean mapped() {
        return renderPerspective == ItemDisplayContext.FIRST_PERSON_${config.primary.toUpperCase()}_HAND;
    }

    /** {@inheritDoc} 在初次绘制的局部栈中替换外层偏移；重绘层继承同一根矩阵。 */
    @Override
    public void preRender(PoseStack stack, T item, BakedGeoModel model, MultiBufferSource buffers,
                          VertexConsumer vertices, boolean repeat, float partial, int light, int overlay, int color) {
        if (thirdModel == null && active != null && currentItemStack == active.held
                && renderPerspective == ItemDisplayContext.THIRD_PERSON_${config.primary.toUpperCase()}_HAND && !repeat) {
            thirdModel = model;
            // 玩家层的原点在颈部。保留父栈，跳过 GeoItemRenderer 默认的物品居中。
            itemRenderTranslations = new Matrix4f(stack.last().pose());
            stack.translate(0, 24F / 16F, 0);
            stack.scale(-1, -1, 1);
            return;
        }
        super.preRender(stack, item, model, buffers, vertices, repeat, partial, light, overlay, color);
        if (!mapped() || repeat) return;
        stack.setIdentity();
        // GameRenderer 把相机同时放在全局 ModelView 和局部栈的逆变换中。重置后补回后者。
        stack.mulPose(new Matrix4f(RenderSystem.getModelViewMatrix()).invert());
        // 和预览一致：镜框居中等比放入窗口。只调当前绘制的焦距，多出的区域保留自然视野。
        Matrix4f projection = RenderSystem.getProjectionMatrix();
        float zoom = Math.min(${Math.fround(focal / config.aspect)}F / projection.m00(), ${Math.fround(focal)}F / projection.m11());
        stack.scale(zoom, zoom, 1F);
        ${first ? 'firstModel = model;\n        firstRoot = null; // 动画求值后，再以本帧主握点校准。' : 'stack.mulPose(view());'}
    }

    /** 两种视角共用的模型到眼空间矩阵，平移已换算为格。 */
    private static Matrix4f view() {
        return ${javaMatrix(root)};
    }

    /** 只采样已绑定的物理侧；宽细手使用各自的掌心偏移。 */
    private static Matrix4f sampledArm(BakedGeoModel model, boolean right, boolean slim) {
${sample}
    }

    /** {@inheritDoc} 只屏蔽代理盒，保留本骨轨道、子骨和物品递归。 */
    @Override
    public void renderCubesOfBone(PoseStack stack, GeoBone bone, VertexConsumer vertices, int light, int overlay, int color) {
        if (${proxies}) return;
        super.renderCubesOfBone(stack, bone, vertices, light, overlay, color);
    }

    /** {@inheritDoc} 物品提交完成后再切换皮肤缓冲，复用本帧已经求值的骨架。 */
    @Override
    public void postRender(PoseStack stack, T item, BakedGeoModel model, MultiBufferSource buffers,
                           VertexConsumer vertices, boolean repeat, float partial, int light, int overlay, int color) {
        super.postRender(stack, item, model, buffers, vertices, repeat, partial, light, overlay, color);
        if (repeat || (!mapped() && thirdModel == null)) return;
        Minecraft mc = Minecraft.getInstance();
        AbstractClientPlayer player = thirdModel == null ? mc.player : active.player;
        if (player == null || player.isInvisible()) return;
        PlayerRenderer renderer;
        if (thirdModel != null) {
            if (thirdRoot == null) solvePlayer();
            renderer = active.renderer;
        } else if (mc.getEntityRenderDispatcher().getRenderer(player) instanceof PlayerRenderer local) renderer = local;
        else return;
        boolean slim = player.getSkin().model() == PlayerSkin.Model.SLIM;
${calls}
    }

    /** 从根到本骨各应用一次变换，不重复计算控制器。 */
    private static boolean applyChain(PoseStack stack, GeoBone bone) {
        GeoBone parent = bone.getParent();
        if (parent != null && (parent.isHidingChildren() || !applyChain(stack, parent))) return false;
        RenderUtil.prepMatrixForBone(stack, bone);
        return true;
    }

    /** 父链与轴点各应用一次，保持原本已求值的骨姿。 */
    private static Matrix4f sample(BakedGeoModel model, String name, Matrix4f local) {
        GeoBone bone = model.getBone(name).orElse(null);
        PoseStack chain = new PoseStack();
        if (bone == null || bone.isHidden() || !applyChain(chain, bone)) return null;
        RenderUtil.translateToPivotPoint(chain, bone);
        return chain.last().pose().mul(local);
    }

    /** 在当前视角的局部栈中接入对应侧的原版手臂和袖层。 */
    private static void drawArm(PoseStack stack, MultiBufferSource buffers, int light,
                                AbstractClientPlayer player, PlayerRenderer renderer, boolean right, Matrix4f pose) {
        if (pose == null) return;
        stack.pushPose();
        try {
            stack.mulPose(pose);
            var skin = player.getSkin().texture();
            var parts = renderer.getModel();
            drawPart(stack, right ? parts.rightArm : parts.leftArm, buffers.getBuffer(RenderType.entitySolid(skin)), light);
${config.sleeves ? `            if (player.isModelPartShown(right ? PlayerModelPart.RIGHT_SLEEVE : PlayerModelPart.LEFT_SLEEVE)) {
                drawPart(stack, right ? parts.rightSleeve : parts.leftSleeve, buffers.getBuffer(RenderType.entityTranslucent(skin)), light);
            }` : ''}
        } finally {
            stack.popPose();
        }
    }

    /** 借用玩家部件，撤销原肩轴、姿态和缩放；即使异常也还原共享模型。 */
    private static void drawPart(PoseStack stack, ModelPart part, VertexConsumer vertices, int light) {
        PartPose old = part.storePose();
        float x = part.xScale, y = part.yScale, z = part.zScale;
        boolean visible = part.visible, skip = part.skipDraw;
        try {
            part.loadPose(PartPose.ZERO);
            part.visible = true;
            part.skipDraw = false;
            part.render(stack, vertices, light, OverlayTexture.NO_OVERLAY);
        } finally {
            part.loadPose(old);
            part.xScale = x;
            part.yScale = y;
            part.zScale = z;
            part.visible = visible;
            part.skipDraw = skip;
        }
    }
${thirdPersonCode(config, first && javaMatrix(first), third && javaMatrix(third), span)}}
`
}
