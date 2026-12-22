import { headHeight } from './third-person.js'

// 独立的玩家层提供真实的模型局部栈，避免从物品 JSON 展示变换倒推玩家姿态。
export function thirdPersonCode({primary, right, left, firstAdjust, thirdAdjust}, first, third, span) {
  const side = primary.toUpperCase()
  const both = right && left
  const selected = [right && 'right', left && 'left'].filter(Boolean)
  const parts = selected.flatMap(s => [`parts.${s}Arm`, `parts.${s}Sleeve`]).join(', ')
  return `    /** 在客户端模组构造阶段调用一次，例如 {@code MappedItemRenderer.installThirdPerson(modBus)}。 */
    public static void installThirdPerson(IEventBus modBus) {
        Map<PlayerRenderer, HandLayer> layers = new IdentityHashMap<>();
        modBus.addListener((EntityRenderersEvent.AddLayers event) -> {
            layers.clear();
            for (var skin : event.getSkins()) {
                PlayerRenderer renderer = event.getSkin(skin);
                if (renderer == null || layers.containsKey(renderer)) continue;
                HandLayer layer = new HandLayer(renderer);
                if (renderer.addLayer(layer)) layers.put(renderer, layer);
            }
        });
        NeoForge.EVENT_BUS.addListener(EventPriority.LOWEST, (RenderLivingEvent.Pre<?, ?> event) -> {
            HandLayer layer = layers.get(event.getRenderer());
            if (layer != null && event.getEntity() instanceof AbstractClientPlayer player) layer.begin(player);
        });
        NeoForge.EVENT_BUS.addListener((RenderPlayerEvent.Post event) -> {
            HandLayer layer = layers.get(event.getRenderer());
            if (layer != null && layer.player == event.getEntity()) layer.end();
        });
    }

    /** 当前接管的玩家层，仅持有到本次玩家渲染结束。 */
    private HandLayer active;

    /** 玩家默认持物层不重复画已经交给附加层的那一个栈。 */
    @Override
    public void renderByItem(ItemStack held, ItemDisplayContext context, PoseStack stack,
                             MultiBufferSource buffers, int light, int overlay) {
        if (active != null && active.held == held && context == ItemDisplayContext.THIRD_PERSON_${side}_HAND) return;
${first ? `        try {
            super.renderByItem(held, context, stack, buffers, light, overlay);
        } finally {
            firstModel = null;
            firstRoot = null;
        }` : '        super.renderByItem(held, context, stack, buffers, light, overlay);'}
    }

    /** 按物理侧匹配正在绘制的玩家，不从本地玩家猜持有者。 */
    private static final class HandLayer extends RenderLayer<AbstractClientPlayer, PlayerModel<AbstractClientPlayer>> {
        private final PlayerRenderer renderer;
        private final ModelPart[] managed;
        private final boolean[] visible;
        private AbstractClientPlayer player;
        private ItemStack held;
        private MappedItemRenderer<?> owner;

        private HandLayer(PlayerRenderer renderer) {
            super(renderer);
            this.renderer = renderer;
            var parts = renderer.getModel();
            managed = new ModelPart[] { ${parts} };
            visible = new boolean[managed.length];
        }

        /** 原版胸甲有独立手臂，无法只隐藏皮肤来替换；冲突时整套交回原版。 */
        private void begin(AbstractClientPlayer player) {
            if (owner != null || player.isSpectator() || player.isInvisible() || !player.getItemBySlot(EquipmentSlot.CHEST).isEmpty()) return;
            boolean main = player.getMainArm() == HumanoidArm.${side};
            ItemStack item = main ? player.getMainHandItem() : player.getOffhandItem();
${both ? `            if (!(main ? player.getOffhandItem() : player.getMainHandItem()).isEmpty()) return;
` : ''}            if (item.isEmpty() || !(GeoRenderProvider.of(item).getGeoItemRenderer() instanceof MappedItemRenderer<?> mapping)
                    || mapping.active != null) return;
            this.player = player;
            held = item;
            owner = mapping;
            mapping.active = this;
            for (int i = 0; i < managed.length; i++) {
                visible[i] = managed[i].visible;
                managed[i].visible = false;
            }
        }

        /** 附加层正常绘制或外层取消后恢复原来每个部件的开关。 */
        private void end() {
            if (owner == null) return;
            for (int i = 0; i < managed.length; i++) managed[i].visible = visible[i];
            owner.active = null;
            owner = null;
            player = null;
            held = null;
        }

        /** {@inheritDoc} */
        @Override
        public void render(PoseStack stack, MultiBufferSource buffers, int light, AbstractClientPlayer entity,
                           float walk, float speed, float partial, float age, float yaw, float pitch) {
            if (entity != player) return;
            try {
                owner.renderPlayerItem(stack, buffers, light);
            } finally {
                end();
            }
        }
    }

    /** 仅附加层调用，绕开常规持物路径的去重。 */
    private void renderPlayerItem(PoseStack stack, MultiBufferSource buffers, int light) {
        try {
            super.renderByItem(active.held, ItemDisplayContext.THIRD_PERSON_${side}_HAND, stack, buffers, light, OverlayTexture.NO_OVERLAY);
        } finally {
            thirdModel = null;
            thirdRoot = null;
        }
    }

    /** 仅在本次玩家层绘制期间持有；控制器已求值后才读取骨姿。 */
    private BakedGeoModel thirdModel;
    private Matrix4f thirdRoot;
    private Matrix4f primaryArm;
${both ? '    private Matrix4f supportArm;\n' : ''}
${first || third ? `    /** 物品以本帧主握点为中心，施加各视角自己的初始校准。 */
    private Matrix4f adjustRoot(Matrix4f root, BakedGeoModel model, boolean slim, Matrix4f correction) {
        Matrix4f arm = sampledArm(model, ${primary === 'right'}, slim);
        if (arm == null) return root;
        Vector3f p = new Vector3f(${primary === 'right' ? '-' : ''}(slim ? 0.5F : 1F), 8F, 0F).div(16F);
        root.transformPosition(arm.transformPosition(p));
        return new Matrix4f().translation(p).mul(correction).translate(-p.x, -p.y, -p.z).mul(root);
    }
` : ''}${first ? `
    private BakedGeoModel firstModel;
    private Matrix4f firstRoot;

    private Matrix4f firstArm(BakedGeoModel model, boolean right, boolean slim) {
        Matrix4f raw = sampledArm(model, right, slim);
        if (raw == null || firstRoot == null) return null;
        float x = (right ? -1F : 1F) * (slim ? 0.5F : 1F) / 16F;
        return new Matrix4f(firstRoot).mul(raw).translate(x, 0.5F, 0)
                .scale(${Math.fround(1/firstAdjust.scale)}F).translate(-x, -0.5F, 0);
    }
` : ''}
    /** 所有顶层骨共用相同的持物矩阵，子骨不重复应用。 */
    @Override
    public void renderRecursively(PoseStack stack, T item, GeoBone bone, RenderType type, MultiBufferSource buffers,
                                  VertexConsumer vertices, boolean repeat, float partial, int light, int overlay, int color) {
        boolean root = ${first ? '(thirdModel != null || firstModel != null)' : 'thirdModel != null'} && bone.getParent() == null;
        if (root) {
${first ? `            if (thirdModel == null && firstRoot == null) {
                var player = Minecraft.getInstance().player;
                boolean slim = player != null && player.getSkin().model() == PlayerSkin.Model.SLIM;
                firstRoot = adjustRoot(view(), firstModel, slim, ${first});
            }
` : ''}            if (thirdModel != null && thirdRoot == null) solvePlayer();
            stack.pushPose();
            stack.mulPose(${first ? 'thirdModel == null ? firstRoot : thirdRoot' : 'thirdRoot'});
        }
        try {
            super.renderRecursively(stack, item, bone, type, buffers, vertices, repeat, partial, light, overlay, color);
        } finally {
            if (root) stack.popPose();
        }
    }

    /** 与预览共用头部参考点；第一人称焦距不参与第三人称。 */
    private void solvePlayer() {
        var parts = active.renderer.getModel();
        boolean slim = active.player.getSkin().model() == PlayerSkin.Model.SLIM;
        thirdRoot = new Matrix4f().translation(0, (${headHeight}F - parts.head.y) / 16F, 0).mul(view());
${third ? `        thirdRoot = adjustRoot(thirdRoot, thirdModel, slim, ${third});\n` : ''}        Vector3f offset = new Vector3f();
        primaryArm = shoulder(parts.${primary}Arm, ${primary === 'right'}, slim, offset);
        thirdRoot.translateLocal(offset);
${both ? `        supportArm = shoulder(parts.${primary === 'right' ? 'left' : 'right'}Arm, ${primary !== 'right'}, slim, new Vector3f());\n` : ''}    }

    /** 把肩膀固定在当前玩家的实际肩轴，返回原长直臂的姿态和掌心修正量。 */
    private Matrix4f shoulder(ModelPart part, boolean right, boolean slim, Vector3f offset) {
        Matrix4f raw = sampledArm(thirdModel, right, slim);
        if (raw == null) return null;
        Vector3f pivot = new Vector3f(-part.x, 24F - part.y, part.z).div(16F);
        Vector3f palm = new Vector3f((right ? -1F : 1F) * (slim ? 0.5F : 1F), 8F, 0F).div(16F);
        Matrix4f world = new Matrix4f(thirdRoot).mul(raw);
${both ? `        boolean support = ${primary === 'right' ? '!right' : 'right'};
        if (support && primaryArm != null && world.getColumn(0, new Vector3f()).cross(world.getColumn(1, new Vector3f())).lengthSquared() > 0F) {
            Vector3f anchor = primaryArm.transformPosition(new Vector3f(-palm.x, palm.y, 0));
            Vector3f target = world.transformPosition(new Vector3f(palm));
            Matrix4f turn = fitSupport(anchor, target, pivot, palm.length(), ${span}F, ${Math.fround(thirdAdjust?.scale ?? 1)}F);
            if (turn != null) {
                thirdRoot.mulLocal(turn);
                world.mulLocal(turn);
            }
        }
` : ''}        return solveShoulder(world, pivot, palm, offset, ${both ? 'support' : 'false'});
    }

${both ? `    /**
     * 在双手可达的交圆上拟合握点；近共线时稳定选向，松手或方向抵消时平滑减弱修正。
     * @return 绕主掌的刚性修正；已松开或距离退化时返回 {@code null}
     */
    static Matrix4f fitSupport(Vector3f anchor, Vector3f target, Vector3f shoulder, float reach, float bindSpan, float scale) {
        Vector3f grip = new Vector3f(target).sub(anchor);
        float span = grip.length();
        float drift = Math.abs(span / scale - bindSpan);
        if (drift >= 2F / 16F || span < 1E-5F / 16F) return null;
        Vector3f axis = new Vector3f(shoulder).sub(anchor);
        float distance = axis.length();
        if (distance < 1E-5F / 16F) return null;
        axis.div(distance);
        float miss = Math.max(Math.abs(distance - reach) - span, span - distance - reach);
        float release = Math.max(drift, miss) / (2F / 16F);
        if (release >= 1F) return null;
        float along = Math.clamp((span * span + distance * distance - reach * reach) / (2F * distance), -span, span);
        Vector3f radial = new Vector3f(grip).fma(-grip.dot(axis), axis);
        // 偏好向前，接近前后轴时逐渐偏向下方。与预览一样只使用当前姿态。
        final float band = Math.min(span, reach) / 8F;
        final float radiusSq = radial.lengthSquared();
        if (radiusSq < band * band) {
            final float weight = 1F - radiusSq / (band * band);
            final float bias = band * weight * weight;
            radial.y -= bias * axis.z * axis.z;
            radial.z -= bias;
            radial.fma(-radial.dot(axis), axis);
            // 避免将抵消后的微小向量放大到交圆半径。
            release = Math.max(release, 1F - 4F * radial.length() / band);
            if (release >= 1F) return new Matrix4f();
        }
        Vector3f fitted = radial.normalize((float) Math.sqrt(span * span - along * along)).fma(along, axis);
        Quaternionf turn = swingTo(grip.normalize(), fitted.normalize());
        turn.slerp(new Quaternionf(), release * release * (3F - 2F * release));
        return new Matrix4f().translation(anchor).rotate(turn).translate(-anchor.x, -anchor.y, -anchor.z);
    }

` : ''}    /** 两单位方向间的最短弧；反向共线时与预览选取相同的转轴。 */
    private static Quaternionf swingTo(Vector3f from, Vector3f to) {
        if (from.dot(to) >= -0.999999F) return new Quaternionf().rotationTo(from, to);
        return (Math.abs(from.x) > Math.abs(from.z) ? new Quaternionf(-from.y, from.x, 0, 0)
                : new Quaternionf(0, -from.z, from.y, 0)).normalize();
    }

    /** 正交化去除剪切，最短弧摆向握点，保持轴向扭转。长度单位为格。 */
    static Matrix4f solveShoulder(Matrix4f raw, Vector3f pivot, Vector3f palm, Vector3f offset, boolean support) {
        Vector3f target = raw.transformPosition(new Vector3f(palm));
        Vector3f x = raw.getColumn(0, new Vector3f());
        Vector3f z = new Vector3f(x).cross(raw.getColumn(1, new Vector3f()));
        if (z.lengthSquared() == 0F) return null;
        x.normalize();
        z.normalize();
        Vector3f y = new Vector3f(z).cross(x);
        Matrix4f pose = new Matrix4f().set3x3(new Matrix3f(x, y, z));
        Vector3f to = new Vector3f(target).sub(pivot);
        if (support) {
            float inward = palm.x < 0F ? -to.x : to.x;
            to.z = Math.min(to.z, -Math.max(Math.max(0F, inward), 2F / 16F - Math.abs(to.y)));
        }
        if (to.lengthSquared() > 1E-10F / 256F) {
            Vector3f from = pose.transformDirection(new Vector3f(palm)).normalize();
            pose.rotateLocal(swingTo(from, to.normalize()));
        }
        pose.setTranslation(pivot);
        pose.transformPosition(palm, offset).sub(target);
        return pose;
    }
`
}
