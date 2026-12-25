(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/polygon-clipping/dist/polygon-clipping.umd.js
  var require_polygon_clipping_umd = __commonJS({
    "node_modules/polygon-clipping/dist/polygon-clipping.umd.js"(exports, module) {
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.polygonClipping = factory());
      })(exports, (function() {
        "use strict";
        /**
         * splaytree v3.1.2
         * Fast Splay tree for Node and browser
         *
         * @author Alexander Milevski <info@w8r.name>
         * @license MIT
         * @preserve
         */
        /*! *****************************************************************************
            Copyright (c) Microsoft Corporation. All rights reserved.
            Licensed under the Apache License, Version 2.0 (the "License"); you may not use
            this file except in compliance with the License. You may obtain a copy of the
            License at http://www.apache.org/licenses/LICENSE-2.0
        
            THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
            KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
            WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
            MERCHANTABLITY OR NON-INFRINGEMENT.
        
            See the Apache Version 2.0 License for specific language governing permissions
            and limitations under the License.
            ***************************************************************************** */
        function __generator(thisArg, body) {
          var _ = {
            label: 0,
            sent: function() {
              if (t[0] & 1) throw t[1];
              return t[1];
            },
            trys: [],
            ops: []
          }, f, y, t, g;
          return g = {
            next: verb(0),
            "throw": verb(1),
            "return": verb(2)
          }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
            return this;
          }), g;
          function verb(n) {
            return function(v) {
              return step([n, v]);
            };
          }
          function step(op) {
            if (f) throw new TypeError("Generator is already executing.");
            while (_) try {
              if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
              if (y = 0, t) op = [op[0] & 2, t.value];
              switch (op[0]) {
                case 0:
                case 1:
                  t = op;
                  break;
                case 4:
                  _.label++;
                  return {
                    value: op[1],
                    done: false
                  };
                case 5:
                  _.label++;
                  y = op[1];
                  op = [0];
                  continue;
                case 7:
                  op = _.ops.pop();
                  _.trys.pop();
                  continue;
                default:
                  if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                    _ = 0;
                    continue;
                  }
                  if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                    _.label = op[1];
                    break;
                  }
                  if (op[0] === 6 && _.label < t[1]) {
                    _.label = t[1];
                    t = op;
                    break;
                  }
                  if (t && _.label < t[2]) {
                    _.label = t[2];
                    _.ops.push(op);
                    break;
                  }
                  if (t[2]) _.ops.pop();
                  _.trys.pop();
                  continue;
              }
              op = body.call(thisArg, _);
            } catch (e) {
              op = [6, e];
              y = 0;
            } finally {
              f = t = 0;
            }
            if (op[0] & 5) throw op[1];
            return {
              value: op[0] ? op[1] : void 0,
              done: true
            };
          }
        }
        var Node = (
          /** @class */
          /* @__PURE__ */ (function() {
            function Node2(key, data) {
              this.next = null;
              this.key = key;
              this.data = data;
              this.left = null;
              this.right = null;
            }
            return Node2;
          })()
        );
        function DEFAULT_COMPARE(a, b) {
          return a > b ? 1 : a < b ? -1 : 0;
        }
        function splay(i, t, comparator) {
          var N = new Node(null, null);
          var l = N;
          var r = N;
          while (true) {
            var cmp2 = comparator(i, t.key);
            if (cmp2 < 0) {
              if (t.left === null) break;
              if (comparator(i, t.left.key) < 0) {
                var y = t.left;
                t.left = y.right;
                y.right = t;
                t = y;
                if (t.left === null) break;
              }
              r.left = t;
              r = t;
              t = t.left;
            } else if (cmp2 > 0) {
              if (t.right === null) break;
              if (comparator(i, t.right.key) > 0) {
                var y = t.right;
                t.right = y.left;
                y.left = t;
                t = y;
                if (t.right === null) break;
              }
              l.right = t;
              l = t;
              t = t.right;
            } else break;
          }
          l.right = t.left;
          r.left = t.right;
          t.left = N.right;
          t.right = N.left;
          return t;
        }
        function insert(i, data, t, comparator) {
          var node = new Node(i, data);
          if (t === null) {
            node.left = node.right = null;
            return node;
          }
          t = splay(i, t, comparator);
          var cmp2 = comparator(i, t.key);
          if (cmp2 < 0) {
            node.left = t.left;
            node.right = t;
            t.left = null;
          } else if (cmp2 >= 0) {
            node.right = t.right;
            node.left = t;
            t.right = null;
          }
          return node;
        }
        function split(key, v, comparator) {
          var left = null;
          var right = null;
          if (v) {
            v = splay(key, v, comparator);
            var cmp2 = comparator(v.key, key);
            if (cmp2 === 0) {
              left = v.left;
              right = v.right;
            } else if (cmp2 < 0) {
              right = v.right;
              v.right = null;
              left = v;
            } else {
              left = v.left;
              v.left = null;
              right = v;
            }
          }
          return {
            left,
            right
          };
        }
        function merge(left, right, comparator) {
          if (right === null) return left;
          if (left === null) return right;
          right = splay(left.key, right, comparator);
          right.left = left;
          return right;
        }
        function printRow(root, prefix, isTail, out, printNode) {
          if (root) {
            out("" + prefix + (isTail ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 ") + printNode(root) + "\n");
            var indent = prefix + (isTail ? "    " : "\u2502   ");
            if (root.left) printRow(root.left, indent, false, out, printNode);
            if (root.right) printRow(root.right, indent, true, out, printNode);
          }
        }
        var Tree = (
          /** @class */
          (function() {
            function Tree2(comparator) {
              if (comparator === void 0) {
                comparator = DEFAULT_COMPARE;
              }
              this._root = null;
              this._size = 0;
              this._comparator = comparator;
            }
            Tree2.prototype.insert = function(key, data) {
              this._size++;
              return this._root = insert(key, data, this._root, this._comparator);
            };
            Tree2.prototype.add = function(key, data) {
              var node = new Node(key, data);
              if (this._root === null) {
                node.left = node.right = null;
                this._size++;
                this._root = node;
              }
              var comparator = this._comparator;
              var t = splay(key, this._root, comparator);
              var cmp2 = comparator(key, t.key);
              if (cmp2 === 0) this._root = t;
              else {
                if (cmp2 < 0) {
                  node.left = t.left;
                  node.right = t;
                  t.left = null;
                } else if (cmp2 > 0) {
                  node.right = t.right;
                  node.left = t;
                  t.right = null;
                }
                this._size++;
                this._root = node;
              }
              return this._root;
            };
            Tree2.prototype.remove = function(key) {
              this._root = this._remove(key, this._root, this._comparator);
            };
            Tree2.prototype._remove = function(i, t, comparator) {
              var x;
              if (t === null) return null;
              t = splay(i, t, comparator);
              var cmp2 = comparator(i, t.key);
              if (cmp2 === 0) {
                if (t.left === null) {
                  x = t.right;
                } else {
                  x = splay(i, t.left, comparator);
                  x.right = t.right;
                }
                this._size--;
                return x;
              }
              return t;
            };
            Tree2.prototype.pop = function() {
              var node = this._root;
              if (node) {
                while (node.left) node = node.left;
                this._root = splay(node.key, this._root, this._comparator);
                this._root = this._remove(node.key, this._root, this._comparator);
                return {
                  key: node.key,
                  data: node.data
                };
              }
              return null;
            };
            Tree2.prototype.findStatic = function(key) {
              var current = this._root;
              var compare3 = this._comparator;
              while (current) {
                var cmp2 = compare3(key, current.key);
                if (cmp2 === 0) return current;
                else if (cmp2 < 0) current = current.left;
                else current = current.right;
              }
              return null;
            };
            Tree2.prototype.find = function(key) {
              if (this._root) {
                this._root = splay(key, this._root, this._comparator);
                if (this._comparator(key, this._root.key) !== 0) return null;
              }
              return this._root;
            };
            Tree2.prototype.contains = function(key) {
              var current = this._root;
              var compare3 = this._comparator;
              while (current) {
                var cmp2 = compare3(key, current.key);
                if (cmp2 === 0) return true;
                else if (cmp2 < 0) current = current.left;
                else current = current.right;
              }
              return false;
            };
            Tree2.prototype.forEach = function(visitor, ctx) {
              var current = this._root;
              var Q = [];
              var done = false;
              while (!done) {
                if (current !== null) {
                  Q.push(current);
                  current = current.left;
                } else {
                  if (Q.length !== 0) {
                    current = Q.pop();
                    visitor.call(ctx, current);
                    current = current.right;
                  } else done = true;
                }
              }
              return this;
            };
            Tree2.prototype.range = function(low, high, fn, ctx) {
              var Q = [];
              var compare3 = this._comparator;
              var node = this._root;
              var cmp2;
              while (Q.length !== 0 || node) {
                if (node) {
                  Q.push(node);
                  node = node.left;
                } else {
                  node = Q.pop();
                  cmp2 = compare3(node.key, high);
                  if (cmp2 > 0) {
                    break;
                  } else if (compare3(node.key, low) >= 0) {
                    if (fn.call(ctx, node)) return this;
                  }
                  node = node.right;
                }
              }
              return this;
            };
            Tree2.prototype.keys = function() {
              var keys = [];
              this.forEach(function(_a) {
                var key = _a.key;
                return keys.push(key);
              });
              return keys;
            };
            Tree2.prototype.values = function() {
              var values = [];
              this.forEach(function(_a) {
                var data = _a.data;
                return values.push(data);
              });
              return values;
            };
            Tree2.prototype.min = function() {
              if (this._root) return this.minNode(this._root).key;
              return null;
            };
            Tree2.prototype.max = function() {
              if (this._root) return this.maxNode(this._root).key;
              return null;
            };
            Tree2.prototype.minNode = function(t) {
              if (t === void 0) {
                t = this._root;
              }
              if (t) while (t.left) t = t.left;
              return t;
            };
            Tree2.prototype.maxNode = function(t) {
              if (t === void 0) {
                t = this._root;
              }
              if (t) while (t.right) t = t.right;
              return t;
            };
            Tree2.prototype.at = function(index3) {
              var current = this._root;
              var done = false;
              var i = 0;
              var Q = [];
              while (!done) {
                if (current) {
                  Q.push(current);
                  current = current.left;
                } else {
                  if (Q.length > 0) {
                    current = Q.pop();
                    if (i === index3) return current;
                    i++;
                    current = current.right;
                  } else done = true;
                }
              }
              return null;
            };
            Tree2.prototype.next = function(d) {
              var root = this._root;
              var successor = null;
              if (d.right) {
                successor = d.right;
                while (successor.left) successor = successor.left;
                return successor;
              }
              var comparator = this._comparator;
              while (root) {
                var cmp2 = comparator(d.key, root.key);
                if (cmp2 === 0) break;
                else if (cmp2 < 0) {
                  successor = root;
                  root = root.left;
                } else root = root.right;
              }
              return successor;
            };
            Tree2.prototype.prev = function(d) {
              var root = this._root;
              var predecessor = null;
              if (d.left !== null) {
                predecessor = d.left;
                while (predecessor.right) predecessor = predecessor.right;
                return predecessor;
              }
              var comparator = this._comparator;
              while (root) {
                var cmp2 = comparator(d.key, root.key);
                if (cmp2 === 0) break;
                else if (cmp2 < 0) root = root.left;
                else {
                  predecessor = root;
                  root = root.right;
                }
              }
              return predecessor;
            };
            Tree2.prototype.clear = function() {
              this._root = null;
              this._size = 0;
              return this;
            };
            Tree2.prototype.toList = function() {
              return toList(this._root);
            };
            Tree2.prototype.load = function(keys, values, presort) {
              if (values === void 0) {
                values = [];
              }
              if (presort === void 0) {
                presort = false;
              }
              var size2 = keys.length;
              var comparator = this._comparator;
              if (presort) sort(keys, values, 0, size2 - 1, comparator);
              if (this._root === null) {
                this._root = loadRecursive(keys, values, 0, size2);
                this._size = size2;
              } else {
                var mergedList = mergeLists(this.toList(), createList(keys, values), comparator);
                size2 = this._size + size2;
                this._root = sortedListToBST({
                  head: mergedList
                }, 0, size2);
              }
              return this;
            };
            Tree2.prototype.isEmpty = function() {
              return this._root === null;
            };
            Object.defineProperty(Tree2.prototype, "size", {
              get: function() {
                return this._size;
              },
              enumerable: true,
              configurable: true
            });
            Object.defineProperty(Tree2.prototype, "root", {
              get: function() {
                return this._root;
              },
              enumerable: true,
              configurable: true
            });
            Tree2.prototype.toString = function(printNode) {
              if (printNode === void 0) {
                printNode = function(n) {
                  return String(n.key);
                };
              }
              var out = [];
              printRow(this._root, "", true, function(v) {
                return out.push(v);
              }, printNode);
              return out.join("");
            };
            Tree2.prototype.update = function(key, newKey, newData) {
              var comparator = this._comparator;
              var _a = split(key, this._root, comparator), left = _a.left, right = _a.right;
              if (comparator(key, newKey) < 0) {
                right = insert(newKey, newData, right, comparator);
              } else {
                left = insert(newKey, newData, left, comparator);
              }
              this._root = merge(left, right, comparator);
            };
            Tree2.prototype.split = function(key) {
              return split(key, this._root, this._comparator);
            };
            Tree2.prototype[Symbol.iterator] = function() {
              var current, Q, done;
              return __generator(this, function(_a) {
                switch (_a.label) {
                  case 0:
                    current = this._root;
                    Q = [];
                    done = false;
                    _a.label = 1;
                  case 1:
                    if (!!done) return [3, 6];
                    if (!(current !== null)) return [3, 2];
                    Q.push(current);
                    current = current.left;
                    return [3, 5];
                  case 2:
                    if (!(Q.length !== 0)) return [3, 4];
                    current = Q.pop();
                    return [4, current];
                  case 3:
                    _a.sent();
                    current = current.right;
                    return [3, 5];
                  case 4:
                    done = true;
                    _a.label = 5;
                  case 5:
                    return [3, 1];
                  case 6:
                    return [
                      2
                      /*return*/
                    ];
                }
              });
            };
            return Tree2;
          })()
        );
        function loadRecursive(keys, values, start, end) {
          var size2 = end - start;
          if (size2 > 0) {
            var middle = start + Math.floor(size2 / 2);
            var key = keys[middle];
            var data = values[middle];
            var node = new Node(key, data);
            node.left = loadRecursive(keys, values, start, middle);
            node.right = loadRecursive(keys, values, middle + 1, end);
            return node;
          }
          return null;
        }
        function createList(keys, values) {
          var head = new Node(null, null);
          var p = head;
          for (var i = 0; i < keys.length; i++) {
            p = p.next = new Node(keys[i], values[i]);
          }
          p.next = null;
          return head.next;
        }
        function toList(root) {
          var current = root;
          var Q = [];
          var done = false;
          var head = new Node(null, null);
          var p = head;
          while (!done) {
            if (current) {
              Q.push(current);
              current = current.left;
            } else {
              if (Q.length > 0) {
                current = p = p.next = Q.pop();
                current = current.right;
              } else done = true;
            }
          }
          p.next = null;
          return head.next;
        }
        function sortedListToBST(list4, start, end) {
          var size2 = end - start;
          if (size2 > 0) {
            var middle = start + Math.floor(size2 / 2);
            var left = sortedListToBST(list4, start, middle);
            var root = list4.head;
            root.left = left;
            list4.head = list4.head.next;
            root.right = sortedListToBST(list4, middle + 1, end);
            return root;
          }
          return null;
        }
        function mergeLists(l1, l2, compare3) {
          var head = new Node(null, null);
          var p = head;
          var p1 = l1;
          var p2 = l2;
          while (p1 !== null && p2 !== null) {
            if (compare3(p1.key, p2.key) < 0) {
              p.next = p1;
              p1 = p1.next;
            } else {
              p.next = p2;
              p2 = p2.next;
            }
            p = p.next;
          }
          if (p1 !== null) {
            p.next = p1;
          } else if (p2 !== null) {
            p.next = p2;
          }
          return head.next;
        }
        function sort(keys, values, left, right, compare3) {
          if (left >= right) return;
          var pivot = keys[left + right >> 1];
          var i = left - 1;
          var j = right + 1;
          while (true) {
            do
              i++;
            while (compare3(keys[i], pivot) < 0);
            do
              j--;
            while (compare3(keys[j], pivot) > 0);
            if (i >= j) break;
            var tmp = keys[i];
            keys[i] = keys[j];
            keys[j] = tmp;
            tmp = values[i];
            values[i] = values[j];
            values[j] = tmp;
          }
          sort(keys, values, left, j, compare3);
          sort(keys, values, j + 1, right, compare3);
        }
        const isInBbox = (bbox, point4) => {
          return bbox.ll.x <= point4.x && point4.x <= bbox.ur.x && bbox.ll.y <= point4.y && point4.y <= bbox.ur.y;
        };
        const getBboxOverlap = (b1, b2) => {
          if (b2.ur.x < b1.ll.x || b1.ur.x < b2.ll.x || b2.ur.y < b1.ll.y || b1.ur.y < b2.ll.y) return null;
          const lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
          const upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
          const lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
          const upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
          return {
            ll: {
              x: lowerX,
              y: lowerY
            },
            ur: {
              x: upperX,
              y: upperY
            }
          };
        };
        let epsilon$1 = Number.EPSILON;
        if (epsilon$1 === void 0) epsilon$1 = Math.pow(2, -52);
        const EPSILON_SQ = epsilon$1 * epsilon$1;
        const cmp = (a, b) => {
          if (-epsilon$1 < a && a < epsilon$1) {
            if (-epsilon$1 < b && b < epsilon$1) {
              return 0;
            }
          }
          const ab = a - b;
          if (ab * ab < EPSILON_SQ * a * b) {
            return 0;
          }
          return a < b ? -1 : 1;
        };
        class PtRounder {
          constructor() {
            this.reset();
          }
          reset() {
            this.xRounder = new CoordRounder();
            this.yRounder = new CoordRounder();
          }
          round(x, y) {
            return {
              x: this.xRounder.round(x),
              y: this.yRounder.round(y)
            };
          }
        }
        class CoordRounder {
          constructor() {
            this.tree = new Tree();
            this.round(0);
          }
          // Note: this can rounds input values backwards or forwards.
          //       You might ask, why not restrict this to just rounding
          //       forwards? Wouldn't that allow left endpoints to always
          //       remain left endpoints during splitting (never change to
          //       right). No - it wouldn't, because we snap intersections
          //       to endpoints (to establish independence from the segment
          //       angle for t-intersections).
          round(coord) {
            const node = this.tree.add(coord);
            const prevNode = this.tree.prev(node);
            if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
              this.tree.remove(coord);
              return prevNode.key;
            }
            const nextNode = this.tree.next(node);
            if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
              this.tree.remove(coord);
              return nextNode.key;
            }
            return coord;
          }
        }
        const rounder = new PtRounder();
        const epsilon = 11102230246251565e-32;
        const splitter = 134217729;
        const resulterrbound = (3 + 8 * epsilon) * epsilon;
        function sum(elen, e, flen, f, h) {
          let Q, Qnew, hh, bvirt;
          let enow = e[0];
          let fnow = f[0];
          let eindex = 0;
          let findex = 0;
          if (fnow > enow === fnow > -enow) {
            Q = enow;
            enow = e[++eindex];
          } else {
            Q = fnow;
            fnow = f[++findex];
          }
          let hindex = 0;
          if (eindex < elen && findex < flen) {
            if (fnow > enow === fnow > -enow) {
              Qnew = enow + Q;
              hh = Q - (Qnew - enow);
              enow = e[++eindex];
            } else {
              Qnew = fnow + Q;
              hh = Q - (Qnew - fnow);
              fnow = f[++findex];
            }
            Q = Qnew;
            if (hh !== 0) {
              h[hindex++] = hh;
            }
            while (eindex < elen && findex < flen) {
              if (fnow > enow === fnow > -enow) {
                Qnew = Q + enow;
                bvirt = Qnew - Q;
                hh = Q - (Qnew - bvirt) + (enow - bvirt);
                enow = e[++eindex];
              } else {
                Qnew = Q + fnow;
                bvirt = Qnew - Q;
                hh = Q - (Qnew - bvirt) + (fnow - bvirt);
                fnow = f[++findex];
              }
              Q = Qnew;
              if (hh !== 0) {
                h[hindex++] = hh;
              }
            }
          }
          while (eindex < elen) {
            Qnew = Q + enow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (enow - bvirt);
            enow = e[++eindex];
            Q = Qnew;
            if (hh !== 0) {
              h[hindex++] = hh;
            }
          }
          while (findex < flen) {
            Qnew = Q + fnow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (fnow - bvirt);
            fnow = f[++findex];
            Q = Qnew;
            if (hh !== 0) {
              h[hindex++] = hh;
            }
          }
          if (Q !== 0 || hindex === 0) {
            h[hindex++] = Q;
          }
          return hindex;
        }
        function estimate(elen, e) {
          let Q = e[0];
          for (let i = 1; i < elen; i++) Q += e[i];
          return Q;
        }
        function vec4(n) {
          return new Float64Array(n);
        }
        const ccwerrboundA = (3 + 16 * epsilon) * epsilon;
        const ccwerrboundB = (2 + 12 * epsilon) * epsilon;
        const ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
        const B = vec4(4);
        const C1 = vec4(8);
        const C2 = vec4(12);
        const D = vec4(16);
        const u = vec4(4);
        function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
          let acxtail, acytail, bcxtail, bcytail;
          let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u3;
          const acx = ax - cx;
          const bcx = bx - cx;
          const acy = ay - cy;
          const bcy = by - cy;
          s1 = acx * bcy;
          c = splitter * acx;
          ahi = c - (c - acx);
          alo = acx - ahi;
          c = splitter * bcy;
          bhi = c - (c - bcy);
          blo = bcy - bhi;
          s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
          t1 = acy * bcx;
          c = splitter * acy;
          ahi = c - (c - acy);
          alo = acy - ahi;
          c = splitter * bcx;
          bhi = c - (c - bcx);
          blo = bcx - bhi;
          t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
          _i = s0 - t0;
          bvirt = s0 - _i;
          B[0] = s0 - (_i + bvirt) + (bvirt - t0);
          _j = s1 + _i;
          bvirt = _j - s1;
          _0 = s1 - (_j - bvirt) + (_i - bvirt);
          _i = _0 - t1;
          bvirt = _0 - _i;
          B[1] = _0 - (_i + bvirt) + (bvirt - t1);
          u3 = _j + _i;
          bvirt = u3 - _j;
          B[2] = _j - (u3 - bvirt) + (_i - bvirt);
          B[3] = u3;
          let det = estimate(4, B);
          let errbound = ccwerrboundB * detsum;
          if (det >= errbound || -det >= errbound) {
            return det;
          }
          bvirt = ax - acx;
          acxtail = ax - (acx + bvirt) + (bvirt - cx);
          bvirt = bx - bcx;
          bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
          bvirt = ay - acy;
          acytail = ay - (acy + bvirt) + (bvirt - cy);
          bvirt = by - bcy;
          bcytail = by - (bcy + bvirt) + (bvirt - cy);
          if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
            return det;
          }
          errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
          det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
          if (det >= errbound || -det >= errbound) return det;
          s1 = acxtail * bcy;
          c = splitter * acxtail;
          ahi = c - (c - acxtail);
          alo = acxtail - ahi;
          c = splitter * bcy;
          bhi = c - (c - bcy);
          blo = bcy - bhi;
          s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
          t1 = acytail * bcx;
          c = splitter * acytail;
          ahi = c - (c - acytail);
          alo = acytail - ahi;
          c = splitter * bcx;
          bhi = c - (c - bcx);
          blo = bcx - bhi;
          t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
          _i = s0 - t0;
          bvirt = s0 - _i;
          u[0] = s0 - (_i + bvirt) + (bvirt - t0);
          _j = s1 + _i;
          bvirt = _j - s1;
          _0 = s1 - (_j - bvirt) + (_i - bvirt);
          _i = _0 - t1;
          bvirt = _0 - _i;
          u[1] = _0 - (_i + bvirt) + (bvirt - t1);
          u3 = _j + _i;
          bvirt = u3 - _j;
          u[2] = _j - (u3 - bvirt) + (_i - bvirt);
          u[3] = u3;
          const C1len = sum(4, B, 4, u, C1);
          s1 = acx * bcytail;
          c = splitter * acx;
          ahi = c - (c - acx);
          alo = acx - ahi;
          c = splitter * bcytail;
          bhi = c - (c - bcytail);
          blo = bcytail - bhi;
          s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
          t1 = acy * bcxtail;
          c = splitter * acy;
          ahi = c - (c - acy);
          alo = acy - ahi;
          c = splitter * bcxtail;
          bhi = c - (c - bcxtail);
          blo = bcxtail - bhi;
          t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
          _i = s0 - t0;
          bvirt = s0 - _i;
          u[0] = s0 - (_i + bvirt) + (bvirt - t0);
          _j = s1 + _i;
          bvirt = _j - s1;
          _0 = s1 - (_j - bvirt) + (_i - bvirt);
          _i = _0 - t1;
          bvirt = _0 - _i;
          u[1] = _0 - (_i + bvirt) + (bvirt - t1);
          u3 = _j + _i;
          bvirt = u3 - _j;
          u[2] = _j - (u3 - bvirt) + (_i - bvirt);
          u[3] = u3;
          const C2len = sum(C1len, C1, 4, u, C2);
          s1 = acxtail * bcytail;
          c = splitter * acxtail;
          ahi = c - (c - acxtail);
          alo = acxtail - ahi;
          c = splitter * bcytail;
          bhi = c - (c - bcytail);
          blo = bcytail - bhi;
          s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
          t1 = acytail * bcxtail;
          c = splitter * acytail;
          ahi = c - (c - acytail);
          alo = acytail - ahi;
          c = splitter * bcxtail;
          bhi = c - (c - bcxtail);
          blo = bcxtail - bhi;
          t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
          _i = s0 - t0;
          bvirt = s0 - _i;
          u[0] = s0 - (_i + bvirt) + (bvirt - t0);
          _j = s1 + _i;
          bvirt = _j - s1;
          _0 = s1 - (_j - bvirt) + (_i - bvirt);
          _i = _0 - t1;
          bvirt = _0 - _i;
          u[1] = _0 - (_i + bvirt) + (bvirt - t1);
          u3 = _j + _i;
          bvirt = u3 - _j;
          u[2] = _j - (u3 - bvirt) + (_i - bvirt);
          u[3] = u3;
          const Dlen = sum(C2len, C2, 4, u, D);
          return D[Dlen - 1];
        }
        function orient2d(ax, ay, bx, by, cx, cy) {
          const detleft = (ay - cy) * (bx - cx);
          const detright = (ax - cx) * (by - cy);
          const det = detleft - detright;
          const detsum = Math.abs(detleft + detright);
          if (Math.abs(det) >= ccwerrboundA * detsum) return det;
          return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
        }
        const crossProduct = (a, b) => a.x * b.y - a.y * b.x;
        const dotProduct = (a, b) => a.x * b.x + a.y * b.y;
        const compareVectorAngles = (basePt, endPt1, endPt2) => {
          const res = orient2d(basePt.x, basePt.y, endPt1.x, endPt1.y, endPt2.x, endPt2.y);
          if (res > 0) return -1;
          if (res < 0) return 1;
          return 0;
        };
        const length3 = (v) => Math.sqrt(dotProduct(v, v));
        const sineOfAngle = (pShared, pBase, pAngle) => {
          const vBase = {
            x: pBase.x - pShared.x,
            y: pBase.y - pShared.y
          };
          const vAngle = {
            x: pAngle.x - pShared.x,
            y: pAngle.y - pShared.y
          };
          return crossProduct(vAngle, vBase) / length3(vAngle) / length3(vBase);
        };
        const cosineOfAngle = (pShared, pBase, pAngle) => {
          const vBase = {
            x: pBase.x - pShared.x,
            y: pBase.y - pShared.y
          };
          const vAngle = {
            x: pAngle.x - pShared.x,
            y: pAngle.y - pShared.y
          };
          return dotProduct(vAngle, vBase) / length3(vAngle) / length3(vBase);
        };
        const horizontalIntersection = (pt, v, y) => {
          if (v.y === 0) return null;
          return {
            x: pt.x + v.x / v.y * (y - pt.y),
            y
          };
        };
        const verticalIntersection = (pt, v, x) => {
          if (v.x === 0) return null;
          return {
            x,
            y: pt.y + v.y / v.x * (x - pt.x)
          };
        };
        const intersection$1 = (pt1, v1, pt2, v2) => {
          if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
          if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
          if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
          if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
          const kross = crossProduct(v1, v2);
          if (kross == 0) return null;
          const ve = {
            x: pt2.x - pt1.x,
            y: pt2.y - pt1.y
          };
          const d1 = crossProduct(ve, v1) / kross;
          const d2 = crossProduct(ve, v2) / kross;
          const x1 = pt1.x + d2 * v1.x, x2 = pt2.x + d1 * v2.x;
          const y1 = pt1.y + d2 * v1.y, y2 = pt2.y + d1 * v2.y;
          const x = (x1 + x2) / 2;
          const y = (y1 + y2) / 2;
          return {
            x,
            y
          };
        };
        class SweepEvent {
          // for ordering sweep events in the sweep event queue
          static compare(a, b) {
            const ptCmp = SweepEvent.comparePoints(a.point, b.point);
            if (ptCmp !== 0) return ptCmp;
            if (a.point !== b.point) a.link(b);
            if (a.isLeft !== b.isLeft) return a.isLeft ? 1 : -1;
            return Segment.compare(a.segment, b.segment);
          }
          // for ordering points in sweep line order
          static comparePoints(aPt, bPt) {
            if (aPt.x < bPt.x) return -1;
            if (aPt.x > bPt.x) return 1;
            if (aPt.y < bPt.y) return -1;
            if (aPt.y > bPt.y) return 1;
            return 0;
          }
          // Warning: 'point' input will be modified and re-used (for performance)
          constructor(point4, isLeft) {
            if (point4.events === void 0) point4.events = [this];
            else point4.events.push(this);
            this.point = point4;
            this.isLeft = isLeft;
          }
          link(other) {
            if (other.point === this.point) {
              throw new Error("Tried to link already linked events");
            }
            const otherEvents = other.point.events;
            for (let i = 0, iMax = otherEvents.length; i < iMax; i++) {
              const evt = otherEvents[i];
              this.point.events.push(evt);
              evt.point = this.point;
            }
            this.checkForConsuming();
          }
          /* Do a pass over our linked events and check to see if any pair
           * of segments match, and should be consumed. */
          checkForConsuming() {
            const numEvents = this.point.events.length;
            for (let i = 0; i < numEvents; i++) {
              const evt1 = this.point.events[i];
              if (evt1.segment.consumedBy !== void 0) continue;
              for (let j = i + 1; j < numEvents; j++) {
                const evt2 = this.point.events[j];
                if (evt2.consumedBy !== void 0) continue;
                if (evt1.otherSE.point.events !== evt2.otherSE.point.events) continue;
                evt1.segment.consume(evt2.segment);
              }
            }
          }
          getAvailableLinkedEvents() {
            const events = [];
            for (let i = 0, iMax = this.point.events.length; i < iMax; i++) {
              const evt = this.point.events[i];
              if (evt !== this && !evt.segment.ringOut && evt.segment.isInResult()) {
                events.push(evt);
              }
            }
            return events;
          }
          /**
           * Returns a comparator function for sorting linked events that will
           * favor the event that will give us the smallest left-side angle.
           * All ring construction starts as low as possible heading to the right,
           * so by always turning left as sharp as possible we'll get polygons
           * without uncessary loops & holes.
           *
           * The comparator function has a compute cache such that it avoids
           * re-computing already-computed values.
           */
          getLeftmostComparator(baseEvent) {
            const cache = /* @__PURE__ */ new Map();
            const fillCache = (linkedEvent) => {
              const nextEvent = linkedEvent.otherSE;
              cache.set(linkedEvent, {
                sine: sineOfAngle(this.point, baseEvent.point, nextEvent.point),
                cosine: cosineOfAngle(this.point, baseEvent.point, nextEvent.point)
              });
            };
            return (a, b) => {
              if (!cache.has(a)) fillCache(a);
              if (!cache.has(b)) fillCache(b);
              const {
                sine: asine,
                cosine: acosine
              } = cache.get(a);
              const {
                sine: bsine,
                cosine: bcosine
              } = cache.get(b);
              if (asine >= 0 && bsine >= 0) {
                if (acosine < bcosine) return 1;
                if (acosine > bcosine) return -1;
                return 0;
              }
              if (asine < 0 && bsine < 0) {
                if (acosine < bcosine) return -1;
                if (acosine > bcosine) return 1;
                return 0;
              }
              if (bsine < asine) return -1;
              if (bsine > asine) return 1;
              return 0;
            };
          }
        }
        let segmentId = 0;
        class Segment {
          /* This compare() function is for ordering segments in the sweep
           * line tree, and does so according to the following criteria:
           *
           * Consider the vertical line that lies an infinestimal step to the
           * right of the right-more of the two left endpoints of the input
           * segments. Imagine slowly moving a point up from negative infinity
           * in the increasing y direction. Which of the two segments will that
           * point intersect first? That segment comes 'before' the other one.
           *
           * If neither segment would be intersected by such a line, (if one
           * or more of the segments are vertical) then the line to be considered
           * is directly on the right-more of the two left inputs.
           */
          static compare(a, b) {
            const alx = a.leftSE.point.x;
            const blx = b.leftSE.point.x;
            const arx = a.rightSE.point.x;
            const brx = b.rightSE.point.x;
            if (brx < alx) return 1;
            if (arx < blx) return -1;
            const aly = a.leftSE.point.y;
            const bly = b.leftSE.point.y;
            const ary = a.rightSE.point.y;
            const bry = b.rightSE.point.y;
            if (alx < blx) {
              if (bly < aly && bly < ary) return 1;
              if (bly > aly && bly > ary) return -1;
              const aCmpBLeft = a.comparePoint(b.leftSE.point);
              if (aCmpBLeft < 0) return 1;
              if (aCmpBLeft > 0) return -1;
              const bCmpARight = b.comparePoint(a.rightSE.point);
              if (bCmpARight !== 0) return bCmpARight;
              return -1;
            }
            if (alx > blx) {
              if (aly < bly && aly < bry) return -1;
              if (aly > bly && aly > bry) return 1;
              const bCmpALeft = b.comparePoint(a.leftSE.point);
              if (bCmpALeft !== 0) return bCmpALeft;
              const aCmpBRight = a.comparePoint(b.rightSE.point);
              if (aCmpBRight < 0) return 1;
              if (aCmpBRight > 0) return -1;
              return 1;
            }
            if (aly < bly) return -1;
            if (aly > bly) return 1;
            if (arx < brx) {
              const bCmpARight = b.comparePoint(a.rightSE.point);
              if (bCmpARight !== 0) return bCmpARight;
            }
            if (arx > brx) {
              const aCmpBRight = a.comparePoint(b.rightSE.point);
              if (aCmpBRight < 0) return 1;
              if (aCmpBRight > 0) return -1;
            }
            if (arx !== brx) {
              const ay = ary - aly;
              const ax = arx - alx;
              const by = bry - bly;
              const bx = brx - blx;
              if (ay > ax && by < bx) return 1;
              if (ay < ax && by > bx) return -1;
            }
            if (arx > brx) return 1;
            if (arx < brx) return -1;
            if (ary < bry) return -1;
            if (ary > bry) return 1;
            if (a.id < b.id) return -1;
            if (a.id > b.id) return 1;
            return 0;
          }
          /* Warning: a reference to ringWindings input will be stored,
           *  and possibly will be later modified */
          constructor(leftSE, rightSE, rings, windings) {
            this.id = ++segmentId;
            this.leftSE = leftSE;
            leftSE.segment = this;
            leftSE.otherSE = rightSE;
            this.rightSE = rightSE;
            rightSE.segment = this;
            rightSE.otherSE = leftSE;
            this.rings = rings;
            this.windings = windings;
          }
          static fromRing(pt1, pt2, ring2) {
            let leftPt, rightPt, winding;
            const cmpPts = SweepEvent.comparePoints(pt1, pt2);
            if (cmpPts < 0) {
              leftPt = pt1;
              rightPt = pt2;
              winding = 1;
            } else if (cmpPts > 0) {
              leftPt = pt2;
              rightPt = pt1;
              winding = -1;
            } else throw new Error(`Tried to create degenerate segment at [${pt1.x}, ${pt1.y}]`);
            const leftSE = new SweepEvent(leftPt, true);
            const rightSE = new SweepEvent(rightPt, false);
            return new Segment(leftSE, rightSE, [ring2], [winding]);
          }
          /* When a segment is split, the rightSE is replaced with a new sweep event */
          replaceRightSE(newRightSE) {
            this.rightSE = newRightSE;
            this.rightSE.segment = this;
            this.rightSE.otherSE = this.leftSE;
            this.leftSE.otherSE = this.rightSE;
          }
          bbox() {
            const y1 = this.leftSE.point.y;
            const y2 = this.rightSE.point.y;
            return {
              ll: {
                x: this.leftSE.point.x,
                y: y1 < y2 ? y1 : y2
              },
              ur: {
                x: this.rightSE.point.x,
                y: y1 > y2 ? y1 : y2
              }
            };
          }
          /* A vector from the left point to the right */
          vector() {
            return {
              x: this.rightSE.point.x - this.leftSE.point.x,
              y: this.rightSE.point.y - this.leftSE.point.y
            };
          }
          isAnEndpoint(pt) {
            return pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y || pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y;
          }
          /* Compare this segment with a point.
           *
           * A point P is considered to be colinear to a segment if there
           * exists a distance D such that if we travel along the segment
           * from one * endpoint towards the other a distance D, we find
           * ourselves at point P.
           *
           * Return value indicates:
           *
           *   1: point lies above the segment (to the left of vertical)
           *   0: point is colinear to segment
           *  -1: point lies below the segment (to the right of vertical)
           */
          comparePoint(point4) {
            if (this.isAnEndpoint(point4)) return 0;
            const lPt = this.leftSE.point;
            const rPt = this.rightSE.point;
            const v = this.vector();
            if (lPt.x === rPt.x) {
              if (point4.x === lPt.x) return 0;
              return point4.x < lPt.x ? 1 : -1;
            }
            const yDist = (point4.y - lPt.y) / v.y;
            const xFromYDist = lPt.x + yDist * v.x;
            if (point4.x === xFromYDist) return 0;
            const xDist = (point4.x - lPt.x) / v.x;
            const yFromXDist = lPt.y + xDist * v.y;
            if (point4.y === yFromXDist) return 0;
            return point4.y < yFromXDist ? -1 : 1;
          }
          /**
           * Given another segment, returns the first non-trivial intersection
           * between the two segments (in terms of sweep line ordering), if it exists.
           *
           * A 'non-trivial' intersection is one that will cause one or both of the
           * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
           *
           *   * endpoint of segA with endpoint of segB --> trivial
           *   * endpoint of segA with point along segB --> non-trivial
           *   * endpoint of segB with point along segA --> non-trivial
           *   * point along segA with point along segB --> non-trivial
           *
           * If no non-trivial intersection exists, return null
           * Else, return null.
           */
          getIntersection(other) {
            const tBbox = this.bbox();
            const oBbox = other.bbox();
            const bboxOverlap = getBboxOverlap(tBbox, oBbox);
            if (bboxOverlap === null) return null;
            const tlp = this.leftSE.point;
            const trp = this.rightSE.point;
            const olp = other.leftSE.point;
            const orp = other.rightSE.point;
            const touchesOtherLSE = isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
            const touchesThisLSE = isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
            const touchesOtherRSE = isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
            const touchesThisRSE = isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
            if (touchesThisLSE && touchesOtherLSE) {
              if (touchesThisRSE && !touchesOtherRSE) return trp;
              if (!touchesThisRSE && touchesOtherRSE) return orp;
              return null;
            }
            if (touchesThisLSE) {
              if (touchesOtherRSE) {
                if (tlp.x === orp.x && tlp.y === orp.y) return null;
              }
              return tlp;
            }
            if (touchesOtherLSE) {
              if (touchesThisRSE) {
                if (trp.x === olp.x && trp.y === olp.y) return null;
              }
              return olp;
            }
            if (touchesThisRSE && touchesOtherRSE) return null;
            if (touchesThisRSE) return trp;
            if (touchesOtherRSE) return orp;
            const pt = intersection$1(tlp, this.vector(), olp, other.vector());
            if (pt === null) return null;
            if (!isInBbox(bboxOverlap, pt)) return null;
            return rounder.round(pt.x, pt.y);
          }
          /**
           * Split the given segment into multiple segments on the given points.
           *  * Each existing segment will retain its leftSE and a new rightSE will be
           *    generated for it.
           *  * A new segment will be generated which will adopt the original segment's
           *    rightSE, and a new leftSE will be generated for it.
           *  * If there are more than two points given to split on, new segments
           *    in the middle will be generated with new leftSE and rightSE's.
           *  * An array of the newly generated SweepEvents will be returned.
           *
           * Warning: input array of points is modified
           */
          split(point4) {
            const newEvents = [];
            const alreadyLinked = point4.events !== void 0;
            const newLeftSE = new SweepEvent(point4, true);
            const newRightSE = new SweepEvent(point4, false);
            const oldRightSE = this.rightSE;
            this.replaceRightSE(newRightSE);
            newEvents.push(newRightSE);
            newEvents.push(newLeftSE);
            const newSeg = new Segment(newLeftSE, oldRightSE, this.rings.slice(), this.windings.slice());
            if (SweepEvent.comparePoints(newSeg.leftSE.point, newSeg.rightSE.point) > 0) {
              newSeg.swapEvents();
            }
            if (SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0) {
              this.swapEvents();
            }
            if (alreadyLinked) {
              newLeftSE.checkForConsuming();
              newRightSE.checkForConsuming();
            }
            return newEvents;
          }
          /* Swap which event is left and right */
          swapEvents() {
            const tmpEvt = this.rightSE;
            this.rightSE = this.leftSE;
            this.leftSE = tmpEvt;
            this.leftSE.isLeft = true;
            this.rightSE.isLeft = false;
            for (let i = 0, iMax = this.windings.length; i < iMax; i++) {
              this.windings[i] *= -1;
            }
          }
          /* Consume another segment. We take their rings under our wing
           * and mark them as consumed. Use for perfectly overlapping segments */
          consume(other) {
            let consumer = this;
            let consumee = other;
            while (consumer.consumedBy) consumer = consumer.consumedBy;
            while (consumee.consumedBy) consumee = consumee.consumedBy;
            const cmp2 = Segment.compare(consumer, consumee);
            if (cmp2 === 0) return;
            if (cmp2 > 0) {
              const tmp = consumer;
              consumer = consumee;
              consumee = tmp;
            }
            if (consumer.prev === consumee) {
              const tmp = consumer;
              consumer = consumee;
              consumee = tmp;
            }
            for (let i = 0, iMax = consumee.rings.length; i < iMax; i++) {
              const ring2 = consumee.rings[i];
              const winding = consumee.windings[i];
              const index3 = consumer.rings.indexOf(ring2);
              if (index3 === -1) {
                consumer.rings.push(ring2);
                consumer.windings.push(winding);
              } else consumer.windings[index3] += winding;
            }
            consumee.rings = null;
            consumee.windings = null;
            consumee.consumedBy = consumer;
            consumee.leftSE.consumedBy = consumer.leftSE;
            consumee.rightSE.consumedBy = consumer.rightSE;
          }
          /* The first segment previous segment chain that is in the result */
          prevInResult() {
            if (this._prevInResult !== void 0) return this._prevInResult;
            if (!this.prev) this._prevInResult = null;
            else if (this.prev.isInResult()) this._prevInResult = this.prev;
            else this._prevInResult = this.prev.prevInResult();
            return this._prevInResult;
          }
          beforeState() {
            if (this._beforeState !== void 0) return this._beforeState;
            if (!this.prev) this._beforeState = {
              rings: [],
              windings: [],
              multiPolys: []
            };
            else {
              const seg = this.prev.consumedBy || this.prev;
              this._beforeState = seg.afterState();
            }
            return this._beforeState;
          }
          afterState() {
            if (this._afterState !== void 0) return this._afterState;
            const beforeState = this.beforeState();
            this._afterState = {
              rings: beforeState.rings.slice(0),
              windings: beforeState.windings.slice(0),
              multiPolys: []
            };
            const ringsAfter = this._afterState.rings;
            const windingsAfter = this._afterState.windings;
            const mpsAfter = this._afterState.multiPolys;
            for (let i = 0, iMax = this.rings.length; i < iMax; i++) {
              const ring2 = this.rings[i];
              const winding = this.windings[i];
              const index3 = ringsAfter.indexOf(ring2);
              if (index3 === -1) {
                ringsAfter.push(ring2);
                windingsAfter.push(winding);
              } else windingsAfter[index3] += winding;
            }
            const polysAfter = [];
            const polysExclude = [];
            for (let i = 0, iMax = ringsAfter.length; i < iMax; i++) {
              if (windingsAfter[i] === 0) continue;
              const ring2 = ringsAfter[i];
              const poly = ring2.poly;
              if (polysExclude.indexOf(poly) !== -1) continue;
              if (ring2.isExterior) polysAfter.push(poly);
              else {
                if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
                const index3 = polysAfter.indexOf(ring2.poly);
                if (index3 !== -1) polysAfter.splice(index3, 1);
              }
            }
            for (let i = 0, iMax = polysAfter.length; i < iMax; i++) {
              const mp = polysAfter[i].multiPoly;
              if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
            }
            return this._afterState;
          }
          /* Is this segment part of the final result? */
          isInResult() {
            if (this.consumedBy) return false;
            if (this._isInResult !== void 0) return this._isInResult;
            const mpsBefore = this.beforeState().multiPolys;
            const mpsAfter = this.afterState().multiPolys;
            switch (operation.type) {
              case "union": {
                const noBefores = mpsBefore.length === 0;
                const noAfters = mpsAfter.length === 0;
                this._isInResult = noBefores !== noAfters;
                break;
              }
              case "intersection": {
                let least;
                let most;
                if (mpsBefore.length < mpsAfter.length) {
                  least = mpsBefore.length;
                  most = mpsAfter.length;
                } else {
                  least = mpsAfter.length;
                  most = mpsBefore.length;
                }
                this._isInResult = most === operation.numMultiPolys && least < most;
                break;
              }
              case "xor": {
                const diff = Math.abs(mpsBefore.length - mpsAfter.length);
                this._isInResult = diff % 2 === 1;
                break;
              }
              case "difference": {
                const isJustSubject = (mps) => mps.length === 1 && mps[0].isSubject;
                this._isInResult = isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
                break;
              }
              default:
                throw new Error(`Unrecognized operation type found ${operation.type}`);
            }
            return this._isInResult;
          }
        }
        class RingIn {
          constructor(geomRing, poly, isExterior) {
            if (!Array.isArray(geomRing) || geomRing.length === 0) {
              throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
            }
            this.poly = poly;
            this.isExterior = isExterior;
            this.segments = [];
            if (typeof geomRing[0][0] !== "number" || typeof geomRing[0][1] !== "number") {
              throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
            }
            const firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
            this.bbox = {
              ll: {
                x: firstPoint.x,
                y: firstPoint.y
              },
              ur: {
                x: firstPoint.x,
                y: firstPoint.y
              }
            };
            let prevPoint = firstPoint;
            for (let i = 1, iMax = geomRing.length; i < iMax; i++) {
              if (typeof geomRing[i][0] !== "number" || typeof geomRing[i][1] !== "number") {
                throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
              }
              let point4 = rounder.round(geomRing[i][0], geomRing[i][1]);
              if (point4.x === prevPoint.x && point4.y === prevPoint.y) continue;
              this.segments.push(Segment.fromRing(prevPoint, point4, this));
              if (point4.x < this.bbox.ll.x) this.bbox.ll.x = point4.x;
              if (point4.y < this.bbox.ll.y) this.bbox.ll.y = point4.y;
              if (point4.x > this.bbox.ur.x) this.bbox.ur.x = point4.x;
              if (point4.y > this.bbox.ur.y) this.bbox.ur.y = point4.y;
              prevPoint = point4;
            }
            if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
              this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
            }
          }
          getSweepEvents() {
            const sweepEvents = [];
            for (let i = 0, iMax = this.segments.length; i < iMax; i++) {
              const segment2 = this.segments[i];
              sweepEvents.push(segment2.leftSE);
              sweepEvents.push(segment2.rightSE);
            }
            return sweepEvents;
          }
        }
        class PolyIn {
          constructor(geomPoly, multiPoly) {
            if (!Array.isArray(geomPoly)) {
              throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
            }
            this.exteriorRing = new RingIn(geomPoly[0], this, true);
            this.bbox = {
              ll: {
                x: this.exteriorRing.bbox.ll.x,
                y: this.exteriorRing.bbox.ll.y
              },
              ur: {
                x: this.exteriorRing.bbox.ur.x,
                y: this.exteriorRing.bbox.ur.y
              }
            };
            this.interiorRings = [];
            for (let i = 1, iMax = geomPoly.length; i < iMax; i++) {
              const ring2 = new RingIn(geomPoly[i], this, false);
              if (ring2.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring2.bbox.ll.x;
              if (ring2.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring2.bbox.ll.y;
              if (ring2.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring2.bbox.ur.x;
              if (ring2.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring2.bbox.ur.y;
              this.interiorRings.push(ring2);
            }
            this.multiPoly = multiPoly;
          }
          getSweepEvents() {
            const sweepEvents = this.exteriorRing.getSweepEvents();
            for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
              const ringSweepEvents = this.interiorRings[i].getSweepEvents();
              for (let j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
                sweepEvents.push(ringSweepEvents[j]);
              }
            }
            return sweepEvents;
          }
        }
        class MultiPolyIn {
          constructor(geom, isSubject) {
            if (!Array.isArray(geom)) {
              throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
            }
            try {
              if (typeof geom[0][0][0] === "number") geom = [geom];
            } catch (ex) {
            }
            this.polys = [];
            this.bbox = {
              ll: {
                x: Number.POSITIVE_INFINITY,
                y: Number.POSITIVE_INFINITY
              },
              ur: {
                x: Number.NEGATIVE_INFINITY,
                y: Number.NEGATIVE_INFINITY
              }
            };
            for (let i = 0, iMax = geom.length; i < iMax; i++) {
              const poly = new PolyIn(geom[i], this);
              if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
              if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
              if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
              if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
              this.polys.push(poly);
            }
            this.isSubject = isSubject;
          }
          getSweepEvents() {
            const sweepEvents = [];
            for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
              const polySweepEvents = this.polys[i].getSweepEvents();
              for (let j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
                sweepEvents.push(polySweepEvents[j]);
              }
            }
            return sweepEvents;
          }
        }
        class RingOut {
          /* Given the segments from the sweep line pass, compute & return a series
           * of closed rings from all the segments marked to be part of the result */
          static factory(allSegments) {
            const ringsOut = [];
            for (let i = 0, iMax = allSegments.length; i < iMax; i++) {
              const segment2 = allSegments[i];
              if (!segment2.isInResult() || segment2.ringOut) continue;
              let prevEvent = null;
              let event = segment2.leftSE;
              let nextEvent = segment2.rightSE;
              const events = [event];
              const startingPoint = event.point;
              const intersectionLEs = [];
              while (true) {
                prevEvent = event;
                event = nextEvent;
                events.push(event);
                if (event.point === startingPoint) break;
                while (true) {
                  const availableLEs = event.getAvailableLinkedEvents();
                  if (availableLEs.length === 0) {
                    const firstPt = events[0].point;
                    const lastPt = events[events.length - 1].point;
                    throw new Error(`Unable to complete output ring starting at [${firstPt.x}, ${firstPt.y}]. Last matching segment found ends at [${lastPt.x}, ${lastPt.y}].`);
                  }
                  if (availableLEs.length === 1) {
                    nextEvent = availableLEs[0].otherSE;
                    break;
                  }
                  let indexLE = null;
                  for (let j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
                    if (intersectionLEs[j].point === event.point) {
                      indexLE = j;
                      break;
                    }
                  }
                  if (indexLE !== null) {
                    const intersectionLE = intersectionLEs.splice(indexLE)[0];
                    const ringEvents = events.splice(intersectionLE.index);
                    ringEvents.unshift(ringEvents[0].otherSE);
                    ringsOut.push(new RingOut(ringEvents.reverse()));
                    continue;
                  }
                  intersectionLEs.push({
                    index: events.length,
                    point: event.point
                  });
                  const comparator = event.getLeftmostComparator(prevEvent);
                  nextEvent = availableLEs.sort(comparator)[0].otherSE;
                  break;
                }
              }
              ringsOut.push(new RingOut(events));
            }
            return ringsOut;
          }
          constructor(events) {
            this.events = events;
            for (let i = 0, iMax = events.length; i < iMax; i++) {
              events[i].segment.ringOut = this;
            }
            this.poly = null;
          }
          getGeom() {
            let prevPt = this.events[0].point;
            const points2 = [prevPt];
            for (let i = 1, iMax = this.events.length - 1; i < iMax; i++) {
              const pt2 = this.events[i].point;
              const nextPt2 = this.events[i + 1].point;
              if (compareVectorAngles(pt2, prevPt, nextPt2) === 0) continue;
              points2.push(pt2);
              prevPt = pt2;
            }
            if (points2.length === 1) return null;
            const pt = points2[0];
            const nextPt = points2[1];
            if (compareVectorAngles(pt, prevPt, nextPt) === 0) points2.shift();
            points2.push(points2[0]);
            const step = this.isExteriorRing() ? 1 : -1;
            const iStart = this.isExteriorRing() ? 0 : points2.length - 1;
            const iEnd = this.isExteriorRing() ? points2.length : -1;
            const orderedPoints = [];
            for (let i = iStart; i != iEnd; i += step) orderedPoints.push([points2[i].x, points2[i].y]);
            return orderedPoints;
          }
          isExteriorRing() {
            if (this._isExteriorRing === void 0) {
              const enclosing = this.enclosingRing();
              this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
            }
            return this._isExteriorRing;
          }
          enclosingRing() {
            if (this._enclosingRing === void 0) {
              this._enclosingRing = this._calcEnclosingRing();
            }
            return this._enclosingRing;
          }
          /* Returns the ring that encloses this one, if any */
          _calcEnclosingRing() {
            let leftMostEvt = this.events[0];
            for (let i = 1, iMax = this.events.length; i < iMax; i++) {
              const evt = this.events[i];
              if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
            }
            let prevSeg = leftMostEvt.segment.prevInResult();
            let prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
            while (true) {
              if (!prevSeg) return null;
              if (!prevPrevSeg) return prevSeg.ringOut;
              if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
                if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
                  return prevSeg.ringOut;
                } else return prevSeg.ringOut.enclosingRing();
              }
              prevSeg = prevPrevSeg.prevInResult();
              prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
            }
          }
        }
        class PolyOut {
          constructor(exteriorRing) {
            this.exteriorRing = exteriorRing;
            exteriorRing.poly = this;
            this.interiorRings = [];
          }
          addInterior(ring2) {
            this.interiorRings.push(ring2);
            ring2.poly = this;
          }
          getGeom() {
            const geom = [this.exteriorRing.getGeom()];
            if (geom[0] === null) return null;
            for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
              const ringGeom = this.interiorRings[i].getGeom();
              if (ringGeom === null) continue;
              geom.push(ringGeom);
            }
            return geom;
          }
        }
        class MultiPolyOut {
          constructor(rings) {
            this.rings = rings;
            this.polys = this._composePolys(rings);
          }
          getGeom() {
            const geom = [];
            for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
              const polyGeom = this.polys[i].getGeom();
              if (polyGeom === null) continue;
              geom.push(polyGeom);
            }
            return geom;
          }
          _composePolys(rings) {
            const polys = [];
            for (let i = 0, iMax = rings.length; i < iMax; i++) {
              const ring2 = rings[i];
              if (ring2.poly) continue;
              if (ring2.isExteriorRing()) polys.push(new PolyOut(ring2));
              else {
                const enclosingRing = ring2.enclosingRing();
                if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
                enclosingRing.poly.addInterior(ring2);
              }
            }
            return polys;
          }
        }
        class SweepLine {
          constructor(queue) {
            let comparator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Segment.compare;
            this.queue = queue;
            this.tree = new Tree(comparator);
            this.segments = [];
          }
          process(event) {
            const segment2 = event.segment;
            const newEvents = [];
            if (event.consumedBy) {
              if (event.isLeft) this.queue.remove(event.otherSE);
              else this.tree.remove(segment2);
              return newEvents;
            }
            const node = event.isLeft ? this.tree.add(segment2) : this.tree.find(segment2);
            if (!node) throw new Error(`Unable to find segment #${segment2.id} [${segment2.leftSE.point.x}, ${segment2.leftSE.point.y}] -> [${segment2.rightSE.point.x}, ${segment2.rightSE.point.y}] in SweepLine tree.`);
            let prevNode = node;
            let nextNode = node;
            let prevSeg = void 0;
            let nextSeg = void 0;
            while (prevSeg === void 0) {
              prevNode = this.tree.prev(prevNode);
              if (prevNode === null) prevSeg = null;
              else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
            }
            while (nextSeg === void 0) {
              nextNode = this.tree.next(nextNode);
              if (nextNode === null) nextSeg = null;
              else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
            }
            if (event.isLeft) {
              let prevMySplitter = null;
              if (prevSeg) {
                const prevInter = prevSeg.getIntersection(segment2);
                if (prevInter !== null) {
                  if (!segment2.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
                  if (!prevSeg.isAnEndpoint(prevInter)) {
                    const newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
                    for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                      newEvents.push(newEventsFromSplit[i]);
                    }
                  }
                }
              }
              let nextMySplitter = null;
              if (nextSeg) {
                const nextInter = nextSeg.getIntersection(segment2);
                if (nextInter !== null) {
                  if (!segment2.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
                  if (!nextSeg.isAnEndpoint(nextInter)) {
                    const newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
                    for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                      newEvents.push(newEventsFromSplit[i]);
                    }
                  }
                }
              }
              if (prevMySplitter !== null || nextMySplitter !== null) {
                let mySplitter = null;
                if (prevMySplitter === null) mySplitter = nextMySplitter;
                else if (nextMySplitter === null) mySplitter = prevMySplitter;
                else {
                  const cmpSplitters = SweepEvent.comparePoints(prevMySplitter, nextMySplitter);
                  mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
                }
                this.queue.remove(segment2.rightSE);
                newEvents.push(segment2.rightSE);
                const newEventsFromSplit = segment2.split(mySplitter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
              if (newEvents.length > 0) {
                this.tree.remove(segment2);
                newEvents.push(event);
              } else {
                this.segments.push(segment2);
                segment2.prev = prevSeg;
              }
            } else {
              if (prevSeg && nextSeg) {
                const inter = prevSeg.getIntersection(nextSeg);
                if (inter !== null) {
                  if (!prevSeg.isAnEndpoint(inter)) {
                    const newEventsFromSplit = this._splitSafely(prevSeg, inter);
                    for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                      newEvents.push(newEventsFromSplit[i]);
                    }
                  }
                  if (!nextSeg.isAnEndpoint(inter)) {
                    const newEventsFromSplit = this._splitSafely(nextSeg, inter);
                    for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                      newEvents.push(newEventsFromSplit[i]);
                    }
                  }
                }
              }
              this.tree.remove(segment2);
            }
            return newEvents;
          }
          /* Safely split a segment that is currently in the datastructures
           * IE - a segment other than the one that is currently being processed. */
          _splitSafely(seg, pt) {
            this.tree.remove(seg);
            const rightSE = seg.rightSE;
            this.queue.remove(rightSE);
            const newEvents = seg.split(pt);
            newEvents.push(rightSE);
            if (seg.consumedBy === void 0) this.tree.add(seg);
            return newEvents;
          }
        }
        const POLYGON_CLIPPING_MAX_QUEUE_SIZE = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6;
        const POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
        class Operation {
          run(type, geom, moreGeoms) {
            operation.type = type;
            rounder.reset();
            const multipolys = [new MultiPolyIn(geom, true)];
            for (let i = 0, iMax = moreGeoms.length; i < iMax; i++) {
              multipolys.push(new MultiPolyIn(moreGeoms[i], false));
            }
            operation.numMultiPolys = multipolys.length;
            if (operation.type === "difference") {
              const subject = multipolys[0];
              let i = 1;
              while (i < multipolys.length) {
                if (getBboxOverlap(multipolys[i].bbox, subject.bbox) !== null) i++;
                else multipolys.splice(i, 1);
              }
            }
            if (operation.type === "intersection") {
              for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
                const mpA = multipolys[i];
                for (let j = i + 1, jMax = multipolys.length; j < jMax; j++) {
                  if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null) return [];
                }
              }
            }
            const queue = new Tree(SweepEvent.compare);
            for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
              const sweepEvents = multipolys[i].getSweepEvents();
              for (let j = 0, jMax = sweepEvents.length; j < jMax; j++) {
                queue.insert(sweepEvents[j]);
                if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
                  throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
                }
              }
            }
            const sweepLine = new SweepLine(queue);
            let prevQueueSize = queue.size;
            let node = queue.pop();
            while (node) {
              const evt = node.key;
              if (queue.size === prevQueueSize) {
                const seg = evt.segment;
                throw new Error(`Unable to pop() ${evt.isLeft ? "left" : "right"} SweepEvent [${evt.point.x}, ${evt.point.y}] from segment #${seg.id} [${seg.leftSE.point.x}, ${seg.leftSE.point.y}] -> [${seg.rightSE.point.x}, ${seg.rightSE.point.y}] from queue.`);
              }
              if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
                throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
              }
              if (sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) {
                throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
              }
              const newEvents = sweepLine.process(evt);
              for (let i = 0, iMax = newEvents.length; i < iMax; i++) {
                const evt2 = newEvents[i];
                if (evt2.consumedBy === void 0) queue.insert(evt2);
              }
              prevQueueSize = queue.size;
              node = queue.pop();
            }
            rounder.reset();
            const ringsOut = RingOut.factory(sweepLine.segments);
            const result = new MultiPolyOut(ringsOut);
            return result.getGeom();
          }
        }
        const operation = new Operation();
        const union = function(geom) {
          for (var _len = arguments.length, moreGeoms = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            moreGeoms[_key - 1] = arguments[_key];
          }
          return operation.run("union", geom, moreGeoms);
        };
        const intersection = function(geom) {
          for (var _len2 = arguments.length, moreGeoms = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            moreGeoms[_key2 - 1] = arguments[_key2];
          }
          return operation.run("intersection", geom, moreGeoms);
        };
        const xor = function(geom) {
          for (var _len3 = arguments.length, moreGeoms = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
            moreGeoms[_key3 - 1] = arguments[_key3];
          }
          return operation.run("xor", geom, moreGeoms);
        };
        const difference = function(subjectGeom) {
          for (var _len4 = arguments.length, clippingGeoms = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
            clippingGeoms[_key4 - 1] = arguments[_key4];
          }
          return operation.run("difference", subjectGeom, clippingGeoms);
        };
        var index2 = {
          union,
          intersection,
          xor,
          difference
        };
        return index2;
      }));
    }
  });

  // node_modules/gifenc/dist/gifenc.js
  var require_gifenc = __commonJS({
    "node_modules/gifenc/dist/gifenc.js"(exports) {
      var __defProp2 = Object.defineProperty;
      var __markAsModule = (target) => __defProp2(target, "__esModule", { value: true });
      var __export = (target, all) => {
        for (var name in all)
          __defProp2(target, name, { get: all[name], enumerable: true });
      };
      __markAsModule(exports);
      __export(exports, {
        GIFEncoder: () => GIFEncoder,
        applyPalette: () => applyPalette,
        default: () => src_default,
        nearestColor: () => nearestColor,
        nearestColorIndex: () => nearestColorIndex,
        nearestColorIndexWithDistance: () => nearestColorIndexWithDistance,
        prequantize: () => prequantize,
        quantize: () => quantize,
        snapColorsToPalette: () => snapColorsToPalette
      });
      var constants_default = {
        signature: "GIF",
        version: "89a",
        trailer: 59,
        extensionIntroducer: 33,
        applicationExtensionLabel: 255,
        graphicControlExtensionLabel: 249,
        imageSeparator: 44,
        signatureSize: 3,
        versionSize: 3,
        globalColorTableFlagMask: 128,
        colorResolutionMask: 112,
        sortFlagMask: 8,
        globalColorTableSizeMask: 7,
        applicationIdentifierSize: 8,
        applicationAuthCodeSize: 3,
        disposalMethodMask: 28,
        userInputFlagMask: 2,
        transparentColorFlagMask: 1,
        localColorTableFlagMask: 128,
        interlaceFlagMask: 64,
        idSortFlagMask: 32,
        localColorTableSizeMask: 7
      };
      function createStream(initialCapacity = 256) {
        let cursor = 0;
        let contents = new Uint8Array(initialCapacity);
        return {
          get buffer() {
            return contents.buffer;
          },
          reset() {
            cursor = 0;
          },
          bytesView() {
            return contents.subarray(0, cursor);
          },
          bytes() {
            return contents.slice(0, cursor);
          },
          writeByte(byte) {
            expand2(cursor + 1);
            contents[cursor] = byte;
            cursor++;
          },
          writeBytes(data, offset = 0, byteLength = data.length) {
            expand2(cursor + byteLength);
            for (let i = 0; i < byteLength; i++) {
              contents[cursor++] = data[i + offset];
            }
          },
          writeBytesView(data, offset = 0, byteLength = data.byteLength) {
            expand2(cursor + byteLength);
            contents.set(data.subarray(offset, offset + byteLength), cursor);
            cursor += byteLength;
          }
        };
        function expand2(newCapacity) {
          var prevCapacity = contents.length;
          if (prevCapacity >= newCapacity)
            return;
          var CAPACITY_DOUBLING_MAX = 1024 * 1024;
          newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
          if (prevCapacity != 0)
            newCapacity = Math.max(newCapacity, 256);
          const oldContents = contents;
          contents = new Uint8Array(newCapacity);
          if (cursor > 0)
            contents.set(oldContents.subarray(0, cursor), 0);
        }
      }
      var BITS = 12;
      var DEFAULT_HSIZE = 5003;
      var MASKS = [
        0,
        1,
        3,
        7,
        15,
        31,
        63,
        127,
        255,
        511,
        1023,
        2047,
        4095,
        8191,
        16383,
        32767,
        65535
      ];
      function lzwEncode(width, height, pixels, colorDepth, outStream = createStream(512), accum = new Uint8Array(256), htab = new Int32Array(DEFAULT_HSIZE), codetab = new Int32Array(DEFAULT_HSIZE)) {
        const hsize = htab.length;
        const initCodeSize = Math.max(2, colorDepth);
        accum.fill(0);
        codetab.fill(0);
        htab.fill(-1);
        let cur_accum = 0;
        let cur_bits = 0;
        const init_bits = initCodeSize + 1;
        const g_init_bits = init_bits;
        let clear_flg = false;
        let n_bits = g_init_bits;
        let maxcode = (1 << n_bits) - 1;
        const ClearCode = 1 << init_bits - 1;
        const EOFCode = ClearCode + 1;
        let free_ent = ClearCode + 2;
        let a_count = 0;
        let ent = pixels[0];
        let hshift = 0;
        for (let fcode = hsize; fcode < 65536; fcode *= 2) {
          ++hshift;
        }
        hshift = 8 - hshift;
        outStream.writeByte(initCodeSize);
        output(ClearCode);
        const length3 = pixels.length;
        for (let idx = 1; idx < length3; idx++) {
          next_block: {
            const c = pixels[idx];
            const fcode = (c << BITS) + ent;
            let i = c << hshift ^ ent;
            if (htab[i] === fcode) {
              ent = codetab[i];
              break next_block;
            }
            const disp = i === 0 ? 1 : hsize - i;
            while (htab[i] >= 0) {
              i -= disp;
              if (i < 0)
                i += hsize;
              if (htab[i] === fcode) {
                ent = codetab[i];
                break next_block;
              }
            }
            output(ent);
            ent = c;
            if (free_ent < 1 << BITS) {
              codetab[i] = free_ent++;
              htab[i] = fcode;
            } else {
              htab.fill(-1);
              free_ent = ClearCode + 2;
              clear_flg = true;
              output(ClearCode);
            }
          }
        }
        output(ent);
        output(EOFCode);
        outStream.writeByte(0);
        return outStream.bytesView();
        function output(code) {
          cur_accum &= MASKS[cur_bits];
          if (cur_bits > 0)
            cur_accum |= code << cur_bits;
          else
            cur_accum = code;
          cur_bits += n_bits;
          while (cur_bits >= 8) {
            accum[a_count++] = cur_accum & 255;
            if (a_count >= 254) {
              outStream.writeByte(a_count);
              outStream.writeBytesView(accum, 0, a_count);
              a_count = 0;
            }
            cur_accum >>= 8;
            cur_bits -= 8;
          }
          if (free_ent > maxcode || clear_flg) {
            if (clear_flg) {
              n_bits = g_init_bits;
              maxcode = (1 << n_bits) - 1;
              clear_flg = false;
            } else {
              ++n_bits;
              maxcode = n_bits === BITS ? 1 << n_bits : (1 << n_bits) - 1;
            }
          }
          if (code == EOFCode) {
            while (cur_bits > 0) {
              accum[a_count++] = cur_accum & 255;
              if (a_count >= 254) {
                outStream.writeByte(a_count);
                outStream.writeBytesView(accum, 0, a_count);
                a_count = 0;
              }
              cur_accum >>= 8;
              cur_bits -= 8;
            }
            if (a_count > 0) {
              outStream.writeByte(a_count);
              outStream.writeBytesView(accum, 0, a_count);
              a_count = 0;
            }
          }
        }
      }
      var lzwEncode_default = lzwEncode;
      function rgb888_to_rgb565(r, g, b) {
        return r << 8 & 63488 | g << 2 & 992 | b >> 3;
      }
      function rgba8888_to_rgba4444(r, g, b, a) {
        return r >> 4 | g & 240 | (b & 240) << 4 | (a & 240) << 8;
      }
      function rgb888_to_rgb444(r, g, b) {
        return r >> 4 << 8 | g & 240 | b >> 4;
      }
      function clamp2(value, min, max) {
        return value < min ? min : value > max ? max : value;
      }
      function sqr(value) {
        return value * value;
      }
      function find_nn(bins, idx, hasAlpha) {
        var nn = 0;
        var err = 1e100;
        const bin1 = bins[idx];
        const n1 = bin1.cnt;
        const wa = bin1.ac;
        const wr = bin1.rc;
        const wg = bin1.gc;
        const wb = bin1.bc;
        for (var i = bin1.fw; i != 0; i = bins[i].fw) {
          const bin = bins[i];
          const n2 = bin.cnt;
          const nerr2 = n1 * n2 / (n1 + n2);
          if (nerr2 >= err)
            continue;
          var nerr = 0;
          if (hasAlpha) {
            nerr += nerr2 * sqr(bin.ac - wa);
            if (nerr >= err)
              continue;
          }
          nerr += nerr2 * sqr(bin.rc - wr);
          if (nerr >= err)
            continue;
          nerr += nerr2 * sqr(bin.gc - wg);
          if (nerr >= err)
            continue;
          nerr += nerr2 * sqr(bin.bc - wb);
          if (nerr >= err)
            continue;
          err = nerr;
          nn = i;
        }
        bin1.err = err;
        bin1.nn = nn;
      }
      function create_bin() {
        return {
          ac: 0,
          rc: 0,
          gc: 0,
          bc: 0,
          cnt: 0,
          nn: 0,
          fw: 0,
          bk: 0,
          tm: 0,
          mtm: 0,
          err: 0
        };
      }
      function create_bin_list(data, format) {
        const bincount = format === "rgb444" ? 4096 : 65536;
        const bins = new Array(bincount);
        const size2 = data.length;
        if (format === "rgba4444") {
          for (let i = 0; i < size2; ++i) {
            const color2 = data[i];
            const a = color2 >> 24 & 255;
            const b = color2 >> 16 & 255;
            const g = color2 >> 8 & 255;
            const r = color2 & 255;
            const index2 = rgba8888_to_rgba4444(r, g, b, a);
            let bin = index2 in bins ? bins[index2] : bins[index2] = create_bin();
            bin.rc += r;
            bin.gc += g;
            bin.bc += b;
            bin.ac += a;
            bin.cnt++;
          }
        } else if (format === "rgb444") {
          for (let i = 0; i < size2; ++i) {
            const color2 = data[i];
            const b = color2 >> 16 & 255;
            const g = color2 >> 8 & 255;
            const r = color2 & 255;
            const index2 = rgb888_to_rgb444(r, g, b);
            let bin = index2 in bins ? bins[index2] : bins[index2] = create_bin();
            bin.rc += r;
            bin.gc += g;
            bin.bc += b;
            bin.cnt++;
          }
        } else {
          for (let i = 0; i < size2; ++i) {
            const color2 = data[i];
            const b = color2 >> 16 & 255;
            const g = color2 >> 8 & 255;
            const r = color2 & 255;
            const index2 = rgb888_to_rgb565(r, g, b);
            let bin = index2 in bins ? bins[index2] : bins[index2] = create_bin();
            bin.rc += r;
            bin.gc += g;
            bin.bc += b;
            bin.cnt++;
          }
        }
        return bins;
      }
      function quantize(rgba, maxColors, opts = {}) {
        const {
          format = "rgb565",
          clearAlpha = true,
          clearAlphaColor = 0,
          clearAlphaThreshold = 0,
          oneBitAlpha = false
        } = opts;
        if (!rgba || !rgba.buffer) {
          throw new Error("quantize() expected RGBA Uint8Array data");
        }
        if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
          throw new Error("quantize() expected RGBA Uint8Array data");
        }
        const data = new Uint32Array(rgba.buffer);
        let useSqrt = opts.useSqrt !== false;
        const hasAlpha = format === "rgba4444";
        const bins = create_bin_list(data, format);
        const bincount = bins.length;
        const bincountMinusOne = bincount - 1;
        const heap = new Uint32Array(bincount + 1);
        var maxbins = 0;
        for (var i = 0; i < bincount; ++i) {
          const bin = bins[i];
          if (bin != null) {
            var d = 1 / bin.cnt;
            if (hasAlpha)
              bin.ac *= d;
            bin.rc *= d;
            bin.gc *= d;
            bin.bc *= d;
            bins[maxbins++] = bin;
          }
        }
        if (sqr(maxColors) / maxbins < 0.022) {
          useSqrt = false;
        }
        var i = 0;
        for (; i < maxbins - 1; ++i) {
          bins[i].fw = i + 1;
          bins[i + 1].bk = i;
          if (useSqrt)
            bins[i].cnt = Math.sqrt(bins[i].cnt);
        }
        if (useSqrt)
          bins[i].cnt = Math.sqrt(bins[i].cnt);
        var h, l, l2;
        for (i = 0; i < maxbins; ++i) {
          find_nn(bins, i, false);
          var err = bins[i].err;
          for (l = ++heap[0]; l > 1; l = l2) {
            l2 = l >> 1;
            if (bins[h = heap[l2]].err <= err)
              break;
            heap[l] = h;
          }
          heap[l] = i;
        }
        var extbins = maxbins - maxColors;
        for (i = 0; i < extbins; ) {
          var tb;
          for (; ; ) {
            var b1 = heap[1];
            tb = bins[b1];
            if (tb.tm >= tb.mtm && bins[tb.nn].mtm <= tb.tm)
              break;
            if (tb.mtm == bincountMinusOne)
              b1 = heap[1] = heap[heap[0]--];
            else {
              find_nn(bins, b1, false);
              tb.tm = i;
            }
            var err = bins[b1].err;
            for (l = 1; (l2 = l + l) <= heap[0]; l = l2) {
              if (l2 < heap[0] && bins[heap[l2]].err > bins[heap[l2 + 1]].err)
                l2++;
              if (err <= bins[h = heap[l2]].err)
                break;
              heap[l] = h;
            }
            heap[l] = b1;
          }
          var nb = bins[tb.nn];
          var n1 = tb.cnt;
          var n2 = nb.cnt;
          var d = 1 / (n1 + n2);
          if (hasAlpha)
            tb.ac = d * (n1 * tb.ac + n2 * nb.ac);
          tb.rc = d * (n1 * tb.rc + n2 * nb.rc);
          tb.gc = d * (n1 * tb.gc + n2 * nb.gc);
          tb.bc = d * (n1 * tb.bc + n2 * nb.bc);
          tb.cnt += nb.cnt;
          tb.mtm = ++i;
          bins[nb.bk].fw = nb.fw;
          bins[nb.fw].bk = nb.bk;
          nb.mtm = bincountMinusOne;
        }
        let palette = [];
        var k = 0;
        for (i = 0; ; ++k) {
          let r = clamp2(Math.round(bins[i].rc), 0, 255);
          let g = clamp2(Math.round(bins[i].gc), 0, 255);
          let b = clamp2(Math.round(bins[i].bc), 0, 255);
          let a = 255;
          if (hasAlpha) {
            a = clamp2(Math.round(bins[i].ac), 0, 255);
            if (oneBitAlpha) {
              const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
              a = a <= threshold ? 0 : 255;
            }
            if (clearAlpha && a <= clearAlphaThreshold) {
              r = g = b = clearAlphaColor;
              a = 0;
            }
          }
          const color2 = hasAlpha ? [r, g, b, a] : [r, g, b];
          const exists = existsInPalette(palette, color2);
          if (!exists)
            palette.push(color2);
          if ((i = bins[i].fw) == 0)
            break;
        }
        return palette;
      }
      function existsInPalette(palette, color2) {
        for (let i = 0; i < palette.length; i++) {
          const p = palette[i];
          let matchesRGB = p[0] === color2[0] && p[1] === color2[1] && p[2] === color2[2];
          let matchesAlpha = p.length >= 4 && color2.length >= 4 ? p[3] === color2[3] : true;
          if (matchesRGB && matchesAlpha)
            return true;
        }
        return false;
      }
      function euclideanDistanceSquared(a, b) {
        var sum = 0;
        var n;
        for (n = 0; n < a.length; n++) {
          const dx = a[n] - b[n];
          sum += dx * dx;
        }
        return sum;
      }
      function roundStep(byte, step) {
        return step > 1 ? Math.round(byte / step) * step : byte;
      }
      function prequantize(rgba, { roundRGB = 5, roundAlpha = 10, oneBitAlpha = null } = {}) {
        const data = new Uint32Array(rgba.buffer);
        for (let i = 0; i < data.length; i++) {
          const color2 = data[i];
          let a = color2 >> 24 & 255;
          let b = color2 >> 16 & 255;
          let g = color2 >> 8 & 255;
          let r = color2 & 255;
          a = roundStep(a, roundAlpha);
          if (oneBitAlpha) {
            const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
            a = a <= threshold ? 0 : 255;
          }
          r = roundStep(r, roundRGB);
          g = roundStep(g, roundRGB);
          b = roundStep(b, roundRGB);
          data[i] = a << 24 | b << 16 | g << 8 | r << 0;
        }
      }
      function applyPalette(rgba, palette, format = "rgb565") {
        if (!rgba || !rgba.buffer) {
          throw new Error("quantize() expected RGBA Uint8Array data");
        }
        if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
          throw new Error("quantize() expected RGBA Uint8Array data");
        }
        if (palette.length > 256) {
          throw new Error("applyPalette() only works with 256 colors or less");
        }
        const data = new Uint32Array(rgba.buffer);
        const length3 = data.length;
        const bincount = format === "rgb444" ? 4096 : 65536;
        const index2 = new Uint8Array(length3);
        const cache = new Array(bincount);
        const hasAlpha = format === "rgba4444";
        if (format === "rgba4444") {
          for (let i = 0; i < length3; i++) {
            const color2 = data[i];
            const a = color2 >> 24 & 255;
            const b = color2 >> 16 & 255;
            const g = color2 >> 8 & 255;
            const r = color2 & 255;
            const key = rgba8888_to_rgba4444(r, g, b, a);
            const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGBA(r, g, b, a, palette);
            index2[i] = idx;
          }
        } else {
          const rgb888_to_key = format === "rgb444" ? rgb888_to_rgb444 : rgb888_to_rgb565;
          for (let i = 0; i < length3; i++) {
            const color2 = data[i];
            const b = color2 >> 16 & 255;
            const g = color2 >> 8 & 255;
            const r = color2 & 255;
            const key = rgb888_to_key(r, g, b);
            const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGB(r, g, b, palette);
            index2[i] = idx;
          }
        }
        return index2;
      }
      function nearestColorIndexRGBA(r, g, b, a, palette) {
        let k = 0;
        let mindist = 1e100;
        for (let i = 0; i < palette.length; i++) {
          const px2 = palette[i];
          const a2 = px2[3];
          let curdist = sqr2(a2 - a);
          if (curdist > mindist)
            continue;
          const r2 = px2[0];
          curdist += sqr2(r2 - r);
          if (curdist > mindist)
            continue;
          const g2 = px2[1];
          curdist += sqr2(g2 - g);
          if (curdist > mindist)
            continue;
          const b2 = px2[2];
          curdist += sqr2(b2 - b);
          if (curdist > mindist)
            continue;
          mindist = curdist;
          k = i;
        }
        return k;
      }
      function nearestColorIndexRGB(r, g, b, palette) {
        let k = 0;
        let mindist = 1e100;
        for (let i = 0; i < palette.length; i++) {
          const px2 = palette[i];
          const r2 = px2[0];
          let curdist = sqr2(r2 - r);
          if (curdist > mindist)
            continue;
          const g2 = px2[1];
          curdist += sqr2(g2 - g);
          if (curdist > mindist)
            continue;
          const b2 = px2[2];
          curdist += sqr2(b2 - b);
          if (curdist > mindist)
            continue;
          mindist = curdist;
          k = i;
        }
        return k;
      }
      function snapColorsToPalette(palette, knownColors, threshold = 5) {
        if (!palette.length || !knownColors.length)
          return;
        const paletteRGB = palette.map((p) => p.slice(0, 3));
        const thresholdSq = threshold * threshold;
        const dim = palette[0].length;
        for (let i = 0; i < knownColors.length; i++) {
          let color2 = knownColors[i];
          if (color2.length < dim) {
            color2 = [color2[0], color2[1], color2[2], 255];
          } else if (color2.length > dim) {
            color2 = color2.slice(0, 3);
          } else {
            color2 = color2.slice();
          }
          const r = nearestColorIndexWithDistance(paletteRGB, color2.slice(0, 3), euclideanDistanceSquared);
          const idx = r[0];
          const distanceSq = r[1];
          if (distanceSq > 0 && distanceSq <= thresholdSq) {
            palette[idx] = color2;
          }
        }
      }
      function sqr2(a) {
        return a * a;
      }
      function nearestColorIndex(colors, pixel, distanceFn = euclideanDistanceSquared) {
        let minDist = Infinity;
        let minDistIndex = -1;
        for (let j = 0; j < colors.length; j++) {
          const paletteColor = colors[j];
          const dist3 = distanceFn(pixel, paletteColor);
          if (dist3 < minDist) {
            minDist = dist3;
            minDistIndex = j;
          }
        }
        return minDistIndex;
      }
      function nearestColorIndexWithDistance(colors, pixel, distanceFn = euclideanDistanceSquared) {
        let minDist = Infinity;
        let minDistIndex = -1;
        for (let j = 0; j < colors.length; j++) {
          const paletteColor = colors[j];
          const dist3 = distanceFn(pixel, paletteColor);
          if (dist3 < minDist) {
            minDist = dist3;
            minDistIndex = j;
          }
        }
        return [minDistIndex, minDist];
      }
      function nearestColor(colors, pixel, distanceFn = euclideanDistanceSquared) {
        return colors[nearestColorIndex(colors, pixel, distanceFn)];
      }
      function GIFEncoder(opt = {}) {
        const { initialCapacity = 4096, auto = true } = opt;
        const stream = createStream(initialCapacity);
        const HSIZE = 5003;
        const accum = new Uint8Array(256);
        const htab = new Int32Array(HSIZE);
        const codetab = new Int32Array(HSIZE);
        let hasInit = false;
        return {
          reset() {
            stream.reset();
            hasInit = false;
          },
          finish() {
            stream.writeByte(constants_default.trailer);
          },
          bytes() {
            return stream.bytes();
          },
          bytesView() {
            return stream.bytesView();
          },
          get buffer() {
            return stream.buffer;
          },
          get stream() {
            return stream;
          },
          writeHeader,
          writeFrame(index2, width, height, opts = {}) {
            const {
              transparent = false,
              transparentIndex = 0,
              delay = 0,
              palette = null,
              repeat = 0,
              colorDepth = 8,
              dispose = -1
            } = opts;
            let first = false;
            if (auto) {
              if (!hasInit) {
                first = true;
                writeHeader();
                hasInit = true;
              }
            } else {
              first = Boolean(opts.first);
            }
            width = Math.max(0, Math.floor(width));
            height = Math.max(0, Math.floor(height));
            if (first) {
              if (!palette) {
                throw new Error("First frame must include a { palette } option");
              }
              encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth);
              encodeColorTable(stream, palette);
              if (repeat >= 0) {
                encodeNetscapeExt(stream, repeat);
              }
            }
            const delayTime = Math.round(delay / 10);
            encodeGraphicControlExt(stream, dispose, delayTime, transparent, transparentIndex);
            const useLocalColorTable = Boolean(palette) && !first;
            encodeImageDescriptor(stream, width, height, useLocalColorTable ? palette : null);
            if (useLocalColorTable)
              encodeColorTable(stream, palette);
            encodePixels(stream, index2, width, height, colorDepth, accum, htab, codetab);
          }
        };
        function writeHeader() {
          writeUTFBytes(stream, "GIF89a");
        }
      }
      function encodeGraphicControlExt(stream, dispose, delay, transparent, transparentIndex) {
        stream.writeByte(33);
        stream.writeByte(249);
        stream.writeByte(4);
        if (transparentIndex < 0) {
          transparentIndex = 0;
          transparent = false;
        }
        var transp, disp;
        if (!transparent) {
          transp = 0;
          disp = 0;
        } else {
          transp = 1;
          disp = 2;
        }
        if (dispose >= 0) {
          disp = dispose & 7;
        }
        disp <<= 2;
        const userInput = 0;
        stream.writeByte(0 | disp | userInput | transp);
        writeUInt16(stream, delay);
        stream.writeByte(transparentIndex || 0);
        stream.writeByte(0);
      }
      function encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth = 8) {
        const globalColorTableFlag = 1;
        const sortFlag = 0;
        const globalColorTableSize = colorTableSize(palette.length) - 1;
        const fields10 = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
        const backgroundColorIndex = 0;
        const pixelAspectRatio = 0;
        writeUInt16(stream, width);
        writeUInt16(stream, height);
        stream.writeBytes([fields10, backgroundColorIndex, pixelAspectRatio]);
      }
      function encodeNetscapeExt(stream, repeat) {
        stream.writeByte(33);
        stream.writeByte(255);
        stream.writeByte(11);
        writeUTFBytes(stream, "NETSCAPE2.0");
        stream.writeByte(3);
        stream.writeByte(1);
        writeUInt16(stream, repeat);
        stream.writeByte(0);
      }
      function encodeColorTable(stream, palette) {
        const colorTableLength = 1 << colorTableSize(palette.length);
        for (let i = 0; i < colorTableLength; i++) {
          let color2 = [0, 0, 0];
          if (i < palette.length) {
            color2 = palette[i];
          }
          stream.writeByte(color2[0]);
          stream.writeByte(color2[1]);
          stream.writeByte(color2[2]);
        }
      }
      function encodeImageDescriptor(stream, width, height, localPalette) {
        stream.writeByte(44);
        writeUInt16(stream, 0);
        writeUInt16(stream, 0);
        writeUInt16(stream, width);
        writeUInt16(stream, height);
        if (localPalette) {
          const interlace = 0;
          const sorted = 0;
          const palSize = colorTableSize(localPalette.length) - 1;
          stream.writeByte(128 | interlace | sorted | 0 | palSize);
        } else {
          stream.writeByte(0);
        }
      }
      function encodePixels(stream, index2, width, height, colorDepth = 8, accum, htab, codetab) {
        lzwEncode_default(width, height, index2, colorDepth, stream, accum, htab, codetab);
      }
      function writeUInt16(stream, short) {
        stream.writeByte(short & 255);
        stream.writeByte(short >> 8 & 255);
      }
      function writeUTFBytes(stream, text2) {
        for (var i = 0; i < text2.length; i++) {
          stream.writeByte(text2.charCodeAt(i));
        }
      }
      function colorTableSize(length3) {
        return Math.max(Math.ceil(Math.log2(length3)), 1);
      }
      var src_default = GIFEncoder;
    }
  });

  // desktop/third-person.js
  var headHeight = 28;
  var thirdView = [-0.9, 0.32, -1];
  function standingShoulder(side) {
    return new THREE.Vector3(side === "right" ? 5 : -5, 22, 0);
  }
  function fitSupport(anchor, target, shoulder, reach, bindSpan, scale2) {
    const grip = target.clone().sub(anchor);
    const span = grip.length();
    const drift = Math.abs(span / scale2 - bindSpan);
    if (drift >= 2 || span < 1e-5) return;
    const axis2 = shoulder.clone().sub(anchor);
    const distance3 = axis2.length();
    if (distance3 < 1e-5) return;
    axis2.divideScalar(distance3);
    const miss = Math.max(Math.abs(distance3 - reach) - span, span - distance3 - reach);
    let release = Math.max(drift, miss) / 2;
    if (release >= 1) return;
    const along = Math.max(-span, Math.min(span, (span * span + distance3 * distance3 - reach * reach) / (2 * distance3)));
    const radial = grip.clone().addScaledVector(axis2, -grip.dot(axis2));
    const band = Math.min(span, reach) / 8;
    const radiusSq = radial.lengthSq();
    if (radiusSq < band * band) {
      const bias = band * (1 - radiusSq / (band * band)) ** 2;
      radial.y -= bias * axis2.z * axis2.z;
      radial.z -= bias;
      radial.addScaledVector(axis2, -radial.dot(axis2));
      release = Math.max(release, 1 - 4 * radial.length() / band);
      if (release >= 1) return new THREE.Matrix4();
    }
    const fitted = radial.setLength(Math.sqrt(span * span - along * along)).addScaledVector(axis2, along);
    const turn = swingTo(grip.normalize(), fitted.normalize());
    turn.slerp(new THREE.Quaternion(), release * release * (3 - 2 * release));
    return new THREE.Matrix4().makeTranslation(anchor.x, anchor.y, anchor.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(turn)).multiply(new THREE.Matrix4().makeTranslation(-anchor.x, -anchor.y, -anchor.z));
  }
  function alignGrips(base, primary, support, palmX, bindSpan, scale2) {
    const arm = support.matrix;
    if (!new THREE.Vector3().setFromMatrixColumn(arm, 0).cross(new THREE.Vector3().setFromMatrixColumn(arm, 1)).lengthSq()) return;
    const anchor = new THREE.Vector3(-palmX, 8, 0).applyMatrix4(primary.matrix);
    const palm = new THREE.Vector3(palmX, 8, 0);
    const turn = fitSupport(anchor, palm.clone().applyMatrix4(arm), standingShoulder(support.side), palm.length(), bindSpan, scale2);
    if (turn) {
      base.premultiply(turn);
      arm.premultiply(turn);
    }
  }
  function swingTo(from, to) {
    const swing = new THREE.Quaternion();
    if (from.dot(to) >= -0.999999) return swing.setFromUnitVectors(from, to);
    if (Math.abs(from.x) > Math.abs(from.z)) swing.set(-from.y, from.x, 0, 0);
    else swing.set(0, -from.z, from.y, 0);
    return swing.normalize();
  }
  function solveSupport(matrix, side, palmX) {
    const shoulder = standingShoulder(side);
    const palm = new THREE.Vector3(palmX, 8, 0);
    const target = palm.clone().applyMatrix4(matrix);
    const x = new THREE.Vector3().setFromMatrixColumn(matrix, 0).normalize();
    const z = new THREE.Vector3().crossVectors(x, new THREE.Vector3().setFromMatrixColumn(matrix, 1)).normalize();
    if (!z.lengthSq()) return null;
    const rotation2 = new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z);
    const direction2 = target.clone().sub(shoulder);
    const inward = side === "right" ? -direction2.x : direction2.x;
    direction2.z = Math.min(direction2.z, -Math.max(0, inward, 2 - Math.abs(direction2.y)));
    const from = palm.clone().transformDirection(rotation2);
    if (direction2.lengthSq() > 1e-10) {
      rotation2.premultiply(new THREE.Matrix4().makeRotationFromQuaternion(swingTo(from, direction2.normalize())));
    }
    matrix.copy(rotation2).setPosition(shoulder);
    return palm.applyMatrix4(matrix).sub(target);
  }
  function addMannequin(scene2, owned, arms, slim) {
    function block(name, size2, position, color2) {
      const geometry = new THREE.BoxGeometry(...size2);
      const material = new THREE.MeshLambertMaterial({ color: color2 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = name;
      mesh.position.set(...position);
      scene2.add(mesh);
      owned.push(geometry, material);
    }
    block("head", [8, 8, 8], [0, headHeight, 0], 8886446);
    block("body", [8, 12, 4], [0, 18, 0], 4478578);
    for (const side of ["right", "left"]) {
      const sign = side === "right" ? 1 : -1;
      block(side + "_eye", [1.5, 0.75, 0.1], [sign * 2, 27.5, -4], 2570318);
      block(side + "_leg", [4, 12, 4], [sign * 2, 6, 0], 3490652);
      if (!arms.some((a) => a.side === side)) {
        block(side + "_rest", [slim ? 3 : 4, 12, 4], [sign * (slim ? 5.5 : 6), 18, 0], 6649998);
      }
    }
  }

  // desktop/arm-drive.js
  var drivers = /* @__PURE__ */ new WeakMap();
  var rad = Math.PI / 180;
  function storageKey(project3) {
    return project3.save_path && `blockbench_new.armDrive.v1:${project3.save_path}`;
  }
  function validate(project3, arms, profile) {
    const { root, grip, ...values } = profile;
    const names2 = ["liftY", "liftForward", "pitch", "yaw", "lateralReach", "lateralOffset", "sweep", "cancelYaw", "cancelRoll", "backPitch", "gripBackPitch"];
    if (Object.keys(values).length !== names2.length || names2.some((k) => !Number.isFinite(values[k]) || Math.abs(values[k]) > 360)) {
      throw Error(`\u9A71\u52A8\u9700\u6307\u5B9A root\u3001grip \u9AA8\u548C\u6709\u9650\u6570\u503C ${names2.join("\u3001")}`);
    }
    if (values.liftY <= 0 || values.liftForward <= 0 || values.lateralReach <= 0) throw Error("\u62AC\u81C2\u8DDD\u79BB\u548C\u4FA7\u5411\u81C2\u957F\u987B\u4E3A\u6B63\u6570");
    function bone(id2) {
      const found = project3.groups.filter((g) => g.name === id2 || g.uuid === id2);
      if (found.length !== 1 || found[0].export === false) throw Error(`\u9A71\u52A8\u9AA8 ${id2} \u7F3A\u5931\u3001\u91CD\u540D\u6216\u4E0D\u53EF\u5BFC\u51FA`);
      return found[0];
    }
    const drive = bone(root), item = bone(grip);
    if (item.parent !== drive || arms.some(({ group }) => group === item || group.parent !== drive)) throw Error("\u624B\u81C2\u4E0E\u7269\u54C1\u63E1\u8F74\u5FC5\u987B\u662F\u9A71\u52A8\u9AA8\u4E0B\u7684\u72EC\u7ACB\u5B50\u9AA8");
    for (const node of project3.elements) {
      if (node.export === false || arms.some(({ group: group2 }) => node.parent === group2 && node.type === "cube") || !node.mesh?.isMesh) continue;
      let group = node.parent;
      while (group && group !== "root" && group !== item) group = group.parent;
      if (group !== item) throw Error(`\u7269\u54C1\u51E0\u4F55 ${node.name} \u4E0D\u5728\u63E1\u8F74\u4E0B\uFF0C\u4E0D\u80FD\u4EE5\u5355\u4E00\u63E1\u8F74\u9A71\u52A8`);
    }
    return { root: drive.uuid, grip: item.uuid, ...values };
  }
  function setDriver({ project: project3, arms, config }, profile) {
    const key = storageKey(project3);
    if (profile === null) {
      if (key) globalThis.localStorage?.removeItem(key);
      drivers.delete(project3);
      return { text: "\u5DF2\u6E05\u9664\u672C\u673A\u6839\u8F68\u6DF7\u5408\u914D\u7F6E\uFF0C\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8\u5DF2\u505C\u7528\u3002" };
    }
    if (!profile || typeof profile !== "object") throw Error("\u6839\u8F68\u6DF7\u5408\u9700 driver \u53C2\u6570\uFF0C\u4F20 null \u6E05\u9664");
    const arm = arms.find((a) => a.side === config.primary).group;
    const driver2 = validate(project3, arms, profile);
    const entry = { arm: arm.uuid, driver: driver2 };
    if (key) globalThis.localStorage?.setItem(key, JSON.stringify(entry));
    drivers.set(project3, entry);
    return { text: `\u5DF2\u914D\u7F6E\u7B2C\u4E09\u4EBA\u79F0\u6839\u8F68\u6DF7\u5408\uFF08${key ? "\u672C\u673A\u5F53\u524D\u5DE5\u7A0B" : "\u672C\u6B21\u6253\u5F00\u671F\u95F4"}\uFF09\u3002\u4EC5\u5F71\u54CD\u9884\u89C8\uFF0C\u4E0D\u6539\u6A21\u578B\u548C\u5BFC\u51FA\u3002`, data: driver2 };
  }
  function projectDriver(project3) {
    const key = storageKey(project3);
    if (!drivers.has(project3)) {
      let entry;
      try {
        const raw = key && globalThis.localStorage?.getItem(key);
        if (raw) entry = JSON.parse(raw);
      } catch {
      }
      drivers.set(project3, entry);
    }
    return drivers.get(project3);
  }
  function resolveDriver({ project: project3, arms, config }) {
    const entry = projectDriver(project3);
    const arm = arms.find((a) => a.side === config.primary).group;
    if (!entry || entry.arm !== arm.uuid) throw Error('\u7B2C\u4E09\u4EBA\u79F0\u4EC5\u652F\u6301\u6839\u8F68\u6DF7\u5408\uFF0C\u8BF7\u6309\u5B9E\u9645\u73A9\u5BB6\u5C42\u7528 third_person \u7684 op:"driver" \u914D\u7F6E\u5F53\u524D\u4E3B\u81C2');
    const profile = validate(project3, arms, entry.driver);
    return { profile, root: arm.parent, grip: project3.groups.find((g) => g.uuid === profile.grip) };
  }
  function angles({ mesh, rotation: rotation2 }) {
    return ["x", "y", "z"].map((axis2, i) => mesh.rotation[axis2] - (mesh.fix_rotation?.[axis2] ?? (rotation2?.[i] ?? 0) * rad));
  }
  function drivePose({ profile: p, root, grip }, arm, palmX, shoulder, adjust, base) {
    if (!root.mesh || !grip.mesh || !grip.mesh.matrixWorld.determinant()) throw Error("\u9A71\u52A8\u9AA8\u6216\u63E1\u8F74\u672A\u5C31\u7EEA\uFF0C\u68C0\u67E5\u9AA8\u67B6\u4E0E\u7F29\u653E");
    const rest2 = root.mesh.fix_position ?? new THREE.Vector3(...root.origin).sub(new THREE.Vector3(...root.parent?.origin ?? [0, 0, 0]));
    const { x, y, z } = root.mesh.position.clone().sub(rest2);
    const [rx, ry, rz] = angles(root), [gx, gy, gz] = angles(grip);
    const sign = arm.side === "right" ? 1 : -1;
    const lift = THREE.MathUtils.clamp(Math.max(y / p.liftY, -z / p.liftForward), 0, 1);
    const offset = p.lateralOffset * lift;
    const outward = Math.atan2(x + offset, p.lateralReach - z);
    const pitch = p.pitch * rad - Math.atan2(y, 8 - z);
    const yaw = sign * (p.yaw * rad + ry + outward);
    const roll = sign * (rz - Math.atan2(offset, 8));
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 10, 0, 0));
    q.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, "ZYX")), lift);
    arm.matrix.makeScale(-1, -1, 1).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).setPosition(shoulder);
    const palm = new THREE.Vector3(palmX, 8, 0).applyMatrix4(arm.matrix);
    const [a, b, c] = (adjust?.rotation ?? [0, 0, 0]).map((n) => n * rad);
    const bend = (v, k) => v > 0 ? v * k : v;
    base.makeRotationY(sign * (b - outward * lift * p.sweep - ry + p.cancelYaw * rad * lift)).multiply(new THREE.Matrix4().makeRotationZ(sign * (c - rz + p.cancelRoll * rad * lift))).multiply(new THREE.Matrix4().makeRotationX(a + bend(rx, p.backPitch))).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(bend(gx, p.gripBackPitch), sign * gy, sign * gz, "ZYX"))).scale(new THREE.Vector3().setScalar(adjust?.scale ?? 1)).setPosition(palm);
    base.multiply(grip.mesh.matrixWorld.clone().invert());
    return lift;
  }

  // desktop/results.js
  function info(data) {
    return data === void 0 ? { text: "\u5B8C\u6210" } : { data };
  }
  function cell(value) {
    if (value === void 0) return "\u2014";
    if (typeof value === "string" && value && !/[\s,;="\\[\]{}\x00-\x1f]/u.test(value) && !/^(?:—|null|true|false|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)$/i.test(value)) return value;
    return JSON.stringify(value);
  }
  var columns = {
    selection: "name uuid",
    checkpoint: "name undoIndex",
    texture: "uuid name width(px) height(px)",
    textures: "uuid name width(px) height(px)",
    viewport: "id active width height position target",
    instances: "name face material",
    layers: "name uuid opacity visible",
    keys: "uuid time(s) channel easing",
    bounds: "name min(XYZ) max(XYZ) size(XYZ)",
    weights: "bone \u9876\u70B9\u6743\u91CD",
    effect: "time(s) [effect,locator,script]\u5217\u8868",
    material: "name uuid is_material",
    camera: "id \u914D\u7F6E",
    brush: "name \u914D\u7F6E",
    scan: "index tag id label x y width height disabled",
    panels: "id name slot folded visible",
    widget: "id name type enabled",
    actions: "id name category plugin enabled",
    fields: "id type label options",
    channels: "channel texture",
    shapes: "name uuid stretch shading_mode double_sided",
    attachments: "name children"
  };
  function table(keys, rows) {
    return [keys.map(cell).join("	"), ...rows.map((row) => row.map(cell).join("	"))].join("\n");
  }
  function objectRows(rows, keys = [...new Set(rows.flatMap(Object.keys))]) {
    if (!keys.length || keys.length > 24) return rows.map(cell).join("\n");
    const common3 = [], visible4 = keys.filter((key) => {
      if (rows.length < 2 || !["group", "texture", "origin", "rotation", "inflate", "type", "axes", "offset", "ratio"].includes(key)) return true;
      const value = cell(rows[0][key]);
      if (!rows.every((row) => cell(row[key]) === value)) return true;
      common3.push(`${key}=${value}`);
      return false;
    });
    if (!visible4.length) return rows.map(cell).join("\n");
    const body = table(visible4, rows.map((row) => visible4.map((k) => Object.hasOwn(row, k) ? row[k] : void 0)));
    return common3.length ? `\u5171\u7528 ${common3.join(" ")}
${body}` : body;
  }
  function tree(rows) {
    const children = /* @__PURE__ */ new Map(), ids2 = new Set(rows.map((row) => row[0]));
    for (const row of rows) {
      if (!children.has(row[2])) children.set(row[2], []);
      children.get(row[2]).push(row);
    }
    const lines = ["\u5C42\u7EA7 \xB7 name uuid"], seen = /* @__PURE__ */ new Set();
    const stack = rows.filter((row) => !ids2.has(row[2])).reverse().map((row) => [row, 0]);
    while (stack.length) {
      const [[id2, name, parent], depth] = stack.pop();
      if (seen.has(id2) || depth > 32) break;
      seen.add(id2);
      lines.push(`${"  ".repeat(depth)}${cell(name)} ${cell(id2)}${!depth && parent ? ` parent=${cell(parent)}` : ""}`);
      const nodes2 = children.get(id2) ?? [];
      for (let i = nodes2.length - 1; i >= 0; i--) stack.push([nodes2[i], depth + 1]);
    }
    return seen.size === rows.length ? lines.join("\n") : table(["uuid", "name", "parent"], rows);
  }
  function list(name, rows) {
    if (!rows.length) return "\u65E0\u8BB0\u5F55";
    if (name === "tree") return tree(rows);
    if (name === "mesh_select") return `\u9876\u70B9 ${rows[0]} \xB7 \u8FB9 ${rows[1]} \xB7 \u9762 ${rows[2]}`;
    let header = Object.hasOwn(columns, name) && columns[name];
    if (name === "rig") {
      if (rows[0].length === 2) return table(["name", "uuid"], rows);
      const same = rows.every((row) => row[4] !== void 0 && cell(row[4]) === cell(row[5]));
      const nodes2 = rows.map(([type, name2, uuid, parent, origin, position, ik]) => ({
        type,
        name: name2,
        uuid,
        parent: parent ?? "root",
        origin,
        ...!same && { position },
        ...ik
      }));
      return (same ? "position=origin \xB7 XYZ\n" : "") + objectRows(nodes2);
    }
    if (header) {
      const keys = header.split(" ");
      if (rows.every((row) => Array.isArray(row) && row.length === keys.length)) return table(keys, rows);
    }
    if (rows.every((row) => row && typeof row === "object" && !Array.isArray(row))) return objectRows(rows);
    if (name === "validation") return rows.map((message) => `- ${cell(message)}`).join("\n");
    return rows.map(cell).join(" ");
  }
  function fields(data, depth = 0) {
    const parts = [], nested = [];
    for (const [key, value] of Object.entries(data)) {
      if (value === void 0) continue;
      const label5 = cell(key);
      if (Array.isArray(value) && value.length && value.every((v) => v && typeof v === "object")) {
        const schema = ["fields", "channels", "shapes", "attachments"].includes(key) ? key : "";
        nested.push(`${label5}:
${list(schema, value)}`);
      } else if (value && typeof value === "object" && !Array.isArray(value) && depth < 2) {
        nested.push(`${label5}: ${fields(value, depth + 1).replaceAll("\n", "\n  ")}`);
      } else parts.push(`${label5}=${cell(value)}`);
    }
    return [parts.join(" "), ...nested].filter(Boolean).join("\n") || "\u65E0\u5B57\u6BB5";
  }
  function describe(name, data) {
    if (Array.isArray(data)) return list(name, data);
    if (data === null || typeof data !== "object") {
      if (typeof data === "number") {
        const unit5 = { paint: "\u7B14", keys: "\u4E2A\u5173\u952E\u5E27", copy_keys: "\u4E2A\u5173\u952E\u5E27", effect: "\u7EC4\u7C92\u5B50\u5E27", weights: "\u7EC4\u6743\u91CD" }[name];
        if (unit5) return `\u5DF2\u5904\u7406 ${data} ${unit5}`;
      }
      return cell(data);
    }
    if (name === "curve") {
      const { page: page2, pages, total, canCreate, blockers, warnings, cubes, points: points2, ...metrics } = data;
      const next = page2 + 1 < pages ? ` \xB7 \u4E0B\u4E00\u9875 page=${page2 + 1}` : "";
      return [
        `${cubes ? `canCreate=${canCreate} \xB7 \u65B9\u76D2` : "\u91C7\u6837\u70B9"} ${total} \xB7 page=${page2}\uFF08\u5171 ${pages} \u9875\uFF09${next}`,
        blockers?.length && `\u963B\u6B62\u521B\u5EFA\uFF1A${blockers.map(cell).join("\uFF1B")}`,
        warnings?.length && `\u63D0\u793A\uFF1A${warnings.map(cell).join("\uFF1B")}`,
        cubes && fields(metrics),
        cubes ? objectRows(cubes) : points2.map(cell).join(" ")
      ].filter(Boolean).join("\n");
    }
    if (["scan", "panels", "widget", "actions"].includes(name) && Array.isArray(data.items)) {
      const { next, items, ...meta } = data;
      return `${fields(meta)}${next == null ? "" : ` \xB7 \u4E0B\u4E00\u9875 offset=${next}`}
${list(name, items)}`;
    }
    return fields(data);
  }
  function shorten(text2, limit, hint) {
    if (text2.length <= limit) return text2;
    const end = text2.lastIndexOf("\n", limit);
    const prefix = end > 0 ? text2.slice(0, end) : text2.slice(0, limit).replace(/[\uD800-\uDBFF]$/, "");
    return `${prefix}\u2026\uFF08${hint}\uFF09`;
  }
  function nativeResult(name, result, raw) {
    if (raw) {
      result.text ??= JSON.stringify(result.data) ?? "\u5B8C\u6210";
      delete result.data;
      return result;
    }
    result.text ??= describe(name, result.data);
    if (!["curve", "first_person", "third_person"].includes(name) && result.text.length > 3200) {
      const hint = name === "batch" ? "\u5DF2\u622A\u65AD\uFF1B\u7528\u53EA\u8BFB\u67E5\u8BE2\u6838\u5BF9\u5404\u6B65\uFF0C\u52FF\u91CD\u653E\u6279\u6B21" : result.data?.items && Object.hasOwn(result.data, "next") ? "\u672C\u9875\u5DF2\u622A\u65AD\uFF1B\u5148\u51CF\u5C0F limit\uFF0C\u52FF\u8DF3\u9875\u6216\u91CD\u653E\u5199\u5165" : "\u5DF2\u622A\u65AD\uFF1B\u67E5\u8BE2\u53EF\u7F29\u5C0F\u8303\u56F4\u6216\u4F20 raw:true\uFF0C\u52FF\u91CD\u653E\u5199\u5165";
      result.text = shorten(result.text, 3200, hint);
      result.truncated = true;
      delete result.data;
    }
    return result;
  }

  // desktop/constraints.js
  var constraintKey = "blockbench_new_constraints";
  var constraintHelp = `\u666E\u901A\u9AA8\u7EC4\u7EA6\u675F\u3002\u7A7A\u53C2\u6570\u5217\u51FA\uFF0Citems \u6279\u91CF\u65B0\u589E\uFF0C\u5E26\u5DF2\u6709 id \u6574\u6761\u66FF\u6362\uFF0Cremove:[id] \u5220\u9664\u3002bone\uFF08\u53D7\u63A7\uFF09\u4E0E source\uFF08\u9A71\u52A8\uFF09\u586B\u552F\u4E00\u9AA8\u540D\u6216 UUID\u3002axes \u9ED8\u8BA4 xyz\uFF0C\u53EF\u9009\u4EFB\u610F\u975E\u7A7A\u5B50\u96C6\u3002
copy_position \u6309\u6A21\u578B\u7A7A\u95F4\u8DDF\u968F source \u67A2\u8F74\uFF1Bcopy_rotation \u590D\u5236\u76F8\u5BF9\u9759\u6B62\u59FF\u6001\u7684\u5C40\u90E8\u65CB\u8F6C\uFF08\u5EA6\uFF09\u3002\u590D\u5236\u5747\u7528 source \xD7 ratio\uFF08\u9ED8\u8BA4 1\uFF0C\u8D1F\u503C\u53CD\u5411\uFF09+ offset\uFF08\u9ED8\u8BA4 [0,0,0]\uFF09\u3002limit_position\u3001limit_rotation \u7EA6\u675F\u76F8\u5BF9\u9759\u6B62\u59FF\u6001\u7684\u5C40\u90E8\u4F4D\u79FB\u3001\u65CB\u8F6C\uFF0Cmin/max \u81F3\u5C11\u4E00\u7AEF\u4E3A XYZ \u6570\u7EC4\uFF0C\u67D0\u8F74\u4E0D\u9650\u586B null\u3002\u539F\u751F IK \u540E\u5148\u590D\u5236\u518D\u9650\u5236\uFF1B\u540C\u4E00\u9AA8\u540C\u7C7B\u7EA6\u675F\u4E0D\u80FD\u91CD\u590D\u63A7\u5236\u540C\u4E00\u8F74\u3002
\u5148\u67E5\u5DF2\u6709\u7EA6\u675F\u3002\u7A33\u5B9A\u5173\u7CFB\u5728\u5DE5\u7A0B\u5185\u8DE8\u7247\u6BB5\u590D\u7528\uFF1B\u521A\u6027\u9644\u7740\u7528\u7236\u5B50\u5C42\u7EA7\uFF0C\u4E34\u65F6\u63A5\u89E6\u7528\u7247\u6BB5 IK\u3002\u793A\u4F8B\uFF1A\u4ECE\u52A8\u9AA8\u53CD\u5411\u534A\u901F\uFF0C\u5C40\u90E8\u8F6C\u89D2\u9650\u5236\u5728 \xB140\xB0\uFF0C\u53EA\u7ED9 motor \u7684 Z \u65CB\u8F6C\u6253\u952E\uFF1A
{"name":"constraint","revision":"1","args":{"items":[{"type":"copy_rotation","source":"motor","bone":"lever","axes":"z","ratio":-0.5},{"type":"limit_rotation","bone":"lever","axes":"z","min":[null,null,-40],"max":[null,null,40]}]}}
\u7528\u6700\u65B0 revision \u5199\u5165\uFF0C\u518D\u7528 bb_render(rig:true) \u9A8C\u8BC1\u4E2D\u95F4\u5E27\u3001\u5230\u9650\u548C\u56DE\u7A0B\u3002`;
  var constraintLabels = {
    copy_position: "\u4F4D\u7F6E\u8DDF\u968F",
    copy_rotation: "\u590D\u5236\u65CB\u8F6C",
    limit_position: "\u9650\u5236\u4F4D\u79FB",
    limit_rotation: "\u9650\u5236\u65CB\u8F6C"
  };
  var types = Object.keys(constraintLabels);
  var xyz = "xyz";
  var rad2 = Math.PI / 180;
  function listConstraints(project3 = globalThis.Project) {
    const items = project3?.[constraintKey] ?? [];
    if (!Array.isArray(items)) throw Error("\u5DE5\u7A0B\u9AA8\u9ABC\u7EA6\u675F\u6570\u636E\u5E94\u4E3A\u6570\u7EC4");
    return structuredClone(items);
  }
  function vector(value, field2, nullable = false) {
    if (!Array.isArray(value) || value.length !== 3 || ![...value].every((n) => Number.isFinite(n) || nullable && n === null)) {
      throw Error(`${field2} \u9700\u4E3A\u4E09\u4E2A\u6709\u9650\u6570\u503C\u7684 XYZ \u6570\u7EC4${nullable ? "\uFF0C\u672A\u9650\u5236\u7684\u8F74\u53EF\u586B null" : ""}`);
    }
    return [...value];
  }
  function normalize(item, index2, resolve6) {
    const label5 = `items[${index2}]`;
    if (!types.includes(item?.type)) throw Error(`${label5}.type \u53EF\u9009 ${types.join("\u3001")}`);
    const { id: id2, type, axes: axes9 = xyz, ratio = 1, offset = [0, 0, 0] } = item;
    const copy = type.startsWith("copy_");
    const keys = copy ? ["source", "ratio", "offset"] : ["min", "max"];
    for (const key of Object.keys(item)) if (!["id", "type", "bone", "axes", ...keys].includes(key)) throw Error(`${label5}.${key} \u4E0D\u9002\u7528\u4E8E ${type}`);
    if (typeof id2 !== "string" || !id2) throw Error(`${label5}.id \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32`);
    if (typeof axes9 !== "string" || !/^[xyz]+$/.test(axes9) || new Set(axes9).size !== axes9.length) throw Error(`${label5}.axes \u9700\u4E3A xyz \u7684\u975E\u7A7A\u5B50\u96C6`);
    const bone = resolve6(item.bone, `${label5}.bone`);
    const rule = { id: id2, type, bone: bone.uuid, axes: axes9 };
    if (copy) {
      const source = resolve6(item.source, `${label5}.source`);
      if (bone === source) throw Error(`${label5} \u4E0D\u80FD\u590D\u5236\u81EA\u8EAB`);
      if (!Number.isFinite(ratio)) throw Error(`${label5}.ratio \u9700\u4E3A\u6709\u9650\u6570\u503C`);
      Object.assign(rule, { source: source.uuid, ratio, offset: vector(offset, `${label5}.offset`) });
    } else {
      for (const key of keys) if (item[key] !== void 0) rule[key] = vector(item[key], `${label5}.${key}`, true);
      let bounded = false;
      for (const axis2 of axes9) {
        const i = xyz.indexOf(axis2), min = rule.min?.[i], max = rule.max?.[i];
        if (min != null && max != null && min > max) throw Error(`${label5} \u7684 ${axis2} \u8F74 min \u5927\u4E8E max`);
        if (min != null || max != null) bounded = true;
      }
      if (!bounded) throw Error(`${label5} \u6240\u9009\u8F74\u81F3\u5C11\u8981\u6709\u4E00\u4E2A min \u6216 max \u9650\u5236`);
    }
    return rule;
  }
  function plan(project3, items = project3?.[constraintKey] ?? [], edited = /* @__PURE__ */ new Set()) {
    const scope = /* @__PURE__ */ new Map(), ordered = [];
    if (!Array.isArray(items)) throw Error("\u5DE5\u7A0B\u9AA8\u9ABC\u7EA6\u675F\u6570\u636E\u5E94\u4E3A\u6570\u7EC4");
    if (!items.length) return { scope, ordered, rules: [] };
    const groups = project3.groups ?? globalThis.Group?.all ?? [];
    const byId = new Map(groups.map((g) => [g.uuid, g]));
    if (byId.size !== groups.length) throw Error("\u5DE5\u7A0B\u542B\u91CD\u590D\u9AA8\u9ABC UUID");
    const ids2 = /* @__PURE__ */ new Set(), checked = /* @__PURE__ */ new Set(), nodes2 = /* @__PURE__ */ new Map();
    function checkHierarchy(bone) {
      const path2 = /* @__PURE__ */ new Set();
      for (let p = bone; p && p !== "root" && !checked.has(p); p = p.parent) {
        if (byId.get(p.uuid) !== p) throw Error(`\u9AA8\u9ABC\u300C${p.name}\u300D\u7684\u5C42\u7EA7\u4E0D\u5728\u5F53\u524D\u5DE5\u7A0B\u4E2D`);
        if (path2.has(p)) throw Error(`\u9AA8\u9ABC\u300C${p.name}\u300D\u7684\u7236\u5B50\u5C42\u7EA7\u5F62\u6210\u5FAA\u73AF`);
        path2.add(p);
      }
      for (const p of path2) checked.add(p);
    }
    const rules = items.map((item, index2) => {
      const editing = edited.has(item?.id);
      const rule = normalize(item, index2, (id2, field2) => {
        if (typeof id2 !== "string" || !id2) throw Error(`${field2} \u9700\u4E3A\u9AA8\u540D\u6216 UUID`);
        if (byId.has(id2)) return byId.get(id2);
        const matches = editing ? groups.filter((g) => g.name === id2) : [];
        if (!matches.length) throw Error(`${field2} \u627E\u4E0D\u5230\u9AA8\u9ABC\u300C${id2}\u300D\uFF0C\u53EF\u7528\u7EA6\u675F id ${item.id} \u4FEE\u6539\u6216\u5220\u9664`);
        if (matches.length > 1) throw Error(`${field2} \u9AA8\u9ABC\u300C${id2}\u300D\u91CD\u540D\uFF0C\u8BF7\u7528 UUID`);
        return matches[0];
      });
      if (ids2.has(rule.id)) throw Error(`\u7EA6\u675F id\u300C${rule.id}\u300D\u91CD\u590D`);
      ids2.add(rule.id);
      const bone = byId.get(rule.bone);
      if (editing && bone.locked) throw Error(`\u53D7\u63A7\u9AA8\u9ABC\u300C${bone.name}\u300D\u5DF2\u9501\u5B9A`);
      checkHierarchy(bone);
      if (rule.source) checkHierarchy(byId.get(rule.source));
      if (!nodes2.has(bone)) nodes2.set(bone, { rotation: {}, position: {} });
      const node = nodes2.get(bone);
      if (rule.type === "limit_position" && bone.parent && bone.parent !== "root" && !node.position.x) {
        const job = { bone, channel: "position", axes: xyz, copies: [], limits: [] };
        node.position = { x: job, y: job, z: job };
      }
      return rule;
    });
    for (const rule of rules) {
      const bone = byId.get(rule.bone);
      const channel = rule.type.endsWith("rotation") ? "rotation" : "position";
      for (const axis2 of rule.axes) {
        const i = xyz.indexOf(axis2);
        if (!rule.source && rule.min?.[i] == null && rule.max?.[i] == null) continue;
        const job = nodes2.get(bone)[channel][axis2] ??= { bone, channel, axes: axis2, copies: [], limits: [] };
        const bucket = rule.source ? job.copies : job.limits;
        if (bucket.some((other) => other.axis === axis2)) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7684 ${rule.type} \u7EA6\u675F\u8F74\u91CD\u590D`);
        bucket.push({ rule, source: byId.get(rule.source), axis: axis2, i });
      }
    }
    const visiting = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set();
    function positionPath(bone, axis2) {
      for (let p = bone; p && p !== "root"; p = p.parent) {
        const job = nodes2.get(p)?.position[axis2];
        if (!job) continue;
        visit(job);
        if (job.copies.some((copy) => copy.axis === axis2)) return;
      }
    }
    function visit(job) {
      if (!job || done.has(job)) return;
      const { bone, channel, axes: axes9, copies } = job;
      if (visiting.has(job)) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7684\u7236\u5B50\u5C42\u7EA7\u4E0E\u7EA6\u675F\u5F62\u6210\u5FAA\u73AF\uFF08${channel}.${axes9}\uFF09`);
      visiting.add(job);
      for (const { rule, source, axis: axis2 } of copies) {
        if (channel === "position") positionPath(bone.parent, axis2);
        if (rule.ratio === 0) continue;
        if (channel === "position") positionPath(source, axis2);
        else visit(nodes2.get(source)?.rotation[axis2]);
      }
      ordered.push(job);
      if (!scope.has(bone)) scope.set(bone, /* @__PURE__ */ new Set());
      scope.get(bone).add(channel);
      visiting.delete(job);
      done.add(job);
    }
    for (const channel of ["rotation", "position"]) {
      for (const node of nodes2.values()) for (const job of Object.values(node[channel])) visit(job);
    }
    return { scope, ordered, rules };
  }
  function constraintScope(project3 = globalThis.Project) {
    return plan(project3).scope;
  }
  function changeConstraints({ items = [], remove = [], ...extra } = {}) {
    const project3 = globalThis.Project;
    if (!project3) throw Error("\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u5DE5\u7A0B");
    if (Object.keys(extra).length || !Array.isArray(items) || !Array.isArray(remove)) throw Error("\u8BF7\u4F7F\u7528 items \u4E0E remove \u6570\u7EC4\u7F16\u8F91\u7EA6\u675F");
    const current = listConstraints(project3);
    if (!items.length && !remove.length) return info(current);
    if (project3.format?.animation_mode === false) throw Error("\u5F53\u524D\u5DE5\u7A0B\u683C\u5F0F\u4E0D\u652F\u6301\u52A8\u753B");
    const map = new Map(current.map((rule) => [rule.id, rule]));
    for (const id2 of remove) if (!map.delete(id2)) throw Error(`remove \u627E\u4E0D\u5230\u7EA6\u675F\u300C${id2}\u300D`);
    const edited = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item?.id !== void 0 && !map.has(item.id)) throw Error(`\u627E\u4E0D\u5230\u7EA6\u675F\u300C${item.id}\u300D\uFF0C\u65B0\u589E\u8BF7\u7701\u7565 id`);
      const id2 = item?.id ?? (typeof guid === "function" ? guid() : crypto.randomUUID());
      if (edited.has(id2)) throw Error(`\u91CD\u590D\u4FEE\u6539\u7EA6\u675F\u300C${id2}\u300D`);
      edited.add(id2);
      map.set(id2, { ...item, id: id2 });
    }
    const { rules } = plan(project3, [...map.values()], edited);
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit({ [constraintKey]: true });
    try {
      if (rules.length) project3[constraintKey] = rules;
      else delete project3[constraintKey];
      Undo.finishEdit("\u9AA8\u9ABC\u7EA6\u675F");
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
    if (globalThis.Modes?.animate) Animator.preview();
    return info(rules);
  }
  function modelPosition(mesh, root) {
    const pos = mesh.getWorldPosition(mesh.position.clone());
    return root ? root.worldToLocal(pos) : pos;
  }
  function solve({ bone, channel, copies, limits }, root) {
    const mesh = bone.mesh;
    const current = mesh[channel], rest2 = mesh["fix_" + channel];
    const unit5 = channel === "rotation" ? rad2 : 1;
    let position;
    for (const { rule, source, axis: axis2, i } of copies) {
      if (rule.ratio && !source.mesh) throw Error(`\u9A71\u52A8\u9AA8\u300C${source.name}\u300D\u5C1A\u672A\u5C31\u7EEA`);
      if (channel === "position") {
        position ??= modelPosition(mesh, root);
        const from = rule.ratio ? modelPosition(source.mesh, root)[axis2] : 0;
        position[axis2] = from * rule.ratio + rule.offset[i];
      } else {
        const delta = rule.ratio ? source.mesh.rotation[axis2] - source.mesh.fix_rotation[axis2] : 0;
        current[axis2] = rest2[axis2] + delta * rule.ratio + rule.offset[i] * rad2;
      }
    }
    if (position) {
      if (root) root.localToWorld(position);
      if (mesh.parent) {
        if (!mesh.parent.matrixWorld.determinant()) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7684\u7236\u53D8\u6362\u4E0D\u53EF\u9006\uFF0C\u8BF7\u68C0\u67E5\u7F29\u653E`);
        mesh.parent.worldToLocal(position);
      }
      mesh.position.copy(position);
    }
    for (const { rule, axis: axis2, i } of limits) {
      const low = rest2[axis2] + (rule.min?.[i] ?? -Infinity) * unit5;
      const high = rest2[axis2] + (rule.max?.[i] ?? Infinity) * unit5;
      current[axis2] = Math.min(high, Math.max(low, current[axis2]));
    }
    if (![...xyz].every((axis2) => Number.isFinite(mesh.position[axis2]) && Number.isFinite(mesh.rotation[axis2]))) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7EA6\u675F\u7ED3\u679C\u6EA2\u51FA`);
    mesh.updateWorldMatrix(true, false);
  }
  function applyConstraints(project3 = globalThis.Project) {
    const { scope, ordered } = plan(project3);
    const before = /* @__PURE__ */ new Map();
    try {
      for (const node of ordered) {
        const mesh = node.bone.mesh;
        if (!mesh) throw Error(`\u9AA8\u9ABC\u300C${node.bone.name}\u300D\u5C1A\u672A\u5C31\u7EEA`);
        if (!before.has(mesh)) before.set(mesh, [mesh.position.clone(), mesh.rotation.clone()]);
        solve(node, project3.model_3d);
      }
    } catch (error) {
      for (const [mesh, [position, rotation2]] of before) {
        mesh.position.copy(position);
        mesh.rotation.copy(rotation2);
      }
      for (const mesh of before.keys()) mesh.updateWorldMatrix(true, false);
      throw error;
    }
    return scope;
  }
  function installConstraints() {
    if (typeof Property === "undefined" || typeof ModelProject === "undefined" || !globalThis.Blockbench?.on) return () => {
    };
    const property = new Property(ModelProject, "object", constraintKey, { exposed: false, default: () => void 0 });
    const create = Blockbench.on("create_undo_save", ({ save: save2, aspects }) => {
      if (aspects?.[constraintKey]) save2[constraintKey] = listConstraints();
    });
    const load2 = Blockbench.on("load_undo_save", ({ save: save2 }) => {
      if (!Object.hasOwn(save2, constraintKey) || !globalThis.Project) return;
      if (save2[constraintKey]?.length) Project[constraintKey] = structuredClone(save2[constraintKey]);
      else delete Project[constraintKey];
    });
    return () => {
      for (const handle of [load2, create, property]) handle?.delete();
    };
  }

  // desktop/rig-animation.js
  function preservePose(...clips) {
    const time = Timeline.time;
    const snapshots2 = [...new Set(clips.filter(Boolean))].map((item) => [item, { ...item.animators }]);
    const restore = [];
    for (const node of [...Group.all, ...Project.elements]) {
      const mesh = node.mesh;
      if (!mesh) continue;
      for (const key of ["position", "rotation", "scale", "pre_rotation"]) {
        const original = mesh[key];
        const value = original?.clone();
        const own = Object.hasOwn(mesh, key);
        restore.push(() => {
          if (value) original.copy(value);
          if (!own) delete mesh[key];
          else if (mesh[key] !== original) mesh[key] = original;
        });
      }
    }
    return () => {
      Timeline.time = time;
      for (const [item, tracks] of snapshots2) {
        for (const key of Object.keys(item.animators)) if (!Object.hasOwn(tracks, key)) delete item.animators[key];
        Object.assign(item.animators, tracks);
      }
      for (const reset of restore) reset();
      Canvas.scene.updateMatrixWorld(true);
    };
  }
  function evaluatePose(clip, time, ikTracks = []) {
    Timeline.time = time;
    const selected = Animation.selected;
    try {
      if (Project.elements.some((node) => node.ik_target)) Animation.selected = clip;
      Animator.showDefaultPose(true);
      if (clip) Animator.stackAnimations([clip], false, {}, { effects: false });
      for (const track of ikTracks) {
        const { rotation: rotation2 } = track.group.mesh;
        if (track.lastIK) for (const axis2 of axes) {
          const turn = 2 * Math.PI;
          const delta = track.lastIK[axis2] - rotation2[axis2];
          if (Math.abs(delta) > Math.PI) rotation2[axis2] += turn * Math.round(delta / turn);
        }
        track.lastIK = rotation2.clone();
      }
      applyConstraints();
    } finally {
      if (Animation.selected !== selected) Animation.selected = selected;
    }
  }
  function drivenTracks(clip) {
    const scope = constraintScope();
    const ikBones = /* @__PURE__ */ new Set();
    for (const node of Project.elements) {
      if (node.type !== "null_object" || !node.ik_target || !clip.animators[node.uuid]?.position?.length) continue;
      const chain = node.constructor.animator.getIKChain(node);
      if (!chain || chain.bones.length < 2) throw Error(`IK\u300C${node.name}\u300D\u7F3A\u5C11\u6709\u6548\u9AA8\u94FE\uFF0C\u8BF7\u68C0\u67E5\u8D77\u70B9\u548C\u672B\u7AEF`);
      const bones = chain.bones.slice(0, -1);
      if (node.lock_ik_target_rotation && chain.target instanceof Group) bones.push(chain.target);
      for (const group of bones) {
        if (!(group instanceof Group)) throw Error(`IK\u300C${node.name}\u300D\u5BFC\u51FA\u9700\u8981\u666E\u901A\u7EC4\u9AA8\u9ABC`);
        if (!scope.has(group)) scope.set(group, /* @__PURE__ */ new Set());
        scope.get(group).add("rotation");
        ikBones.add(group);
      }
    }
    const tracks = [];
    for (const [group, channels4] of scope) {
      if (Group.all.filter((g) => g.name === group.name).length !== 1) throw Error(`\u5BFC\u51FA\u9700\u8981\u552F\u4E00\u9AA8\u540D\uFF1A${group.name}`);
      for (const channel of channels4) tracks.push({ group, channel, ik: channel === "rotation" && ikBones.has(group), keys: {} });
    }
    return tracks;
  }
  function sampleTimes(clip) {
    const rate = Math.max(1, Math.min(144, Number(globalThis.settings?.animation_sample_rate?.value) || clip.snapping || 30));
    if (!Number.isFinite(clip.length) || clip.length < 0 || clip.length > 1e4) throw Error(`\u52A8\u753B\u300C${clip.name}\u300D\u65F6\u957F\u8D85\u51FA\u8303\u56F4`);
    const times = /* @__PURE__ */ new Set([0, clip.length]);
    for (let i = 1; i < clip.length * rate; i++) times.add(i / rate);
    for (const track of Object.values(clip.animators)) {
      for (const { time } of track.keyframes) if (time > 0 && time < clip.length) times.add(time);
    }
    return [...times].sort((a, b) => a - b);
  }
  var axes = ["x", "y", "z"];
  function sampleTrack(track, time) {
    const { group, channel } = track;
    const mesh = group.mesh;
    const rest2 = mesh["fix_" + channel];
    const rotation2 = channel === "rotation";
    const value = axes.map((axis2, i) => {
      let v = mesh[channel][axis2] - rest2[axis2];
      if (rotation2) v *= 180 / Math.PI;
      if (i === 0 || rotation2 && i === 1) v = -v;
      if (!Number.isFinite(v)) throw Error(`\u9AA8\u9ABC\u300C${group.name}\u300D${time}s \u7684 ${channel} \u65E0\u6548`);
      return +v.toFixed(6);
    });
    const stamp2 = String(+time.toFixed(6));
    track.keys[stamp2.includes(".") ? stamp2 : stamp2 + ".0"] = value;
  }
  function compileRigAnimation(clip, compile) {
    const tracks = drivenTracks(clip);
    if (!tracks.length && !Project.elements.some((node) => node.ik_target)) return compile(clip);
    const source = Object.create(clip, { sampleIK: { value: () => ({}) } });
    if (!tracks.length) return compile(source);
    const restore = preservePose(clip);
    try {
      const output = compile(source);
      const ikTracks = tracks.filter((track) => track.ik);
      for (const time of sampleTimes(clip)) {
        evaluatePose(clip, time, ikTracks);
        for (const track of tracks) sampleTrack(track, time);
      }
      for (const { group, channel, keys, ik } of tracks) {
        const values = Object.values(keys);
        const first = values[0];
        const constant = values.every((v) => v.every((n, i) => n === first[i]));
        if (!ik && constant && first.every((n) => !n) && !output.bones?.[group.name]?.[channel]) continue;
        const bones = output.bones ??= {};
        if (!Object.hasOwn(bones, group.name)) Object.defineProperty(bones, group.name, { value: {}, enumerable: true, writable: true, configurable: true });
        const bone = bones[group.name];
        if (channel === "rotation") delete bone.relative_to;
        bone[channel] = constant ? first : keys;
      }
      return output;
    } finally {
      restore();
    }
  }
  function installRigAnimation() {
    let lastError;
    const preview = Blockbench.on("display_animation_frame", () => {
      try {
        if (applyConstraints().size) Canvas.scene.updateMatrixWorld(true);
        lastError = void 0;
      } catch (error) {
        if (lastError !== error.message) Blockbench.showQuickMessage(error.message);
        lastError = error.message;
      }
    });
    const codec = Codecs.bedrock?.format?.animation_codec;
    const original = codec?.compileAnimation;
    let active = true;
    function compile(clip, ...args) {
      const next = (item) => original.call(this, item, ...args);
      if (!active || !["bedrock", "geckolib_model"].includes(globalThis.Format?.id)) return next(clip);
      return compileRigAnimation(clip, next);
    }
    if (original) codec.compileAnimation = compile;
    return () => {
      active = false;
      preview?.delete();
      if (codec?.compileAnimation === compile) codec.compileAnimation = original;
    };
  }

  // desktop/view-animation.js
  function resolveViewAnimation(animations, selected, view) {
    if (!selected?.name) return selected;
    const base = selected.name.replace(/\.(fp|tp)$/, "");
    for (const name of [`${base}.${view}`, base]) {
      if (selected.name === name) return selected;
      const matches = animations.filter((item) => item.name === name);
      if (matches.length > 1) throw Error(`\u89C6\u89D2\u52A8\u753B\u201C${name}\u201D\u91CD\u540D\uFF0C\u8BF7\u5148\u91CD\u547D\u540D\u3002`);
      if (matches.length) return matches[0];
    }
    return null;
  }
  function withViewPose(view, read2) {
    const selected = globalThis.Modes?.animate && Animation.selected;
    if (!selected) return read2(void 0);
    const clip = resolveViewAnimation(Project.animations, selected, view);
    if (clip === selected && !Project.animations.some((a) => a !== clip && a.playing)) return read2(clip);
    const restore = preservePose(clip, selected);
    try {
      evaluatePose(clip, clip ? Math.min(Timeline.time, clip.length) : 0);
      return read2(clip);
    } finally {
      restore();
    }
  }

  // desktop/first-person.js
  var mappingKey = "blockbench_new_first_person";
  var units = 16;
  var sides = ["right", "left"];
  function previewHand(primary, hand, mainArm = "right") {
    if (!sides.includes(mainArm)) throw Error("mainArm \u9700\u4E3A right \u6216 left");
    if (hand === void 0) hand = primary === mainArm ? "main" : "off";
    if (hand !== "main" && hand !== "off") throw Error("\u5355\u4E2A\u59FF\u6001\u7684 hand \u9700\u4E3A main \u6216 off");
    const holdingSide = hand === "main" ? mainArm : mainArm === "right" ? "left" : "right";
    const mirrored = holdingSide !== primary;
    const label5 = `${hand === "main" ? "\u4E3B\u624B" : "\u526F\u624B"}\uFF08${holdingSide === "right" ? "\u53F3" : "\u5DE6"}\uFF09${mirrored ? "\u955C\u50CF" : ""}`;
    return { hand, mainArm, holdingSide, mirrored, label: label5 };
  }
  function vector2(v, label5) {
    if (!Array.isArray(v) || v.length !== 3 || !v.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e6)) throw Error(`${label5} \u9700\u4E3A\u4E09\u4E2A\u6709\u9650\u6570 [x,y,z]\uFF0C\u5404\u8F74\u7EDD\u5BF9\u503C\u4E0D\u8D85\u8FC7 1000000`);
    return [...v];
  }
  function fields2(input, keys) {
    if (!input || typeof input !== "object" || Array.isArray(input)) throw Error("\u624B\u81C2\u6620\u5C04\u53C2\u6570\u9700\u4E3A\u5BF9\u8C61");
    for (const key of Object.keys(input)) if (!keys.includes(key)) throw Error(`\u624B\u81C2\u6620\u5C04\u672A\u77E5\u5B57\u6BB5 ${key}`);
  }
  function pose(position, degrees2) {
    const angles3 = degrees2.map((n) => n * Math.PI / 180);
    return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...angles3, "ZYX")).setPosition(...position);
  }
  function armBinding(side, input, project3) {
    const arm = typeof input === "string" ? { bone: input } : input;
    fields2(arm, ["bone", "grip", "rotation"]);
    const matches = project3.groups.filter((g) => g.name === arm.bone || g.uuid === arm.bone);
    if (!arm.bone || matches.length !== 1) throw Error(`${side} \u9AA8\u9ABC\u7F3A\u5931\u6216\u91CD\u540D\uFF0C\u8BF7\u6309\u552F\u4E00\u9AA8\u540D\u6216 UUID \u91CD\u65B0\u7ED1\u5B9A`);
    const group = matches[0];
    if (!/^[-a-zA-Z0-9_.]{1,128}$/.test(group.name) || project3.groups.some((g) => g !== group && g.name === group.name)) throw Error(`${side} \u9700\u8981\u552F\u4E00 GeckoLib \u9AA8\u540D\uFF08\u5B57\u6BCD\u3001\u6570\u5B57\u3001-_.\uFF09`);
    for (let g = group; g && g !== "root"; g = g.parent) if (g.export === false) throw Error(`${side} \u9AA8\u9ABC\u6216\u7236\u7EC4\u672A\u542F\u7528\u5BFC\u51FA`);
    const binding = { bone: group.uuid };
    let grip;
    if (arm.grip !== void 0) {
      binding.grip = vector2(arm.grip, `${side}.grip`);
      binding.rotation = vector2(arm.rotation ?? [0, 0, 0], `${side}.rotation`);
      grip = pose(binding.grip, binding.rotation);
    } else {
      if (arm.rotation !== void 0) throw Error(`${side}.rotation \u9700\u914D\u5408 grip \u4F7F\u7528`);
      const cubes = project3.elements.filter((e) => e.parent === group && e.type === "cube");
      const [cube3] = cubes;
      const [w, h, d] = cube3 ? cube3.to.map((v, i) => v - cube3.from[i]) : [];
      if (cubes.length !== 1 || ![3, 4].some((n) => Math.abs(n - w) < 1e-6) || Math.abs(h - 12) > 1e-6 || Math.abs(d - 4) > 1e-6 || cube3.inflate || cube3.export === false) {
        throw Error(`${side} \u9700\u4E00\u4E2A\u53EF\u5BFC\u51FA\u7684 4\uFF08\u6216 3\uFF09\xD712\xD74 \u7070\u6A21\u76D2\uFF0C\u5176\u4ED6\u6446\u6CD5\u8BF7\u6307\u5B9A {bone,grip,rotation}`);
      }
      const offset = cube3.origin.map((v, i) => v - group.origin[i]);
      const palm = cube3.from.map((v, i) => (v + cube3.to[i]) / 2 - cube3.origin[i]);
      palm[1] -= 4;
      grip = pose(offset, cube3.rotation).multiply(new THREE.Matrix4().makeTranslation(...palm));
    }
    return { side, group, binding, grip };
  }
  function bindPoint({ group, grip }) {
    const point4 = new THREE.Vector3().setFromMatrixPosition(grip);
    for (let g = group; g && g !== "root"; g = g.parent) {
      const parent = g.parent?.origin ?? [0, 0, 0];
      const offset = g.origin.map((v, i) => v - parent[i]);
      point4.applyMatrix4(pose(offset, g.rotation ?? [0, 0, 0]));
    }
    return point4;
  }
  function correction(adjust) {
    fields2(adjust, ["offset", "rotation", "scale"]);
    if (!Object.keys(adjust).length) return;
    const offset = vector2(adjust.offset ?? [0, 0, 0], "adjust.offset");
    const rotation2 = vector2(adjust.rotation ?? [0, 0, 0], "adjust.rotation");
    const scale2 = adjust.scale ?? 1;
    if (!Number.isFinite(scale2) || scale2 < 0.01 || scale2 > 100) throw Error("adjust.scale \u9700\u4E3A 0.01\u2013100 \u7684\u7B49\u6BD4\u7F29\u653E");
    return { offset, rotation: rotation2, scale: scale2 };
  }
  function correctionMatrix({ offset, rotation: rotation2, scale: scale2 }) {
    return pose(offset, rotation2).scale(new THREE.Vector3().setScalar(scale2));
  }
  function adjusted(input, third, adjust) {
    if (!input) throw Error("\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04");
    const key = third ? "thirdAdjust" : "firstAdjust";
    fields2(adjust, ["offset", "rotation", "scale"]);
    const result = { ...input };
    if (Object.keys(adjust).length) result[key] = { ...input[key], ...adjust };
    else delete result[key];
    return result;
  }
  function resolveMapping(project3 = Project, input = project3[mappingKey]) {
    if (project3.format.id !== "geckolib_model") throw Error("\u624B\u81C2\u6620\u5C04\u9700\u8981 geckolib_model \u5DE5\u7A0B");
    if (!input) throw Error('\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04\uFF0C\u7528 bb_catalog(name="first_person") \u6216 bb_catalog(name="third_person") \u67E5\u770B\u53C2\u6570');
    fields2(input, [...sides, "eye", "rotation", "fov", "aspect", "slim", "sleeves", "primary", "firstAdjust", "thirdAdjust"]);
    const { eye = [0, 8, 16], rotation: rotation2 = [0, 0, 0], fov = 70, aspect = 16 / 9, slim = false, sleeves = true } = input;
    if (!Number.isFinite(fov) || fov < 1 || fov > 175) throw Error("\u5782\u76F4 fov \u9700\u4E3A 1\u2013175 \u5EA6");
    if (!Number.isFinite(aspect) || aspect < 0.25 || aspect > 4) throw Error("aspect \u9700\u4E3A 0.25\u20134 \u7684\u5BBD\u9AD8\u6BD4");
    if (typeof slim !== "boolean" || typeof sleeves !== "boolean") throw Error("slim \u548C sleeves \u9700\u4E3A\u5E03\u5C14\u503C");
    const arms = sides.filter((side) => input[side] !== void 0).map((side) => armBinding(side, input[side], project3));
    if (!arms.length || new Set(arms.map((a) => a.group)).size !== arms.length) throw Error("\u8BF7\u7ED1\u5B9A right \u6216 left\uFF0C\u5DE6\u53F3\u81C2\u4E0D\u80FD\u5171\u7528\u540C\u4E00\u9AA8\u9ABC");
    const primary = input.primary ?? arms[0].side;
    if (!arms.some((a) => a.side === primary)) throw Error("primary \u9700\u4E3A\u5DF2\u7ED1\u5B9A\u7684\u7269\u7406\u4FA7 right \u6216 left");
    const config = { eye: vector2(eye, "eye"), rotation: vector2(rotation2, "rotation"), fov, aspect, slim, sleeves, primary };
    for (const arm of arms) config[arm.side] = arm.binding;
    const view = pose(config.eye, config.rotation).invert();
    for (const key of ["firstAdjust", "thirdAdjust"]) if (input[key] !== void 0) {
      const values = correction(input[key]);
      if (values) config[key] = values;
    }
    const bindSpan = arms.length === 2 ? bindPoint(arms[0]).distanceTo(bindPoint(arms[1])) : void 0;
    return { config, arms, view, project: project3, bindSpan };
  }
  function armCenterX(arm, slim) {
    return (arm.side === "right" ? -1 : 1) * (slim ? 0.5 : 1);
  }
  function armMatrix(arm, slim) {
    const centerX = armCenterX(arm, slim);
    return arm.grip.clone().scale(new THREE.Vector3(-1, -1, 1)).multiply(new THREE.Matrix4().makeTranslation(-centerX, -8, 0));
  }
  function blocks(matrix) {
    return matrix.toArray().map((n, i) => {
      const value = Math.fround(i >= 12 && i < 15 ? n / units : n);
      if (!Number.isFinite(value)) throw Error("\u6620\u5C04\u77E9\u9635\u542B\u65E0\u6548\u6570\u503C\uFF0C\u8BF7\u68C0\u67E5\u5DE5\u7A0B\u5750\u6807");
      return value;
    });
  }
  function mappingInfo(mapping, third = false, options5 = {}) {
    fields2(options5, ["hand", "mainArm"]);
    const { config, arms, project: project3 } = mapping;
    const info2 = { ...config };
    const holding = previewHand(config.primary, options5.hand, options5.mainArm);
    if (options5.hand !== void 0 || options5.mainArm !== void 0) info2.preview = holding;
    for (const { side, group, binding, grip } of arms) {
      info2[side] = { ...binding, bone: group.name, pivotToGrip: grip.toArray().map((v) => +v.toFixed(6)) };
    }
    if (third) {
      let driver2;
      try {
        driver2 = resolveDriver(mapping);
      } catch (error) {
        return { ...info2, thirdPerson: { unavailable: error.message } };
      }
      const pose2 = mappedPose(mapping, driver2, holding);
      if (project3.model_3d && arms.every((a) => a.group.mesh)) {
        info2.thirdPerson = withViewPose("tp", () => pose2.reference(pose2.sync()));
      } else info2.thirdPerson = { unavailable: "\u5F53\u524D\u9AA8\u67B6\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5728\u6A21\u578B\u52A0\u8F7D\u540E\u91CD\u67E5" };
    }
    return info2;
  }
  function autoPreview(result, options5 = {}) {
    result.firstPersonPreview = { ...options5 };
    try {
      resolveDriver(resolveMapping());
      result.firstPersonPreview.thirdPerson = true;
    } catch (error) {
      delete result.firstPersonPreview.thirdPerson;
      result.text += `
\u4EC5\u56DE\u4F20\u7B2C\u4E00\u4EBA\u79F0\u3002\u7B2C\u4E09\u4EBA\u79F0\u4E0D\u53EF\u7528\uFF1A${error.message}`;
    }
    return result;
  }
  function changeMapping(op, input, third = false, raw = false) {
    if (op === "driver" && third) {
      fields2(input, ["driver"]);
      return setDriver(resolveMapping(), input.driver);
    }
    if (op !== "bind" && op !== "clear" && op !== "calibrate") throw Error("op \u53EF\u9009 bind\u3001clear\u3001show\u3001code\u3001preview\u3001calibrate");
    const label5 = third ? "\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0";
    if (op === "calibrate") {
      fields2(input, ["adjust"]);
      if (!Project[mappingKey]) throw Error("\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04");
      if (input.adjust === void 0) throw Error("calibrate \u9700\u4F20 adjust\uFF0C\u91CD\u7F6E\u4EC5\u4F20 adjust:{}");
      input = adjusted(Project[mappingKey], third, input.adjust);
    }
    if (op === "clear") fields2(input, []);
    const mapping = op === "clear" ? null : resolveMapping(Project, input);
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit({ [mappingKey]: true });
    try {
      if (mapping) Project[mappingKey] = mapping.config;
      else delete Project[mappingKey];
      Undo.finishEdit(op === "calibrate" ? `\u6821\u51C6${label5}\u6301\u7269` : mapping ? "\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04" : "\u89E3\u9664\u624B\u81C2\u6620\u5C04");
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
    if (!mapping) return { text: "\u5DF2\u89E3\u9664\u624B\u81C2\u6620\u5C04" };
    const data = mappingInfo(mapping);
    const details = raw ? JSON.stringify(data) : fields(data);
    const text2 = op === "calibrate" ? `\u5DF2${input[third ? "thirdAdjust" : "firstAdjust"] ? "\u6821\u51C6" : "\u91CD\u7F6E"}${label5}\uFF0C\u53E6\u4E00\u89C6\u89D2\u4E0E\u5173\u952E\u5E27\u4E0D\u53D8\u3002\u8BF7\u91CD\u65B0\u751F\u6210\u63A5\u5165\u4EE3\u7801\u3002
${details}` : `\u5DF2\u7ED1\u5B9A\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0 \xB7 ${details}
first_person \u6216 third_person \u7684 op:"code" \u8FD4\u56DE\u540C\u4E00\u4EFD\u63A5\u5165\u4EE3\u7801\u3002\u7B2C\u4E09\u4EBA\u79F0\u53E6\u9700\u6CE8\u518C\u73A9\u5BB6\u5C42\uFF0C\u67E5 bb_catalog(name="third_person")\u3002`;
    return autoPreview({ text: text2, data });
  }
  function mappedPose({ project: project3, config, arms: bindings, view, bindSpan }, driver2, holding) {
    const base = new THREE.Matrix4();
    const toBlocks = new THREE.Matrix4().makeScale(1 / units, 1 / units, 1 / units);
    const adjust = driver2 ? config.thirdAdjust : config.firstAdjust;
    const correction2 = !driver2 && adjust && correctionMatrix(adjust);
    const mirror = holding.mirrored && new THREE.Matrix4().makeScale(-1, 1, 1);
    const arms = bindings.map((arm) => ({ ...arm, local: armMatrix(arm, config.slim), matrix: new THREE.Matrix4(), visible: true }));
    const primary = arms.find((arm) => arm.side === config.primary);
    if (driver2 && arms[0] !== primary) arms.reverse();
    if (!driver2 && adjust && adjust.scale !== 1) for (const arm of arms) {
      const x = armCenterX(arm, config.slim);
      arm.local.multiply(new THREE.Matrix4().makeTranslation(x, 8, 0)).scale(new THREE.Vector3().setScalar(1 / adjust.scale)).multiply(new THREE.Matrix4().makeTranslation(-x, -8, 0));
    }
    if (mirror) for (const arm of arms) arm.side = arm.side === "right" ? "left" : "right";
    const anchor = new THREE.Vector3();
    const local = new THREE.Matrix4();
    let lift;
    function sync() {
      const root = project3.model_3d;
      root.updateWorldMatrix(true, true);
      if (driver2) {
        lift = drivePose(driver2, primary, armCenterX(primary, config.slim), standingShoulder(primary.side), adjust, base);
        const support = arms[1];
        if (!support) return;
        if (mirror) {
          const grip = driver2.grip.mesh.matrixWorld;
          base.multiply(grip).multiply(mirror).multiply(local.copy(grip).invert());
        }
        const x = armCenterX(support, config.slim);
        const target = support.matrix.multiplyMatrices(base, support.group.mesh.matrixWorld).multiply(support.local);
        if (mirror) target.multiply(mirror);
        alignGrips(base, primary, support, x, bindSpan, adjust?.scale ?? 1);
        const gap2 = solveSupport(target, support.side, x);
        support.visible = !!gap2;
        return gap2?.length();
      }
      base.copy(root.matrixWorld).invert().premultiply(view);
      if (correction2) {
        if (!primary.group.mesh) throw Error("\u4E3B\u63E1\u70B9\u9AA8\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u7ED1\u5B9A");
        anchor.setFromMatrixPosition(primary.grip).applyMatrix4(primary.group.mesh.matrixWorld).applyMatrix4(base);
        local.makeTranslation(anchor.x, anchor.y, anchor.z).multiply(correction2);
        base.premultiply(local.multiply(new THREE.Matrix4().makeTranslation(-anchor.x, -anchor.y, -anchor.z)));
      }
      if (mirror) base.premultiply(mirror);
      base.premultiply(toBlocks);
      for (const arm of arms) {
        if (!arm.group.mesh || !project3.groups.includes(arm.group)) throw Error(`${arm.side} \u624B\u81C2\u9AA8\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u7ED1\u5B9A`);
        arm.matrix.multiplyMatrices(base, arm.group.mesh.matrixWorld).multiply(arm.local);
        if (mirror) arm.matrix.multiply(mirror);
      }
    }
    function raiseDeg(arm = primary) {
      if (!arm.visible) return null;
      const cosine = THREE.MathUtils.clamp(-arm.matrix.elements[5], -1, 1);
      return +THREE.MathUtils.radToDeg(Math.acos(cosine)).toFixed(2);
    }
    function reference(supportGapModelUnits) {
      const inverse2 = project3.model_3d.matrixWorld.clone().invert();
      return {
        space: "\u7AD9\u59FF\u73A9\u5BB6\u811A\u5E95\u539F\u70B9 \xB7 \u5217\u4E3B\u5E8F\uFF0C\u5E73\u79FB\u4E3A\u683C \xB7 \u4EC5\u4F9B\u6BD4\u5BF9\uFF0C\u52FF\u5199\u6B7B\u4E3A\u52A8\u753B",
        ...holding,
        ...driver2 && { driver: driver2.profile, lift, gripWorld: blocks(base.clone().multiply(driver2.grip.mesh.matrixWorld)) },
        itemRoot: blocks(base.clone().multiply(project3.model_3d.matrixWorld)),
        arms: arms.map((a) => ({
          side: a.side,
          bone: a.group.name,
          raiseDeg: raiseDeg(a),
          sampledArm: blocks(inverse2.clone().multiply(a.group.mesh.matrixWorld).multiply(a.local)),
          matrix: a.visible ? blocks(a.matrix) : null
        })),
        bindSpanModelUnits: bindSpan,
        supportGapModelUnits
      };
    }
    return { arms, base, sync, reference, raiseDeg };
  }
  function createMappedScene(project3, third, adjust, hand, mainArm) {
    const input = project3[mappingKey];
    const mapping = resolveMapping(project3, adjust === void 0 ? input : adjusted(input, third, adjust));
    const { slim, sleeves, fov, aspect } = mapping.config;
    const holding = previewHand(mapping.config.primary, hand, mainArm);
    const pose2 = mappedPose(mapping, third && resolveDriver(mapping), holding);
    const { arms } = pose2;
    const scene2 = new THREE.Scene();
    const camera2 = third ? new THREE.OrthographicCamera() : new THREE.PerspectiveCamera(fov, aspect, 0.05, 1024);
    const items = /* @__PURE__ */ new Map();
    const owned = [];
    if (third) addMannequin(scene2, owned, arms, slim);
    for (const arm of arms) {
      const x = armCenterX(arm, slim);
      arm.model = new THREE.Group();
      arm.model.matrixAutoUpdate = false;
      scene2.add(arm.model);
      for (const sleeve of sleeves ? [false, true] : [false]) {
        const extra = sleeve ? 0.5 : 0;
        const geometry = new THREE.BoxGeometry((slim ? 3 : 4) + extra, 12 + extra, 4 + extra);
        const material = new THREE.MeshLambertMaterial({ color: sleeve ? 4216436 : 7505570, transparent: sleeve, opacity: sleeve ? 0.34 : 1 });
        const part = new THREE.Mesh(geometry, material);
        part.position.set(x, 4, 0);
        arm.model.add(part);
        owned.push(geometry, material);
      }
    }
    const light = new THREE.DirectionalLight(16775402, 0.95);
    light.position.set(-4, 7, 3);
    scene2.add(light, new THREE.HemisphereLight(15791871, 10201277, 1.1));
    function sync() {
      const gap2 = pose2.sync();
      for (const arm of arms) {
        arm.model.matrix.copy(arm.matrix);
        arm.model.visible = arm.visible;
        arm.model.matrixWorldNeedsUpdate = true;
      }
      const live = /* @__PURE__ */ new Set();
      for (const node of project3.elements) {
        const mesh = node.mesh;
        if (!mesh?.isMesh || node.export === false || !mesh.visible || arms.some((a) => a.group === node.parent && node.type === "cube")) continue;
        let parent = node.parent;
        while (parent && parent !== "root" && parent.export !== false && parent.visibility !== false) parent = parent.parent;
        if (parent && parent !== "root") continue;
        live.add(node);
        let copy = items.get(node);
        if (!copy) {
          copy = new THREE.Mesh(mesh.geometry, mesh.material);
          copy.matrixAutoUpdate = false;
          items.set(node, copy);
          scene2.add(copy);
        }
        copy.geometry = mesh.geometry;
        copy.material = mesh.material;
        copy.matrix.multiplyMatrices(pose2.base, mesh.matrixWorld);
        copy.matrixWorldNeedsUpdate = true;
      }
      for (const [node, mesh] of items) if (!live.has(node)) {
        scene2.remove(mesh);
        items.delete(node);
      }
      return gap2;
    }
    return {
      scene: scene2,
      camera: camera2,
      holding,
      sync,
      reference: pose2.reference,
      ...third && { raiseDeg: pose2.raiseDeg },
      dispose() {
        for (const resource of owned) resource.dispose();
      }
    };
  }

  // desktop/third-person-code.js
  function thirdPersonCode({ primary, right, left, firstAdjust, thirdAdjust }, first, third, span) {
    const side = primary.toUpperCase();
    const both = right && left;
    const selected = [right && "right", left && "left"].filter(Boolean);
    const parts = selected.flatMap((s) => [`parts.${s}Arm`, `parts.${s}Sleeve`]).join(", ");
    return `    /** \u5728\u5BA2\u6237\u7AEF\u6A21\u7EC4\u6784\u9020\u9636\u6BB5\u8C03\u7528\u4E00\u6B21\uFF0C\u4F8B\u5982 {@code MappedItemRenderer.installThirdPerson(modBus)}\u3002 */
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

    /** \u5F53\u524D\u63A5\u7BA1\u7684\u73A9\u5BB6\u5C42\uFF0C\u4EC5\u6301\u6709\u5230\u672C\u6B21\u73A9\u5BB6\u6E32\u67D3\u7ED3\u675F\u3002 */
    private HandLayer active;

    /** \u73A9\u5BB6\u9ED8\u8BA4\u6301\u7269\u5C42\u4E0D\u91CD\u590D\u753B\u5DF2\u7ECF\u4EA4\u7ED9\u9644\u52A0\u5C42\u7684\u90A3\u4E00\u4E2A\u6808\u3002 */
    @Override
    public void renderByItem(ItemStack held, ItemDisplayContext context, PoseStack stack,
                             MultiBufferSource buffers, int light, int overlay) {
        if (active != null && active.held == held && context == ItemDisplayContext.THIRD_PERSON_${side}_HAND) return;
${first ? `        try {
            super.renderByItem(held, context, stack, buffers, light, overlay);
        } finally {
            firstModel = null;
            firstRoot = null;
        }` : "        super.renderByItem(held, context, stack, buffers, light, overlay);"}
    }

    /** \u6309\u7269\u7406\u4FA7\u5339\u914D\u6B63\u5728\u7ED8\u5236\u7684\u73A9\u5BB6\uFF0C\u4E0D\u4ECE\u672C\u5730\u73A9\u5BB6\u731C\u6301\u6709\u8005\u3002 */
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

        /** \u539F\u7248\u80F8\u7532\u6709\u72EC\u7ACB\u624B\u81C2\uFF0C\u65E0\u6CD5\u53EA\u9690\u85CF\u76AE\u80A4\u6765\u66FF\u6362\uFF1B\u51B2\u7A81\u65F6\u6574\u5957\u4EA4\u56DE\u539F\u7248\u3002 */
        private void begin(AbstractClientPlayer player) {
            if (owner != null || player.isSpectator() || player.isInvisible() || !player.getItemBySlot(EquipmentSlot.CHEST).isEmpty()) return;
            boolean main = player.getMainArm() == HumanoidArm.${side};
            ItemStack item = main ? player.getMainHandItem() : player.getOffhandItem();
${both ? `            if (!(main ? player.getOffhandItem() : player.getMainHandItem()).isEmpty()) return;
` : ""}            if (item.isEmpty() || !(GeoRenderProvider.of(item).getGeoItemRenderer() instanceof MappedItemRenderer<?> mapping)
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

        /** \u9644\u52A0\u5C42\u6B63\u5E38\u7ED8\u5236\u6216\u5916\u5C42\u53D6\u6D88\u540E\u6062\u590D\u539F\u6765\u6BCF\u4E2A\u90E8\u4EF6\u7684\u5F00\u5173\u3002 */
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

    /** \u4EC5\u9644\u52A0\u5C42\u8C03\u7528\uFF0C\u7ED5\u5F00\u5E38\u89C4\u6301\u7269\u8DEF\u5F84\u7684\u53BB\u91CD\u3002 */
    private void renderPlayerItem(PoseStack stack, MultiBufferSource buffers, int light) {
        try {
            super.renderByItem(active.held, ItemDisplayContext.THIRD_PERSON_${side}_HAND, stack, buffers, light, OverlayTexture.NO_OVERLAY);
        } finally {
            thirdModel = null;
            thirdRoot = null;
        }
    }

    /** \u4EC5\u5728\u672C\u6B21\u73A9\u5BB6\u5C42\u7ED8\u5236\u671F\u95F4\u6301\u6709\uFF1B\u63A7\u5236\u5668\u5DF2\u6C42\u503C\u540E\u624D\u8BFB\u53D6\u9AA8\u59FF\u3002 */
    private BakedGeoModel thirdModel;
    private Matrix4f thirdRoot;
    private Matrix4f primaryArm;
${both ? "    private Matrix4f supportArm;\n" : ""}
${first || third ? `    /** \u7269\u54C1\u4EE5\u672C\u5E27\u4E3B\u63E1\u70B9\u4E3A\u4E2D\u5FC3\uFF0C\u65BD\u52A0\u5404\u89C6\u89D2\u81EA\u5DF1\u7684\u521D\u59CB\u6821\u51C6\u3002 */
    private Matrix4f adjustRoot(Matrix4f root, BakedGeoModel model, boolean slim, Matrix4f correction) {
        Matrix4f arm = sampledArm(model, ${primary === "right"}, slim);
        if (arm == null) return root;
        Vector3f p = new Vector3f(${primary === "right" ? "-" : ""}(slim ? 0.5F : 1F), 8F, 0F).div(16F);
        root.transformPosition(arm.transformPosition(p));
        return new Matrix4f().translation(p).mul(correction).translate(-p.x, -p.y, -p.z).mul(root);
    }
` : ""}${first ? `
    private BakedGeoModel firstModel;
    private Matrix4f firstRoot;

    private Matrix4f firstArm(BakedGeoModel model, boolean right, boolean slim) {
        Matrix4f raw = sampledArm(model, right, slim);
        if (raw == null || firstRoot == null) return null;
        float x = (right ? -1F : 1F) * (slim ? 0.5F : 1F) / 16F;
        return new Matrix4f(firstRoot).mul(raw).translate(x, 0.5F, 0)
                .scale(${Math.fround(1 / firstAdjust.scale)}F).translate(-x, -0.5F, 0);
    }
` : ""}
    /** \u6240\u6709\u9876\u5C42\u9AA8\u5171\u7528\u76F8\u540C\u7684\u6301\u7269\u77E9\u9635\uFF0C\u5B50\u9AA8\u4E0D\u91CD\u590D\u5E94\u7528\u3002 */
    @Override
    public void renderRecursively(PoseStack stack, T item, GeoBone bone, RenderType type, MultiBufferSource buffers,
                                  VertexConsumer vertices, boolean repeat, float partial, int light, int overlay, int color) {
        boolean root = ${first ? "(thirdModel != null || firstModel != null)" : "thirdModel != null"} && bone.getParent() == null;
        if (root) {
${first ? `            if (thirdModel == null && firstRoot == null) {
                var player = Minecraft.getInstance().player;
                boolean slim = player != null && player.getSkin().model() == PlayerSkin.Model.SLIM;
                firstRoot = adjustRoot(view(), firstModel, slim, ${first});
            }
` : ""}            if (thirdModel != null && thirdRoot == null) solvePlayer();
            stack.pushPose();
            stack.mulPose(${first ? "thirdModel == null ? firstRoot : thirdRoot" : "thirdRoot"});
        }
        try {
            super.renderRecursively(stack, item, bone, type, buffers, vertices, repeat, partial, light, overlay, color);
        } finally {
            if (root) stack.popPose();
        }
    }

    /** \u4E0E\u9884\u89C8\u5171\u7528\u5934\u90E8\u53C2\u8003\u70B9\uFF1B\u7B2C\u4E00\u4EBA\u79F0\u7126\u8DDD\u4E0D\u53C2\u4E0E\u7B2C\u4E09\u4EBA\u79F0\u3002 */
    private void solvePlayer() {
        var parts = active.renderer.getModel();
        boolean slim = active.player.getSkin().model() == PlayerSkin.Model.SLIM;
        thirdRoot = new Matrix4f().translation(0, (${headHeight}F - parts.head.y) / 16F, 0).mul(view());
${third ? `        thirdRoot = adjustRoot(thirdRoot, thirdModel, slim, ${third});
` : ""}        Vector3f offset = new Vector3f();
        primaryArm = shoulder(parts.${primary}Arm, ${primary === "right"}, slim, offset);
        thirdRoot.translateLocal(offset);
${both ? `        supportArm = shoulder(parts.${primary === "right" ? "left" : "right"}Arm, ${primary !== "right"}, slim, new Vector3f());
` : ""}    }

    /** \u628A\u80A9\u8180\u56FA\u5B9A\u5728\u5F53\u524D\u73A9\u5BB6\u7684\u5B9E\u9645\u80A9\u8F74\uFF0C\u8FD4\u56DE\u539F\u957F\u76F4\u81C2\u7684\u59FF\u6001\u548C\u638C\u5FC3\u4FEE\u6B63\u91CF\u3002 */
    private Matrix4f shoulder(ModelPart part, boolean right, boolean slim, Vector3f offset) {
        Matrix4f raw = sampledArm(thirdModel, right, slim);
        if (raw == null) return null;
        Vector3f pivot = new Vector3f(-part.x, 24F - part.y, part.z).div(16F);
        Vector3f palm = new Vector3f((right ? -1F : 1F) * (slim ? 0.5F : 1F), 8F, 0F).div(16F);
        Matrix4f world = new Matrix4f(thirdRoot).mul(raw);
${both ? `        boolean support = ${primary === "right" ? "!right" : "right"};
        if (support && primaryArm != null && world.getColumn(0, new Vector3f()).cross(world.getColumn(1, new Vector3f())).lengthSquared() > 0F) {
            Vector3f anchor = primaryArm.transformPosition(new Vector3f(-palm.x, palm.y, 0));
            Vector3f target = world.transformPosition(new Vector3f(palm));
            Matrix4f turn = fitSupport(anchor, target, pivot, palm.length(), ${span}F, ${Math.fround(thirdAdjust?.scale ?? 1)}F);
            if (turn != null) {
                thirdRoot.mulLocal(turn);
                world.mulLocal(turn);
            }
        }
` : ""}        return solveShoulder(world, pivot, palm, offset, ${both ? "support" : "false"});
    }

${both ? `    /**
     * \u5728\u53CC\u624B\u53EF\u8FBE\u7684\u4EA4\u5706\u4E0A\u62DF\u5408\u63E1\u70B9\uFF1B\u8FD1\u5171\u7EBF\u65F6\u7A33\u5B9A\u9009\u5411\uFF0C\u677E\u624B\u6216\u65B9\u5411\u62B5\u6D88\u65F6\u5E73\u6ED1\u51CF\u5F31\u4FEE\u6B63\u3002
     * @return \u7ED5\u4E3B\u638C\u7684\u521A\u6027\u4FEE\u6B63\uFF1B\u5DF2\u677E\u5F00\u6216\u8DDD\u79BB\u9000\u5316\u65F6\u8FD4\u56DE {@code null}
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
        // \u504F\u597D\u5411\u524D\uFF0C\u63A5\u8FD1\u524D\u540E\u8F74\u65F6\u9010\u6E10\u504F\u5411\u4E0B\u65B9\u3002\u4E0E\u9884\u89C8\u4E00\u6837\u53EA\u4F7F\u7528\u5F53\u524D\u59FF\u6001\u3002
        final float band = Math.min(span, reach) / 8F;
        final float radiusSq = radial.lengthSquared();
        if (radiusSq < band * band) {
            final float weight = 1F - radiusSq / (band * band);
            final float bias = band * weight * weight;
            radial.y -= bias * axis.z * axis.z;
            radial.z -= bias;
            radial.fma(-radial.dot(axis), axis);
            // \u907F\u514D\u5C06\u62B5\u6D88\u540E\u7684\u5FAE\u5C0F\u5411\u91CF\u653E\u5927\u5230\u4EA4\u5706\u534A\u5F84\u3002
            release = Math.max(release, 1F - 4F * radial.length() / band);
            if (release >= 1F) return new Matrix4f();
        }
        Vector3f fitted = radial.normalize((float) Math.sqrt(span * span - along * along)).fma(along, axis);
        Quaternionf turn = swingTo(grip.normalize(), fitted.normalize());
        turn.slerp(new Quaternionf(), release * release * (3F - 2F * release));
        return new Matrix4f().translation(anchor).rotate(turn).translate(-anchor.x, -anchor.y, -anchor.z);
    }

` : ""}    /** \u4E24\u5355\u4F4D\u65B9\u5411\u95F4\u7684\u6700\u77ED\u5F27\uFF1B\u53CD\u5411\u5171\u7EBF\u65F6\u4E0E\u9884\u89C8\u9009\u53D6\u76F8\u540C\u7684\u8F6C\u8F74\u3002 */
    private static Quaternionf swingTo(Vector3f from, Vector3f to) {
        if (from.dot(to) >= -0.999999F) return new Quaternionf().rotationTo(from, to);
        return (Math.abs(from.x) > Math.abs(from.z) ? new Quaternionf(-from.y, from.x, 0, 0)
                : new Quaternionf(0, -from.z, from.y, 0)).normalize();
    }

    /** \u6B63\u4EA4\u5316\u53BB\u9664\u526A\u5207\uFF0C\u6700\u77ED\u5F27\u6446\u5411\u63E1\u70B9\uFF0C\u4FDD\u6301\u8F74\u5411\u626D\u8F6C\u3002\u957F\u5EA6\u5355\u4F4D\u4E3A\u683C\u3002 */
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
`;
  }

  // desktop/mapping-help.js
  var mappingTarget = { minecraft: "1.21.1", loader: "neoforge", mappings: "mojmap", geckolib: "4.8.4" };
  function guide(name, details) {
    return `GeckoLib ${name === "third_person" ? "\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0"}\u624B\u81C2\u6620\u5C04 \xB7 geckolib_model\u3002first_person \u4E0E third_person \u5171\u7528\u7ED1\u5B9A\u548C\u4EE3\u7801\uFF0C\u4E0D\u91CD\u590D\u7ED1\u5B9A\u6216\u5B89\u88C5\u3002
\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8\u53EA\u7528\u6839\u8F68\u6DF7\u5408\u3002\u5148\u67E5 third_person \u7684 show\uFF0C\u82E5 thirdPerson.unavailable\uFF0C\u6309\u76EE\u6807\u73A9\u5BB6\u5C42\u914D\u7F6E driver\uFF1B\u65E0\u4F9D\u636E\u65F6\u53EA\u770B\u7B2C\u4E00\u4EBA\u79F0\uFF0C\u4E0D\u731C\u9A71\u52A8\u53C2\u6570\u3002code \u548C Java \u5BFC\u51FA\u662F\u901A\u7528\u63A5\u5165\u6A21\u677F\uFF0C\u4E0D\u542B\u5DE5\u7A0B\u672C\u673A\u9A71\u52A8\uFF0C\u52FF\u76F4\u63A5\u66FF\u6362\u73B0\u6709\u73A9\u5BB6\u5C42\u3002
\u4E00\u5BF9\u81C2\u9AA8\u7528 bb_motion \u521B\u5EFA reload \u5373\u53EF\u5171\u7528\u52A8\u4F5C\uFF1Breload.fp \u4EC5\u7B2C\u4E00\u4EBA\u79F0\uFF0Creload.tp \u4EC5\u7B2C\u4E09\u4EBA\u79F0\u3002\u6620\u5C04\u9884\u89C8\u6307\u5B9A\u4EFB\u4E00\u5DF2\u6709\u7247\u6BB5\uFF0C\u5404\u89C6\u89D2\u5148\u7528\u81EA\u5DF1\u7684\u4E13\u7528\u7247\u6BB5\uFF0C\u518D\u7528\u65E0\u540E\u7F00\u5171\u7528\u7247\u6BB5\uFF0C\u7F3A\u5931\u5219\u4FDD\u6301\u9759\u6001\uFF0C\u4E0D\u501F\u7528\u53E6\u4E00\u4FA7\u3002\u6574\u6BB5\u9009\u62E9\uFF0C\u4FDD\u6301\u65F6\u957F\u548C\u63A5\u89E6\u65F6\u523B\u4E00\u81F4\u3002Blockbench \u70B9\u300C\u53CC\u89C6\u89D2\u300D\u6216 bb_render(firstPerson:true,thirdPerson:true) \u540C\u6B65\u5BF9\u7167\u3002\u63A5\u5165\u65F6 animationName \u8FD4\u56DE null \u5C31\u505C\u6B62\u8BE5\u52A8\u4F5C\u3002
\u5DF2\u6709\u7ED1\u5B9A\uFF1Abb_call(name="${name}",args:{op:"show"}) \u67E5\u9AA8\u540D\u3001\u8F74\u5230\u63E1\u70B9\u77E9\u9635\u3001\u955C\u5934\u4E0E firstAdjust/thirdAdjust\u3002\u63A5\u5165\u65F6\u5355\u72EC\u8C03\u7528 bb_call(name="${name}",args:${JSON.stringify({ op: "code", ...mappingTarget })})\uFF0C\u6362\u6210\u76EE\u6807\u7248\u672C\u3002show/code/preview \u53EA\u8BFB\uFF0C\u4E0D\u4F20 revision\u3002
\u6362\u624B\uFF1Abb_render \u6216 preview \u52A0 hand:"off" \u770B\u526F\u624B\u3001"main" \u770B\u4E3B\u624B\u3001"both" \u540C\u523B\u5BF9\u7167\uFF08\u4EC5 PNG\uFF09\u3002mainArm:"right"\uFF08\u9ED8\u8BA4\uFF09\u65F6\u526F\u624B\u5728\u5DE6\uFF0C"left" \u65F6\u526F\u624B\u5728\u53F3\uFF1B\u7701\u7565 hand \u6CBF\u7528 primary\u3002show \u53EF\u6307\u5B9A\u5355\u624B\u3002\u7B2C\u4E09\u4EBA\u79F0\u6309\u5B9E\u9645\u4FA7\u9A71\u52A8\uFF0C\u5355\u81C2\u6362\u4FA7\u53EA\u53CD\u8F6C\u504F\u89D2\uFF0C\u53CC\u624B\u540C\u63E1\u65F6\u7269\u54C1\u4E0E\u7B2C\u4E8C\u63E1\u70B9\u4E00\u8D77\u955C\u50CF\u3002\u77E9\u9635\u4E2D side \u4E3A\u663E\u793A\u4FA7\uFF0Cbone\u3001sampledArm \u4ECD\u662F\u6E90\u9AA8\u3002\u6362\u624B\u4EC5\u9884\u89C8\uFF0C\u751F\u6210\u4EE3\u7801\u53EA\u63A5\u7BA1 primary \u7269\u7406\u4FA7\u3002
\u53EA\u8C03\u672C\u89C6\u89D2\uFF1A\u5148 bb_call(name="${name}",args:{op:"preview",adjust:{scale:${name === "third_person" ? "0.75" : "1.2"}},${name === "third_person" ? "firstPerson" : "thirdPerson"}:true,animation_id:"\u52A8\u753B\u540D",times:[0]}) \u8BD5\u6446\u5BF9\u7167\uFF0C\u4E0D\u843D\u76D8\u3002\u6838\u5BF9\u63A5\u89E6\u548C\u590D\u4F4D\u540E\uFF0C\u540C\u540D\u8C03\u7528\u4F20\u6700\u65B0 revision\u3001args:{op:"calibrate",adjust:{scale:${name === "third_person" ? "0.75" : "1.2"}}}\u3002adjust \u53EF\u586B scale\uFF080.01\u2013100 \u7EDD\u5BF9\u500D\u7387\uFF09\u3001offset:[x,y,z]\u3001rotation:[x,y,z]\u3002\u53EA\u6539\u6240\u4F20\u5B57\u6BB5\uFF0Cadjust:{} \u91CD\u7F6E\u672C\u89C6\u89D2\u3002\u522B\u7528\u91CD\u7ED1\u6216\u6539\u5171\u7528\u8F68\u9053\u8865\u507F\u5355\u4E2A\u89C6\u89D2\u3002
\u7B2C\u4E00\u4EBA\u79F0\u4EE5\u5F53\u524D primary \u63E1\u70B9\u4E3A\u4E2D\u5FC3\u7B49\u6BD4\u7F29\u653E\u7269\u54C1\u3001\u65CB\u8F6C\uFF08ZYX \u5EA6\uFF09\u518D\u504F\u79FB\uFF08\u6A21\u578B\u5355\u4F4D\uFF09\u3002\u7B2C\u4E09\u4EBA\u79F0\u56F4\u7ED5\u638C\u5FC3\uFF0C\u4EC5\u7528 rotation \u548C scale\uFF0C\u4E0D\u7528 offset\u3002\u771F\u624B\u4E0D\u968F\u7269\u54C1\u500D\u7387\u7F29\u653E\u3002
\u6620\u5C04\u89C6\u89D2\u4E0E rig:true \u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u7528\u76F8\u540C animation_id\u3001times \u5355\u72EC\u8C03\u7528 bb_render(rig:true)\uFF0C\u4E0D\u4F20 firstPerson\u3001thirdPerson\u3002
\u9ED8\u8BA4\u7248\u672C\u63A5\u5165\uFF1A\u6301\u7269\u65F6\u6700\u7EC8\u9009\u4E2D\u7684\u7269\u54C1\u6A21\u578B\uFF08\u542B overrides \u5206\u652F\uFF09\u987B\u542F\u7528\u81EA\u5B9A\u4E49\u6E32\u67D3\uFF0C\u5982 {"parent":"builtin/entity"}\u3002\u666E\u901A item/generated \u6216 item/handheld \u4F1A\u7ED5\u8FC7\u7B2C\u4E00\u4EBA\u79F0\u6E32\u67D3\u5668\uFF0C\u7B2C\u4E09\u4EBA\u79F0\u53EF\u80FD\u91CD\u590D\u7ED8\u5236\u3002
${details}
\u9ED8\u8BA4\u7EC4\u5408\u8F93\u51FA\u542B\u4E24\u4E2A\u89C6\u89D2\u7684\u5B8C\u6574 Java 21 \u7C7B\uFF0C\u4E5F\u53EF bb_export(codec:"${name}_java",path:"MappedItemRenderer.java")\u3002\u5176\u4ED6\u7EC4\u5408\u6309 code \u56DE\u4F20\u7684\u5DE5\u7A0B\u77E9\u9635\u548C\u4F2A\u4EE3\u7801\u9002\u914D\uFF0C\u522B\u7528\u9ED8\u8BA4\u7248\u672C\u5BFC\u51FA\u66FF\u4EE3\u3002\u9AA8\u540D\u3001\u63E1\u70B9\u3001\u955C\u5934\u6216\u7ED1\u5B9A\u8BBE\u7F6E\u53D8\u52A8\u540E\u91CD\u65B0\u751F\u6210\u3002
\u672A\u7ED1\u5B9A\u624D\u7528 bb_call(name="${name}",revision:\u6700\u65B0\u7248\u672C,args:{op:"bind",right:"arm_r",left:"arm_l",primary:"right",eye:[0,8,16],rotation:[0,0,0],fov:70,aspect:1.7777777777777777,slim:false,sleeves:true})\u3002\u5355\u624B\u53EA\u586B\u53C2\u4E0E\u4FA7\uFF0Cprimary \u9ED8\u8BA4\u53D6\u5DF2\u7ED1\u5B9A\u4FA7\uFF08\u53CC\u624B\u9ED8\u8BA4 right\uFF09\uFF0C\u6307\u7269\u7406\u4FA7\u800C\u975E\u4E3B\u526F\u624B\u69FD\u3002\u91CD\u7ED1\u6574\u7EC4\u66FF\u6362\uFF1B{op:"clear"} \u9700 revision\uFF0C\u89E3\u9664\u4E24\u89C6\u89D2\u3002
right/left \u586B\u552F\u4E00\u9AA8\u540D\u6216 UUID\uFF1B\u4E13\u7528\u9AA8\u76F4\u5C5E\u4E00\u4E2A 4\uFF08\u7EC6\u81C2 3\uFF09\xD712\xD74 \u65E0\u81A8\u80C0\u7070\u6A21\u76D2\uFF0C\u76D2\u5C40\u90E8 -Y \u6307\u5411\u624B\u638C\uFF0C\u81EA\u52A8\u53D6\u672B 4 \u5355\u4F4D\u4E2D\u5FC3\u3002\u975E\u6807\u51C6\u6446\u6CD5\u7528 {bone,grip:[x,y,z],rotation?:[x,y,z]}\uFF0C\u63E1\u70B9\u76F8\u5BF9\u9AA8\u8F74\uFF0C\u65CB\u8F6C\u4ECE\u81C2\u5C40\u90E8\u5230\u9AA8\u5C40\u90E8\u3002\u4FDD\u7559\u4EE3\u7406\u9AA8\u3001\u76D2\u548C\u8F68\u9053\uFF0C\u53EA\u8DF3\u8FC7\u5176\u76F4\u5C5E\u76D2\u7684\u7ED8\u5236\uFF0C\u7269\u54C1\u653E\u5B50\u9AA8\u6216\u72EC\u7ACB\u9AA8\u3002
eye \u662F\u6A21\u578B\u5750\u6807\uFF0816 \u5355\u4F4D/\u683C\uFF0C+X \u53F3\u3001+Y \u4E0A\u3001-Z \u524D\uFF09\uFF0Crotation \u4E3A ZYX \u6B27\u62C9\u89D2\uFF08\u5EA6\uFF09\u3002\u5782\u76F4 fov 1\u2013175\xB0\uFF0Caspect \u5BBD/\u9AD8 0.25\u20134\u3002\u9A71\u52A8\u6709\u6548\u65F6 bb_motion \u81EA\u52A8\u9644\u4E24\u89C6\u89D2\u53C2\u8003\u56FE\u3002`;
  }
  var mappingHelp = {
    first_person: guide("first_person", `\u7269\u54C1 createGeoRenderer \u4E2D\u63A5\u5165 MappedItemRenderer.provider(\u5B9E\u9645 GeoModel)\u3002\u751F\u6210\u7C7B\u5DF2\u62B5\u6D88\u5916\u5C42\u6301\u7269\u53D8\u6362\uFF0C\u4E0D\u518D\u53E0\u52A0\u5C55\u793A\u504F\u79FB\u3002bb_render(firstPerson:true) \u56FA\u5B9A\u955C\u5934\uFF0C\u7784\u51C6\u3001\u51FB\u53D1\u524D\u540E\u52A0\u5BC6 times \u67E5\u51C6\u661F\u3002\u4EE5\u76F8\u540C\u753B\u5E45\u3001\u81C2\u578B\u548C\u5DF2\u6C42\u503C\u9AA8\u59FF\u5BF9\u7167\u3002\u7B2C\u4E09\u4EBA\u79F0\u73A9\u5BB6\u5C42\u6CE8\u518C\u4E0E\u80A9\u8F74\u6821\u51C6\u67E5 bb_catalog(name="third_person")\u3002`),
    third_person: guide("third_person", `show\u3001preview \u548C bb_render(thirdPerson:true) \u4E0E\u89C6\u53E3\u5171\u7528\u6839\u8F68\u6DF7\u5408\uFF0Carms[].raiseDeg \u76F8\u5BF9\u4E0B\u5782\u3002
\u6309\u6E90\u7801\u4F20 revision \u548C {op:"driver",driver:{root:"\u9A71\u52A8\u9AA8",grip:"\u7269\u54C1\u63E1\u8F74",liftY:1.6,liftForward:1.75,pitch:-62,yaw:11.4591559,lateralReach:5.2,lateralOffset:1,sweep:0.82,cancelYaw:4,cancelRoll:4,backPitch:0.35,gripBackPitch:0.62}}\u3002\u793A\u4F8B\u503C\u53EA\u9002\u7528\u4E8E\u5BF9\u5E94\u516C\u5F0F\uFF0C\u5355\u4F4D\u4E3A\u6A21\u578B\u5355\u4F4D\u3001\u5EA6\u3001\u6BD4\u4F8B\uFF1B\u63E1\u8F74\u4E0E\u5404\u81C2\u9AA8\u662F\u540C\u7236\u7EA7\uFF0C\u7269\u54C1\u5168\u6302\u63E1\u8F74\u3002lift=clamp(max(y/liftY,-z/liftForward),0,1)\uFF0C\u6839\u8F68\u63A7\u5236\u4E3B\u81C2\u548C\u638C\u5FC3\uFF0C\u63E1\u8F74\u8865\u8F6C\u3002\u7528 preview \u7684 matrices:true \u67E5 lift\u3001gripWorld \u548C\u81C2\u77E9\u9635\u3002\u4EC5\u672C\u673A\u9884\u89C8\uFF0C\u4FDD\u5B58\u8FC7\u7684\u5DE5\u7A0B\u6309\u8DEF\u5F84\u8BB0\u5FC6\uFF0C\u4E0D\u6539\u9879\u76EE\u6216\u4EE3\u7801\uFF1Bdriver:null \u6E05\u9664\u914D\u7F6E\u5E76\u505C\u7528\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8\u3002\u6E38\u620F\u6B65\u6001\u3001\u89C6\u7EBF\u3001\u63D0\u524D\u4E2D\u65AD\u987B\u5B9E\u673A\u6838\u5BF9\u3002
\u9ED8\u8BA4\u7EC4\u5408\u63A5\u5165\uFF1A\u7269\u54C1 createGeoRenderer \u4E2D\u8C03\u7528 consumer.accept(MappedItemRenderer.provider(\u5B9E\u9645 GeoModel))\uFF0C\u518D\u5728\u5BA2\u6237\u7AEF\u6A21\u7EC4\u6784\u9020\u9636\u6BB5\u8C03\u7528\u4E00\u6B21 MappedItemRenderer.installThirdPerson(modBus)\uFF0C\u4F20\u6A21\u7EC4\u4E8B\u4EF6\u603B\u7EBF\u3002\u53EA\u6CE8\u518C\u7269\u54C1\u6E32\u67D3\u5668\u4E0D\u4F1A\u542F\u7528\u73A9\u5BB6\u5C42\u3002\u6CBF\u7528\u539F\u63A7\u5236\u5668\uFF0C\u52FF\u91CD\u590D\u753B\u624B\u6216\u7269\u54C1\uFF0C\u52FF\u518D\u5957 translateToHand\u3001\u7269\u54C1\u5C55\u793A\u4F4D\u6216\u7B2C\u4E00\u4EBA\u79F0\u6295\u5F71\u3002
\u5BF9\u7167\uFF1Abb_render(thirdPerson:true,animation_id:"\u52A8\u753B\u540D",times:[0],views:{front:[0,0,-1],side:[1,0,0]})\u3002\u540C\u5E27\u540C\u81C2\u578B\u68C0\u67E5\u3002\u53CC\u624B\u540C\u63E1\u65F6\u9501\u5B9A primary \u638C\u5FC3\uFF0C\u518D\u7ED5\u4E3B\u638C\u5FAE\u8C03\u7269\u54C1\u671D\u5411\uFF0C\u4F7F\u53E6\u4E00\u63E1\u70B9\u4E5F\u843D\u5728\u539F\u957F\u76F4\u81C2\u7684\u53EF\u8FBE\u8303\u56F4\u3002\u539F\u9AA8\u59FF\u7684\u638C\u8DDD\u504F\u79BB\u7ED1\u5B9A\u638C\u8DDD bindSpanModelUnits \u65F6\u5E73\u6ED1\u89E3\u9664\u62DF\u5408\uFF0C\u504F\u5DEE\u8FBE 2 \u6A21\u578B\u5355\u4F4D\u540E\u7531\u64CD\u4F5C\u624B\u5355\u72EC\u8DDF\u968F\uFF1B\u53EA\u5728\u5E94\u63A5\u89E6\u65F6\u68C0\u67E5\u63E1\u70B9\u504F\u5DEE\u3002\u5355\u81C2\u4E0D\u63A5\u7BA1\u53E6\u4E00\u624B\u3002\u9ED8\u8BA4\u4EE3\u7801\u5728\u65C1\u89C2\u3001\u9690\u8EAB\u3001\u80F8\u7532\u69FD\u975E\u7A7A\u6216\u53CC\u81C2\u65F6\u53E6\u4E00\u624B\u6709\u7269\u54C1\u7684\u60C5\u51B5\u4E0B\u4E0D\u63A5\u7BA1\u3002
show.thirdPerson \u53D6\u7F16\u8F91\u5668\u5F53\u524D\u59FF\u6001\uFF1B\u6307\u5B9A\u5E27\u7528 preview \u52A0 matrices:true\uFF08\u6700\u591A 3 \u5E27\uFF09\u3002\u540C\u523B\u6838\u5BF9 lift\u3001gripWorld\u3001itemRoot \u548C arms[].matrix\uFF08primaryArm / supportArm\uFF09\u3002\u77E9\u9635\u5217\u4E3B\u5E8F\uFF0C\u5E73\u79FB\u4E3A\u683C\u3002\u52FF\u628A\u89C2\u5BDF\u7528\u7684 views \u6216\u67D0\u5E27\u77E9\u9635\u5199\u8FDB\u52A8\u753B\u3002`)
  };
  var mappingCodecs = Object.keys(mappingHelp).map((name) => `${name}_java`);

  // desktop/first-person-code.js
  function animationCases(animations) {
    const variants = /* @__PURE__ */ new Map();
    for (const clip of animations) {
      if (/\.(fp|tp)$/.test(clip.name)) variants.set(clip.name.slice(0, -3), clip);
    }
    const literal = JSON.stringify;
    return Array.from(variants, ([base, clip]) => {
      const fp = literal(resolveViewAnimation(animations, clip, "fp")?.name ?? null);
      const tp = literal(resolveViewAnimation(animations, clip, "tp")?.name ?? null);
      const shared = animations.some((item) => item.name === base) ? literal(base) : "null";
      const other = tp === shared ? shared : `third ? ${tp} : ${shared}`;
      return `            case ${literal(base)} -> ${fp === shared ? other : `first ? ${fp} : ${other}`};
`;
    }).join("");
  }
  function javaMatrix(values) {
    const rows = [0, 4, 8, 12].map((i) => values.slice(i, i + 4).map((n) => `${n}F`).join(", "));
    return `new Matrix4f(
                ${rows.join(",\n                ")})`;
  }
  function mappingCode({ config, arms, view, bindSpan, project: project3 }, options5 = {}) {
    const target = { ...mappingTarget };
    for (const [key, value] of Object.entries(options5)) {
      if (!Object.hasOwn(mappingTarget, key) || typeof value !== "string" || !/^[\w.+-]{1,64}$/.test(value)) throw Error(`\u76EE\u6807\u53C2\u6570 ${key} \u65E0\u6548\uFF0C\u8BF7\u7528 minecraft\u3001loader\u3001mappings\u3001geckolib \u7248\u672C\u6216\u6807\u8BC6\u5B57\u7B26\u4E32`);
      target[key] = value.toLowerCase();
    }
    const root = blocks(view);
    const cases = animationCases(project3?.animations ?? []);
    const fallback = "(fp && !first || tp && !third) ? null : action";
    const selection = `        if (action == null || action.isEmpty()) return null;
        boolean fp = action.endsWith(".fp");
        boolean tp = action.endsWith(".tp");
${cases ? `        String base = fp || tp ? action.substring(0, action.length() - 3) : action;
        return switch (base) {
${cases}            default -> ${fallback};
        };` : `        return ${fallback};`}`;
    const first = config.firstAdjust && blocks(correctionMatrix(config.firstAdjust));
    const third = config.thirdAdjust && blocks(correctionMatrix(config.thirdAdjust));
    const span = arms.length === 2 ? Math.fround(bindSpan / units) : void 0;
    const focal = 1 / Math.tan(config.fov * Math.PI / 360);
    const parts = arms.map((arm) => ({
      name: arm.group.name,
      side: arm.side,
      wide: blocks(armMatrix(arm, false)),
      slim: blocks(armMatrix(arm, true))
    }));
    if (Object.keys(mappingTarget).some((k) => target[k] !== mappingTarget[k])) {
      return `\u63A5\u5165\u4F2A\u4EE3\u7801\uFF08\u672A\u9002\u914D\u76EE\u6807 ${JSON.stringify(target)}\uFF0C\u975E Java \u6E90\u7801\uFF09
\u7B2C\u4E09\u4EBA\u79F0\u4E3A\u901A\u7528\u73A9\u5BB6\u5C42\u6A21\u677F\uFF0C\u4E0D\u542B\u5DE5\u7A0B\u7684\u6839\u8F68\u6DF7\u5408\u3002\u9700\u6CBF\u7528\u5B9E\u9645\u9A71\u52A8\uFF0C\u52FF\u76F4\u63A5\u8986\u76D6\u73B0\u6709\u73A9\u5BB6\u5C42\u3002
\u77E9\u9635\u6309\u5217\u5B58\u50A8\uFF0C\u5217\u5411\u91CF\uFF0C\u5355\u4F4D\u683C\uFF1B+X \u53F3\u3001+Y \u4E0A\u3001-Z \u524D\u3002Geo \u6A21\u578B\u6309 Blockbench \u8F74\u5411\u89E3\u7801\u3002
view = ${JSON.stringify(root)}
arms = ${JSON.stringify(parts)}
\u5728\u7269\u54C1\u63A7\u5236\u5668\u4E2D\u6309\u5B9E\u9645\u7ED8\u5236\u4E0A\u4E0B\u6587\u9009\u62E9\u52A8\u4F5C\uFF1A\u4EC5\u7B2C\u4E00\u4EBA\u79F0\u6301\u7269\u65F6 first=true\uFF0C\u4EC5\u7B2C\u4E09\u4EBA\u79F0\u6301\u7269\u65F6 third=true\uFF0C\u5176\u4ED6\u663E\u793A\u4F4D\u4E24\u8005\u5747\u4E3A false\u3002\u53EA\u56DE\u9000\u5230\u540C\u540D\u5171\u4EAB\u52A8\u4F5C\u3002\u52A8\u4F5C\u65F6\u949F\u7531\u8C03\u7528\u65B9\u540C\u6B65\u3002
animationName(action, first, third):
${selection}
\u8FD4\u56DE null \u65F6\u505C\u6B62\u8BE5\u89C6\u89D2\u7684\u63A7\u5236\u5668\uFF08PlayState.STOP\uFF09\uFF0C\u4EC5\u6709\u7247\u6BB5\u540D\u65F6\u624D\u8C03\u7528 thenPlay\u3002
\u6240\u6709\u89C6\u89D2\uFF1A\u53EA\u8DF3\u8FC7 arms \u4E2D\u540C\u540D\u9AA8\u7684\u76F4\u5C5E\u7070\u6A21\u76D2\uFF1B\u7EE7\u7EED\u91C7\u6837\u8F68\u9053\u548C\u904D\u5386\u5B50\u9AA8\u3002\u4EE5\u4E0B B\u3001A \u6BCF\u5E27\u5728\u63A7\u5236\u5668\u6DF7\u5408\u5B8C\u6210\u540E\u8BA1\u7B97\uFF0C\u4E24\u4E2A\u5206\u652F\u72EC\u7ACB\u3002
B(arm) = \u4ECE\u6839\u5230 arm.name \u9010\u9AA8\u7D2F\u4E58(\u5E73\u79FB\u3001\u79FB\u5230\u8F74\u3001\u65CB\u8F6C\u3001\u7F29\u653E\u3001\u79FB\u56DE) * T(\u672C\u9AA8\u7EDD\u5BF9\u8F74\u70B9 / ${units})\u3002\u76F8\u5F53\u4E8E\u9010\u9AA8 prepMatrixForBone\uFF0C\u6700\u540E translateToPivotPoint \u4E00\u6B21\u3002\u7F3A\u9AA8\u3001\u672C\u9AA8\u9690\u85CF\u6216\u7236\u7EA7\u9690\u85CF\u5B50\u9AA8\u65F6\u8DF3\u8FC7\u8BE5\u81C2\u3002
A(arm) = B(arm) * (\u6301\u6709\u8005\u7EC6\u81C2 ? arm.slim : arm.wide)\u3002\u4EC5\u539F\u7248\u624B\u81C2\u9700\u8981\u7684\u8F74\u7FFB\u8F6C\u548C\u638C\u5FC3\u504F\u79FB\u5DF2\u5305\u542B\u5728\u8FD9\u4E24\u4E2A\u77E9\u9635\u4E2D\u3002
\u638C(arm) = ((\u53F3?-1:1)*(slim?0.5:1),8,0)/16\u3002\u4FEE\u6B63(root,C)\uFF1A\u82E5 C \u4E3A\u7A7A\uFF0C\u8FD4\u56DE root\uFF1B\u5426\u5219 p = root * A(${config.primary}) * \u70B9(\u638C(${config.primary}))\uFF0C\u8FD4\u56DE T(p) * C * T(-p) * root\u3002\u6BCF\u5E27\u53D6\u5F53\u4E0B\u4E3B\u63E1\u70B9\uFF0C\u4E0D\u53E0\u52A0\u4E0A\u5E27\u4FEE\u6B63\u3002
firstAdjust = ${JSON.stringify(first ?? null)}
thirdAdjust = ${JSON.stringify(third ?? null)}
if \u7B2C\u4E00\u4EBA\u79F0\u4E14\u5F53\u524D\u7269\u7406\u6301\u7269\u4FA7 == ${config.primary}:
  \u900F\u89C6\u6295\u5F71(\u5782\u76F4\u89D2=${config.fov}\xB0, \u5BBD\u9AD8\u6BD4=${config.aspect}, near=0.05, far=1024)
  eyeRoot = \u4FEE\u6B63(view,firstAdjust)\u3002\u5C40\u90E8\u6808\u91CD\u7F6E\u4E3A inverse(\u7740\u8272\u5668\u5168\u5C40 ModelView) * eyeRoot\uFF0C\u62B5\u6D88\u5916\u5C42\u76F8\u673A\u3001\u6301\u7269\u3001\u6447\u6643\u3001\u5C55\u793A\u4F4D\u548C\u5C45\u4E2D\u53D8\u6362\u3002
  \u6309\u5F53\u524D\u6DF7\u5408\u5B8C\u6210\u7684\u9AA8\u67B6\u753B\u7269\u54C1\u3002\u4EE5\u4E0B M \u662F\u6700\u7EC8\u773C\u7A7A\u95F4\u77E9\u9635\uFF0C\u82E5\u5168\u5C40 ModelView \u4ECD\u5728\uFF0C\u63D0\u4EA4\u524D\u540C\u6837\u5DE6\u4E58\u5B83\u7684\u9006\u3002
  for arm in arms:
    M = eyeRoot * A(arm)${first ? " * T(\u638C(arm)) * S(1/" + config.firstAdjust.scale + ") * T(-\u638C(arm))\uFF0C\u62B5\u6D88\u7269\u54C1\u500D\u7387\uFF0C\u4FDD\u6301\u771F\u624B\u5927\u5C0F" : ""}
    \u7528 M \u753B\u5BF9\u5E94\u4FA7\u59FF\u6001\u6E05\u96F6\u3001\u7F29\u653E\u4E3A 1 \u7684\u73A9\u5BB6\u81C2${config.sleeves ? "\u548C\u5DF2\u542F\u7528\u7684\u540C\u4FA7\u8896\u5C42" : ""}\uFF0C\u6700\u540E\u6062\u590D\u5171\u4EAB\u72B6\u6001\u3002
if \u7B2C\u4E09\u4EBA\u79F0\u4E14\u5F53\u524D\u7269\u7406\u6301\u7269\u4FA7 == ${config.primary}:
  \u5BA2\u6237\u7AEF\u4E3A\u5BBD\u3001\u7EC6\u73A9\u5BB6\u6CE8\u518C\u73A9\u5BB6\u5C42\u3002\u73A9\u5BB6\u7ED8\u5236\u524D\uFF0C\u6309\u5F53\u524D\u88AB\u7ED8\u73A9\u5BB6\u4E3B\u81C2\u65B9\u5411\u9009\u69FD\uFF0C\u4EC5\u63A5\u7BA1\u4F7F\u7528\u672C\u6E32\u67D3\u5668\u7684\u8BE5\u6808\u3002\u65C1\u89C2\u3001\u9690\u8EAB\u3001\u80F8\u7532\u69FD\u975E\u7A7A${parts.length === 2 ? "\u6216\u53E6\u4E00\u624B\u975E\u7A7A" : ""}\u65F6\u56DE\u9000\u3002
  \u6682\u9690\u7ED1\u5B9A\u4FA7\u7684\u81C2\u548C\u8896\uFF0C\u5E38\u89C4\u6301\u7269\u5C42\u53EA\u8DF3\u8FC7\u8BE5\u6808\u8BE5\u4FA7\u3002\u73A9\u5BB6\u5C42\u7528 P = \u73A9\u5BB6\u6A21\u578B\u5C40\u90E8\u6808 * T(0,24/16,0) * S(-1,-1,1)\uFF0C\u4E0D\u53E0\u52A0 translateToHand\u3001\u5C55\u793A\u4F4D\u3001\u7269\u54C1\u5C45\u4E2D\u6216\u7B2C\u4E00\u4EBA\u79F0\u6295\u5F71\u3002
  \u63A7\u5236\u5668\u53EA\u6C42\u503C\u4E00\u6B21\uFF0C\u9996\u4E2A\u9876\u5C42\u9AA8\u63D0\u4EA4\u524D\u53D6 root = \u4FEE\u6B63(T(0,(${headHeight}-head.y)/16,0) * view,thirdAdjust)\u3002
  for arm in ${[config.primary, ...parts.map((p) => p.side).filter((s) => s !== config.primary)].join(" \u2192 ")}:
    raw = root * A(arm)\uFF1Bpart \u53D6\u672C\u5E27\u540C\u4FA7\u73A9\u5BB6\u81C2\u3002\u80A9 = (-part.x,24-part.y,part.z)/16\uFF0C\u638C = ((\u53F3?-1:1)*(slim?0.5:1),8,0)/16\u3002\u76EE\u6807 = raw * \u70B9(\u638C)\u3002
${parts.length === 2 ? `    \u8F85\u52A9\u4FA7\u4E14\u53CC\u81C2\u6709\u6548\u65F6\uFF0C\u5148\u62DF\u5408\u53CC\u624B\uFF1AA = \u5DF2\u89E3\u51FA\u7684\u4E3B\u638C\uFF0CG = \u76EE\u6807 - A\uFF0Cr = |G|\uFF0CN = \u80A9 - A\uFF0Cd = |N|\uFF0CL = |\u638C|\u3002
      \u677E\u624B\u91CF t = max(abs(r / ${config.thirdAdjust?.scale ?? 1} - ${span}), abs(d-L)-r, r-d-L) / (2/16)\u3002\u82E5 t >= 1 \u6216 min(d,r) < 1e-5/16\uFF0C\u8DF3\u8FC7\u62DF\u5408\u3002
      N \u5F52\u4E00\u5316\uFF0Ch = clamp((r\xB2+d\xB2-L\xB2)/(2d), -r, r)\u3002V = G - N*(G\xB7N)\uFF0C\u5171\u7EBF\u8FC7\u6E21\u5E26 b = min(r,L)/8\u3002
      \u82E5 |V| < b\uFF1AV += b*(1-|V|\xB2/b\xB2)\xB2 * (0,-N.z\xB2,-1)\uFF0C\u518D\u6295\u5F71 V -= N*(V\xB7N)\u3002t = max(t,1-4*|V|/b)\uFF0C\u82E5 t >= 1 \u5219\u8DF3\u8FC7\u62DF\u5408\u3002
      F = h*N + sqrt(r\xB2-h\xB2)*normalize(V)\u3002W = slerp(\u4ECE G \u5230 F \u7684\u6700\u77ED\u5F27, \u5355\u4F4D\u65CB\u8F6C, t\xB2*(3-2t))\u3002
      root \u548C raw \u90FD\u5DE6\u4E58 T(A)*W*T(-A)\uFF0C\u6309\u65B0 raw \u91CD\u7B97\u76EE\u6807\u3002\u4FDD\u6301\u4E3B\u638C\u4F4D\u7F6E\u548C\u7269\u54C1\u5C3A\u5BF8\u3002
` : ""}    x = normalize(raw\u52170)\uFF0Cz = normalize(x \xD7 raw\u52171)\uFF0C\u4EFB\u4E00\u96F6\u5411\u91CF\u5219\u8DF3\u8FC7\u8BE5\u81C2\u3002R = \u5217\u77E9\u9635(x, z \xD7 x, z)\u3002
    a = normalize(R * \u638C)\uFF0Cd = \u76EE\u6807 - \u80A9\u3002${parts.length === 2 ? "\u4EC5\u8F85\u52A9\u81C2\uFF1Ad.z = min(d.z, -max(0, \u53F3?-d.x:d.x, 2/16-abs(d.y)))\uFF0C\u4FDD\u7559\u539F\u76EE\u6807\u7B97\u8BEF\u5DEE\u3002" : ""}\u82E5 |d|\xB2 <= 1e-10/256\uFF0CQ \u53D6\u5355\u4F4D\u65CB\u8F6C\uFF1B\u5426\u5219 b = normalize(d)\uFF0CQ = normalize(\u56DB\u5143\u6570(a \xD7 b, 1 + a\xB7b))\u3002
    \u5F53 a\xB7b < -0.999999 \u65F6\u6539\u7528 180\xB0 \u65CB\u8F6C\uFF0C\u8F74\u4E3A normalize(|a.x| > |a.z| ? (-a.y,a.x,0) : (0,-a.z,a.y))\u3002
    arm.pose = T(\u80A9) * Q * R\uFF1B\u4EC5 ${config.primary} \u4FA7\u4EE4 root = T(arm.pose * \u70B9(\u638C) - \u76EE\u6807) * root\u3002\u4E24\u81C2\u5747\u4E3A\u539F\u957F\u76F4\u81C2\u3002
  \u6BCF\u4E2A\u9876\u5C42\u9AA8\u7528 P * root \u753B\u4E00\u6B21\uFF0C\u5B50\u9AA8\u7EE7\u627F\u3002\u7269\u54C1\u63D0\u4EA4\u540E\u4EE5 P * arm.pose \u753B\u59FF\u6001\u6E05\u96F6\u3001\u7F29\u653E\u4E3A 1 \u7684\u540C\u4FA7\u771F\u624B${config.sleeves ? "\u548C\u73A9\u5BB6\u5DF2\u5F00\u542F\u7684\u8896\u5C42" : "\uFF0C\u4E0D\u753B\u8896\u5C42"}\u3002finally \u6216\u73A9\u5BB6\u7ED8\u5236\u7ED3\u675F\u65F6\u6062\u590D\u53EF\u89C1\u6027\u3001\u59FF\u6001\u3001\u6808\u548C\u63A5\u7BA1\u6807\u8BB0\u3002
  \u63A5\u5165\u5B9E\u9645\u6839\u8F68\u6DF7\u5408\u540E\u518D\u7528 show.thirdPerson.itemRoot \u4E0E arms[].matrix \u6821\u9A8C\uFF0C\u4E0D\u542B P\u3002`;
    }
    const proxies = parts.map((p) => `"${p.name}".equals(bone.getName())`).join(" || ");
    const calls = parts.map((p) => `        drawArm(stack, buffers, light, player, renderer, ${p.side === "right"},
                thirdModel == null ? ${first ? "firstArm" : "sampledArm"}(model, ${p.side === "right"}, slim) : ${p.side === config.primary ? "primaryArm" : "supportArm"});`).join("\n");
    const sample2 = parts.map((p, i) => `        ${i === 0 && parts.length === 2 ? "if (right) " : ""}return sample(model, "${p.name}", slim ? ${javaMatrix(p.slim)} : ${javaMatrix(p.wide)});`).join("\n");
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
${config.sleeves ? "import net.minecraft.world.entity.player.PlayerModelPart;\n" : ""}import net.minecraft.world.item.Item;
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
 * Minecraft 1.21.1 \xB7 NeoForge \xB7 Mojmap \xB7 GeckoLib 4.8.4 \xB7 \u4EC5\u5BA2\u6237\u7AEF\u6E32\u67D3\u7EBF\u7A0B\u3002
 * \u6301\u7269\u65F6\u6700\u7EC8\u9009\u4E2D\u7684\u7269\u54C1\u6A21\u578B\uFF08\u542B overrides \u5206\u652F\uFF09\u987B\u542F\u7528\u81EA\u5B9A\u4E49\u6E32\u67D3\uFF0C\u4F8B\u5982 {@code {"parent":"builtin/entity"}}\u3002
 * \u666E\u901A item/generated \u6216 item/handheld \u6A21\u578B\u4F1A\u7ED5\u8FC7\u7B2C\u4E00\u4EBA\u79F0\u6E32\u67D3\u5668\uFF0C\u5E76\u53EF\u80FD\u5728\u7B2C\u4E09\u4EBA\u79F0\u91CD\u590D\u7ED8\u5236\u3002
 * \u5728 GeoItem \u7269\u54C1\u7C7B\u91CC\u63A5\u5165\uFF08\u5BFC\u5165 {@link java.util.function.Consumer}\uFF0C\u66FF\u6362 MyItemModel\uFF0C\u5DF2\u6709\u63D0\u4F9B\u5668\u5219\u4EC5\u66FF\u6362\u5176\u6E32\u67D3\u5668\u5B9E\u4F8B\uFF09\uFF1A
 * <pre>{@code
 * @Override
 * public void createGeoRenderer(Consumer<GeoRenderProvider> consumer) {
 *     consumer.accept(MappedItemRenderer.provider(new MyItemModel()));
 * }
 * }</pre>
 * \u7ED1\u5B9A ${config.primary} \u7269\u7406\u6301\u7269\u4FA7\uFF1B\u5BA2\u6237\u7AEF\u6A21\u7EC4\u6784\u9020\u9636\u6BB5\u8C03\u7528\u4E00\u6B21 {@code MappedItemRenderer.installThirdPerson(modBus)} \u542F\u7528\u7B2C\u4E09\u4EBA\u79F0\u3002
 * modBus \u662F\u6A21\u7EC4\u4E8B\u4EF6\u603B\u7EBF\uFF1B\u5B89\u88C5\u5668\u81EA\u884C\u6CE8\u518C\u73A9\u5BB6\u5C42\u4E0E\u6E38\u620F\u4E8B\u4EF6\u3002\u52FF\u518D\u53E0\u52A0 translateToHand\u3001\u7269\u54C1\u5C55\u793A\u4F4D\u6216\u6E32\u67D3\u7B2C\u4E8C\u4EFD\u7269\u54C1\u3002
 * \u6B64\u901A\u7528\u6A21\u677F\u4E0D\u542B\u5DE5\u7A0B\u7684\u6839\u8F68\u6DF7\u5408\uFF0C\u52FF\u8986\u76D6\u5DF2\u6709\u73A9\u5BB6\u5C42\u3002\u63A5\u5165\u5B9E\u9645\u9A71\u52A8\u540E\u518D\u5BF9\u7167 show\uFF1AthirdRoot \u5BF9\u5E94 thirdPerson.itemRoot\uFF0C
 * primaryArm${parts.length === 2 ? "\u3001supportArm \u4F9D\u6B21" : ""}\u5BF9\u5E94 thirdPerson.arms \u4E2D\u7684 matrix\u3002\u5747\u4E3A\u73A9\u5BB6\u811A\u5E95\u5C40\u90E8\u77E9\u9635\uFF08\u5217\u4E3B\u5E8F\u3001\u5E73\u79FB\u4E3A\u683C\uFF09\uFF0C\u4E0D\u542B\u7236\u6808\u3002
 * \u80F8\u7532\u69FD\u975E\u7A7A${parts.length === 2 ? "\u6216\u53E6\u4E00\u624B\u6709\u7269\u54C1" : ""}\u65F6\u7B2C\u4E09\u4EBA\u79F0\u56DE\u9000\u539F\u7248\u3002\u53CC\u624B\u7B2C\u4E00\u4EBA\u79F0\u7531\u7269\u54C1\u903B\u8F91\u534F\u8C03\u53E6\u4E00\u69FD\u3002\u5176\u4ED6\u663E\u793A\u4F4D\u53EA\u9690\u85CF\u7070\u6A21\u3002
 * \u53C2\u8003\u955C\u5934\uFF1A\u5782\u76F4 ${config.fov}\xB0\uFF0C\u5BBD\u9AD8\u6BD4 ${config.aspect}\uFF0C\u8FD1\u9762 0.05 \u683C\uFF0C\u9884\u89C8\u4E3A${config.slim ? "\u7EC6" : "\u5BBD"}\u81C2\u3002\u5BF9\u7167\u65F6\u4F7F\u7528\u76F8\u540C\u5BBD\u9AD8\u6BD4\u548C\u73A9\u5BB6\u5916\u89C2\u3002
 * @param <T> \u5F53\u524D\u7269\u54C1\u7684\u53EF\u52A8\u753B\u7C7B\u578B
 */
public class MappedItemRenderer<T extends Item & GeoAnimatable> extends GeoItemRenderer<T> {
    /** \u4F20\u5165\u6B64\u7269\u54C1\u7684\u6A21\u578B\uFF0C\u4F8B\u5982 {@code new MappedItemRenderer<>(model)}\u3002 */
    public MappedItemRenderer(GeoModel<T> model) {
        super(model);
    }

    /** \u4E3A\u8BE5\u7269\u54C1\u60F0\u6027\u521B\u5EFA\u5E76\u590D\u7528\u6E32\u67D3\u5668\uFF0C\u63A7\u5236\u5668\u4ECD\u7531\u539F\u7269\u54C1\u6CE8\u518C\u3002 */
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
     * GeoItem \u8986\u5199 {@code isPerspectiveAware()} \u8FD4\u56DE true\uFF0C\u4F7F\u5404\u663E\u793A\u4F4D\u4F7F\u7528\u72EC\u7ACB\u63A7\u5236\u5668\u72B6\u6001\u3002
     * \u6301\u7269\u4F18\u5148\u672C\u89C6\u89D2\u7247\u6BB5\uFF0C\u5176\u4ED6\u663E\u793A\u4F4D\u53EA\u7528\u5171\u4EAB\u52A8\u4F5C\u3002\u589E\u5220\u6216\u6539\u540D\u540E\u8BF7\u91CD\u65B0\u751F\u6210\u3002\u8C03\u7528\u65B9\u540C\u6B65\u8FDB\u5EA6\u5E76\u53BB\u91CD\u4E8B\u4EF6\u3002
     * \u5728\u5BA2\u6237\u7AEF\u7269\u54C1\u63A7\u5236\u5668\u7684\u8C13\u8BCD\u5185\u5148\u5224\u7A7A\uFF0C\u7F3A\u5C11\u7247\u6BB5\u65F6\u505C\u6B62\u8BE5\u63A7\u5236\u5668\uFF1A
     * <pre>{@code
     * String clip = MappedItemRenderer.animationName(state, "animation.reload");
     * if (clip == null) return PlayState.STOP;
     * return state.setAndContinue(RawAnimation.begin().thenPlay(clip));
     * }</pre>
     * @param state \u672C\u6B21\u7269\u54C1\u7ED8\u5236\u7684\u52A8\u753B\u72B6\u6001
     * @param action \u5B8C\u6574\u57FA\u7840\u52A8\u753B\u540D\uFF0C\u4E5F\u53EF\u4F20\u5165\u5E26 .fp \u6216 .tp \u7684\u7247\u6BB5\u540D
     * @return \u5F53\u524D\u89C6\u89D2\u7684\u52A8\u753B\u540D\uFF0C\u7F3A\u5C11\u53EF\u7528\u7247\u6BB5\u65F6\u8FD4\u56DE null\u3002\u672A\u5217\u51FA\u7684\u57FA\u7840\u540D\u539F\u6837\u8FD4\u56DE\uFF0C\u4E13\u7528\u540D\u4EC5\u9650\u672C\u4FA7\u3002
     */
    public static String animationName(AnimationState<?> state, String action) {
        ItemDisplayContext context = state.getData(DataTickets.ITEM_RENDER_PERSPECTIVE);
        boolean first = context == ItemDisplayContext.FIRST_PERSON_LEFT_HAND || context == ItemDisplayContext.FIRST_PERSON_RIGHT_HAND;
        boolean third = context == ItemDisplayContext.THIRD_PERSON_LEFT_HAND || context == ItemDisplayContext.THIRD_PERSON_RIGHT_HAND;
${selection}
    }

    /** \u7269\u7406\u4FA7\u7531\u663E\u793A\u4E0A\u4E0B\u6587\u51B3\u5B9A\uFF0C\u4E0E\u4E3B\u526F\u624B\u69FD\u5206\u5F00\u3002 */
    private boolean mapped() {
        return renderPerspective == ItemDisplayContext.FIRST_PERSON_${config.primary.toUpperCase()}_HAND;
    }

    /** {@inheritDoc} \u5728\u521D\u6B21\u7ED8\u5236\u7684\u5C40\u90E8\u6808\u4E2D\u66FF\u6362\u5916\u5C42\u504F\u79FB\uFF1B\u91CD\u7ED8\u5C42\u7EE7\u627F\u540C\u4E00\u6839\u77E9\u9635\u3002 */
    @Override
    public void preRender(PoseStack stack, T item, BakedGeoModel model, MultiBufferSource buffers,
                          VertexConsumer vertices, boolean repeat, float partial, int light, int overlay, int color) {
        if (thirdModel == null && active != null && currentItemStack == active.held
                && renderPerspective == ItemDisplayContext.THIRD_PERSON_${config.primary.toUpperCase()}_HAND && !repeat) {
            thirdModel = model;
            // \u73A9\u5BB6\u5C42\u7684\u539F\u70B9\u5728\u9888\u90E8\u3002\u4FDD\u7559\u7236\u6808\uFF0C\u8DF3\u8FC7 GeoItemRenderer \u9ED8\u8BA4\u7684\u7269\u54C1\u5C45\u4E2D\u3002
            itemRenderTranslations = new Matrix4f(stack.last().pose());
            stack.translate(0, 24F / 16F, 0);
            stack.scale(-1, -1, 1);
            return;
        }
        super.preRender(stack, item, model, buffers, vertices, repeat, partial, light, overlay, color);
        if (!mapped() || repeat) return;
        stack.setIdentity();
        // GameRenderer \u628A\u76F8\u673A\u540C\u65F6\u653E\u5728\u5168\u5C40 ModelView \u548C\u5C40\u90E8\u6808\u7684\u9006\u53D8\u6362\u4E2D\u3002\u91CD\u7F6E\u540E\u8865\u56DE\u540E\u8005\u3002
        stack.mulPose(new Matrix4f(RenderSystem.getModelViewMatrix()).invert());
        // \u548C\u9884\u89C8\u4E00\u81F4\uFF1A\u955C\u6846\u5C45\u4E2D\u7B49\u6BD4\u653E\u5165\u7A97\u53E3\u3002\u53EA\u8C03\u5F53\u524D\u7ED8\u5236\u7684\u7126\u8DDD\uFF0C\u591A\u51FA\u7684\u533A\u57DF\u4FDD\u7559\u81EA\u7136\u89C6\u91CE\u3002
        Matrix4f projection = RenderSystem.getProjectionMatrix();
        float zoom = Math.min(${Math.fround(focal / config.aspect)}F / projection.m00(), ${Math.fround(focal)}F / projection.m11());
        stack.scale(zoom, zoom, 1F);
        ${first ? "firstModel = model;\n        firstRoot = null; // \u52A8\u753B\u6C42\u503C\u540E\uFF0C\u518D\u4EE5\u672C\u5E27\u4E3B\u63E1\u70B9\u6821\u51C6\u3002" : "stack.mulPose(view());"}
    }

    /** \u4E24\u79CD\u89C6\u89D2\u5171\u7528\u7684\u6A21\u578B\u5230\u773C\u7A7A\u95F4\u77E9\u9635\uFF0C\u5E73\u79FB\u5DF2\u6362\u7B97\u4E3A\u683C\u3002 */
    private static Matrix4f view() {
        return ${javaMatrix(root)};
    }

    /** \u53EA\u91C7\u6837\u5DF2\u7ED1\u5B9A\u7684\u7269\u7406\u4FA7\uFF1B\u5BBD\u7EC6\u624B\u4F7F\u7528\u5404\u81EA\u7684\u638C\u5FC3\u504F\u79FB\u3002 */
    private static Matrix4f sampledArm(BakedGeoModel model, boolean right, boolean slim) {
${sample2}
    }

    /** {@inheritDoc} \u53EA\u5C4F\u853D\u4EE3\u7406\u76D2\uFF0C\u4FDD\u7559\u672C\u9AA8\u8F68\u9053\u3001\u5B50\u9AA8\u548C\u7269\u54C1\u9012\u5F52\u3002 */
    @Override
    public void renderCubesOfBone(PoseStack stack, GeoBone bone, VertexConsumer vertices, int light, int overlay, int color) {
        if (${proxies}) return;
        super.renderCubesOfBone(stack, bone, vertices, light, overlay, color);
    }

    /** {@inheritDoc} \u7269\u54C1\u63D0\u4EA4\u5B8C\u6210\u540E\u518D\u5207\u6362\u76AE\u80A4\u7F13\u51B2\uFF0C\u590D\u7528\u672C\u5E27\u5DF2\u7ECF\u6C42\u503C\u7684\u9AA8\u67B6\u3002 */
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

    /** \u4ECE\u6839\u5230\u672C\u9AA8\u5404\u5E94\u7528\u4E00\u6B21\u53D8\u6362\uFF0C\u4E0D\u91CD\u590D\u8BA1\u7B97\u63A7\u5236\u5668\u3002 */
    private static boolean applyChain(PoseStack stack, GeoBone bone) {
        GeoBone parent = bone.getParent();
        if (parent != null && (parent.isHidingChildren() || !applyChain(stack, parent))) return false;
        RenderUtil.prepMatrixForBone(stack, bone);
        return true;
    }

    /** \u7236\u94FE\u4E0E\u8F74\u70B9\u5404\u5E94\u7528\u4E00\u6B21\uFF0C\u4FDD\u6301\u539F\u672C\u5DF2\u6C42\u503C\u7684\u9AA8\u59FF\u3002 */
    private static Matrix4f sample(BakedGeoModel model, String name, Matrix4f local) {
        GeoBone bone = model.getBone(name).orElse(null);
        PoseStack chain = new PoseStack();
        if (bone == null || bone.isHidden() || !applyChain(chain, bone)) return null;
        RenderUtil.translateToPivotPoint(chain, bone);
        return chain.last().pose().mul(local);
    }

    /** \u5728\u5F53\u524D\u89C6\u89D2\u7684\u5C40\u90E8\u6808\u4E2D\u63A5\u5165\u5BF9\u5E94\u4FA7\u7684\u539F\u7248\u624B\u81C2\u548C\u8896\u5C42\u3002 */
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
            }` : ""}
        } finally {
            stack.popPose();
        }
    }

    /** \u501F\u7528\u73A9\u5BB6\u90E8\u4EF6\uFF0C\u64A4\u9500\u539F\u80A9\u8F74\u3001\u59FF\u6001\u548C\u7F29\u653E\uFF1B\u5373\u4F7F\u5F02\u5E38\u4E5F\u8FD8\u539F\u5171\u4EAB\u6A21\u578B\u3002 */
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
`;
  }

  // desktop/rig-report.js
  var brief = (names2) => names2.slice(0, 4).join("\u3001") + (names2.length > 4 ? ` \u7B49 ${names2.length} \u6761` : "");
  function constraintLines(groups, rules, clip) {
    if (!rules.length) {
      if (!clip) return [];
      const keyed = groups.filter((g) => {
        const track = clip.animators[g.uuid];
        return track?.rotation?.length || track?.position?.length;
      });
      return keyed.length > 1 ? ['\u591A\u9AA8\u6253\u952E\uFF0C\u672A\u8BBE\u7EA6\u675F\u3002\u82E5\u6709\u6301\u7EED\u8DDF\u968F\u3001\u4F20\u52A8\u6216\u660E\u786E\u6D3B\u52A8\u8FB9\u754C\uFF0C\u4F18\u5148\u7528 bb_call(name="constraint") \u7ED1\u5B9A\uFF0C\u590D\u6838\u6781\u9650\u59FF\u6001\u3002'] : [];
    }
    const names2 = new Map(groups.map((g) => [g.uuid, g.name]));
    const labels = [], overlaps2 = [];
    for (const rule of rules) {
      if (!rule || !Object.hasOwn(constraintLabels, rule.type)) continue;
      const bone = names2.get(rule.bone) ?? "\u7F3A\u5931\u9AA8\u9ABC";
      const axes9 = [...typeof rule.axes === "string" ? rule.axes : "xyz"].filter((axis2) => {
        const i = "xyz".indexOf(axis2);
        return rule.source || rule.min?.[i] != null || rule.max?.[i] != null;
      }).join("").toUpperCase();
      const axisLabel = `${bone} ${constraintLabels[rule.type]} ${axes9}`;
      const source = rule.source && (names2.get(rule.source) ?? "\u7F3A\u5931\u9A71\u52A8\u9AA8");
      labels.push(source ? `${axisLabel}\u2190${source}\xD7${rule.ratio ?? 1}` : axisLabel);
      if (!source || !clip) continue;
      const rotation2 = rule.type === "copy_rotation";
      const keys = clip.animators[rule.bone]?.[rotation2 ? "rotation" : "position"];
      if (!keys?.length) continue;
      const shared = rotation2 ? [...axes9].filter((axis2) => keys.some((k) => Number(k.get?.(axis2.toLowerCase())) !== 0)).join("") : axes9;
      if (shared) overlaps2.push(`${bone} ${rotation2 ? "\u5C40\u90E8\u65CB\u8F6C" : "\u6A21\u578B\u7A7A\u95F4\u4F4D\u7F6E"} ${shared}\u2190${source}`);
    }
    const lines = labels.length ? [`\u7EA6\u675F\uFF1A${brief(labels)}`] : [];
    if (overlaps2.length) lines.push(`\u4ECE\u52A8\u901A\u9053\u4E5F\u6709\u952E\uFF1A${brief(overlaps2)}\u3002\u590D\u5236\u8F74\u7531\u7EA6\u675F\u51B3\u5B9A\uFF0C\u68C0\u67E5\u91CD\u590D\u9A71\u52A8\uFF0C\u4FDD\u7559\u72EC\u7ACB\u8F74\u3002`);
    return lines;
  }
  function rotationChains(joints, clip, driven) {
    const rotates = (node) => node?.uuid && !driven.has(node.uuid) && clip.animators[node.uuid]?.rotation?.length;
    const segment2 = (a, b) => a?.origin && b?.origin && a.origin.some((n, i) => n !== b.origin[i]);
    const chains = [];
    for (const tip of joints) {
      const mid = tip.parent, base = mid?.parent;
      if (!rotates(base) || !rotates(mid) || !segment2(base, mid) || !segment2(mid, tip)) continue;
      chains.push({ base, mid, tip });
    }
    const inner = new Set(chains.map((c) => c.mid));
    return chains.filter((c) => !inner.has(c.tip)).map((c) => `${c.base.name}\u2192${c.mid.name}\u2192${c.tip.name}`);
  }
  function rigReport(project3, clip) {
    const { groups = [], elements = [] } = project3;
    const controls2 = elements.filter((n) => n.type === "null_object" && n.ik_target);
    const rules = Array.isArray(project3[constraintKey]) ? project3[constraintKey] : [];
    const details = constraintLines(groups, rules, clip);
    const status = `\u7EC4\u9AA8\u9ABC ${groups.length} \xB7 \u5DE5\u7A0B\u7EA6\u675F ${rules.length}`;
    if (!clip) {
      const cubes = elements.filter((n) => n.type === "cube");
      const parents = new Set(cubes.map((c) => c.parent).filter((p) => p && p !== "root"));
      const unbound = cubes.filter((c) => !parents.has(c.parent)).length;
      const binding = cubes.length ? ` \xB7 \u65B9\u76D2\u5206\u6302 ${parents.size} \u7EC4\uFF0C\u672A\u6302\u7EC4 ${unbound}` : "";
      return { text: [`${status} \xB7 IK \u76EE\u6807 ${controls2.length}${binding}`, ...details].join("\n") };
    }
    const active = [], idle = [], invalid = [], driven = /* @__PURE__ */ new Set();
    for (const control of controls2) {
      const bones = control.constructor.animator?.getIKChain?.(control)?.bones;
      if (!bones || bones.length < 2) invalid.push(control.name);
      else if (!clip.animators[control.uuid]?.position?.length) idle.push(control.name);
      else {
        active.push(`${control.name}\u2192${bones.at(-1).name}`);
        for (const bone of bones.slice(0, -1)) driven.add(bone.uuid);
      }
    }
    const chains = rotationChains([...groups, ...elements.filter((n) => n.type === "locator")], clip, driven);
    const lines = [`${status} \xB7 \u672C\u7247\u6BB5 IK ${active.length}/${controls2.length}${active.length ? "\uFF1A" + brief(active) : ""}`];
    if (invalid.length) lines.push(`\u65E0\u6548\u9AA8\u94FE\uFF1A${brief(invalid)}\uFF0C\u68C0\u67E5 rig \u7684 source \u548C target\u3002`);
    if (idle.length) lines.push(`\u672C\u7247\u6BB5\u672A\u6253\u4F4D\u7F6E\u952E\uFF1A${brief(idle)}\u3002\u9700\u8981\u7275\u5F15\u65F6\u7528 bb_motion \u5199 controller \u7684 position\uFF0C\u56FA\u5B9A\u76EE\u6807\u4E5F\u8981\u96F6\u504F\u79FB\u952E\u3002`);
    if (chains.length) lines.push(`\u9010\u9AA8\u65CB\u8F6C\uFF1A${brief(chains)}\u3002\u82E5\u9700\u652F\u6491\u3001\u6293\u63E1\u6216\u547D\u4E2D\u843D\u70B9\uFF0C\u7528 bb_call(name="rig") \u8BBE IK \u5E76\u6253 controller.position \u952E\uFF1B\u81EA\u7531\u6446\u52A8\u53EF\u4FDD\u7559 FK\u3002`);
    const preview = !!(controls2.length || rules.length || chains.length);
    return { text: [...lines, ...details].join("\n"), preview, advisory: !!details.length };
  }

  // desktop/cem.js
  var sources = [
    "https://raw.githubusercontent.com/ewanhowell5195/wynem/main/src/assets/json/cem_template_models.json",
    "https://wynem.com/assets/json/cem_template_models.json"
  ];
  var label = (value) => typeof value === "string" ? value.replace(/[^a-zA-Z0-9 ._()-]/g, "").slice(0, 80).trim() : "";
  async function download(fetchData, url) {
    const response = await fetchData(url, { credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(6e3) });
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let bytes = 0, text2 = "";
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4 * 1024 * 1024) {
        await reader.cancel();
        throw Error("\u76EE\u5F55\u8D85\u8FC7 4 MiB");
      }
      text2 += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text2 + decoder.decode());
  }
  async function catalog(fetchData) {
    const failures = [];
    for (const url of sources) {
      try {
        const { version: version2, categories, models } = await download(fetchData, url);
        const index2 = /* @__PURE__ */ new Map();
        for (const category of categories) {
          if (category.type) continue;
          for (const base of category.entities) {
            if (base.type) continue;
            for (const entry of [base, ...base.variants ?? []]) {
              const id2 = entry.id, key = entry.model ?? base.model ?? base.id;
              if (!id2 || label(id2) !== id2 || index2.has(id2) || !Object.hasOwn(models, key)) continue;
              const model = models[key]?.model;
              if (typeof model === "string") index2.set(id2, { id: id2, category: label(category.name), name: label(entry.name), model });
            }
          }
        }
        if (!index2.size) throw Error("\u7A7A\u76EE\u5F55");
        return { index: index2, source: `CEM Template Loader \xB7 Models v${label(version2)} \xB7 ${url}` };
      } catch (e) {
        failures.push(e instanceof SyntaxError ? "\u65E0\u6548 JSON" : e.message);
      }
    }
    throw Error(`CEM \u76EE\u5F55\u4E0D\u53EF\u7528\uFF1A${failures.join("\uFF1B")}`);
  }
  function diagram(parts) {
    if (!globalThis.document || !globalThis.THREE) return;
    const bounds5 = new THREE.Box3(), frames2 = [];
    for (const { lo, hi, matrix, pivot } of parts) {
      bounds5.expandByPoint(pivot);
      if (!matrix || !lo.every(Number.isFinite)) continue;
      const box2 = new THREE.Box3(new THREE.Vector3(...lo), new THREE.Vector3(...hi)).applyMatrix4(matrix);
      bounds5.union(box2);
      frames2.push(box2);
    }
    const size2 = bounds5.getSize(new THREE.Vector3()), center = bounds5.getCenter(new THREE.Vector3());
    const extent = Math.max(size2.x, size2.y, size2.z);
    if (!Number.isFinite(extent) || !extent) return;
    const canvas = document.createElement("canvas");
    canvas.width = 760;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#18222f";
    ctx.fillRect(0, 0, 760, 420);
    ctx.font = "15px sans-serif";
    ctx.textAlign = "center";
    for (const [axis2, x, title] of [["x", 190, "\u6B63\u89C6 \xB7 XY"], ["z", 570, "\u4FA7\u89C6 \xB7 ZY"]]) {
      ctx.fillStyle = "#e5edf6";
      ctx.fillText(title, x, 29);
      const px = (n) => Math.round(n / extent * 80) * 4;
      for (const [i, box2] of frames2.entries()) {
        const hue = i * 137 % 360;
        const rect = [x + px(box2.min[axis2] - center[axis2]), 220 - px(box2.max.y - center.y), Math.max(2, px(box2.max[axis2] - box2.min[axis2])), Math.max(2, px(box2.max.y - box2.min.y))];
        ctx.fillStyle = `hsla(${hue},70%,60%,.24)`;
        ctx.fillRect(...rect);
        ctx.strokeStyle = `hsl(${hue},75%,74%)`;
        ctx.strokeRect(...rect);
      }
      ctx.fillStyle = "#ffdd69";
      ctx.strokeStyle = "#18222f";
      ctx.lineWidth = 1.5;
      for (const { pivot } of parts) {
        ctx.beginPath();
        ctx.arc(x + px(pivot[axis2] - center[axis2]), 220 - px(pivot.y - center.y), 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    return canvas.toDataURL("image/png").slice("data:image/png;base64,".length);
  }
  function partsOf(entry) {
    let model;
    try {
      model = JSON.parse(entry.model);
    } catch {
      throw Error("CEM \u6A21\u578B JSON \u65E0\u6548");
    }
    if (!Array.isArray(model?.models)) throw Error("\u7F3A\u5C11 CEM \u90E8\u4EF6\u5217\u8868");
    const parts = [];
    let longest = 0;
    function visit(node, parent, depth) {
      if (depth > 32 || parts.length >= 4096) throw Error("CEM \u5C42\u7EA7\u6216\u90E8\u4EF6\u6570\u5F02\u5E38");
      const name = label(node.id) || label(node.part) || `part_${parts.length + 1}`;
      const boxes = node.boxes ?? [], uv = /* @__PURE__ */ new Set();
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      for (const box2 of boxes) {
        const c = box2.coordinates;
        if (!Array.isArray(c) || c.length !== 6 || !c.every(Number.isFinite)) throw Error("CEM \u5C3A\u5BF8\u65E0\u6548");
        for (let i = 0; i < 3; i++) {
          lo[i] = Math.min(lo[i], c[i], c[i] + c[i + 3]);
          hi[i] = Math.max(hi[i], c[i], c[i] + c[i + 3]);
        }
        if (Array.isArray(box2.textureOffset)) uv.add("\u76D2\u5F0F");
        if (Object.keys(box2).some((k) => /^uv(East|West|Up|Down|North|South)$/.test(k))) uv.add("\u9010\u9762");
      }
      const span = boxes.length ? hi.map((end, i) => end - lo[i]) : null;
      if (span) longest = Math.max(longest, ...span);
      const rotation2 = node.rotate ?? [0, 0, 0];
      if (!Array.isArray(rotation2) || rotation2.length !== 3 || !rotation2.every(Number.isFinite)) throw Error("CEM \u65CB\u8F6C\u65E0\u6548");
      const mirror = label(node.mirrorTexture);
      const part = { name, parent: parent?.name, lo, hi, span, rotation: rotation2.map((a) => Math.round(a / 5) * 5), count: boxes.length, uv: [...uv].join("/") + (mirror ? ` \u955C\u50CF${mirror}` : "") };
      if (globalThis.THREE && globalThis.document) {
        const t = node.translate ?? [0, 0, 0];
        if (!Array.isArray(t) || t.length !== 3 || !t.every(Number.isFinite)) throw Error("CEM \u4F4D\u79FB\u65E0\u6548");
        const turn = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rotation2.map((a) => a * Math.PI / 180), "ZYX"));
        const shift2 = (sign) => new THREE.Matrix4().makeTranslation(...t.map((v) => sign * v));
        part.matrix = parent ? parent.matrix.clone().multiply(shift2(1)).multiply(turn) : shift2(-1).multiply(turn).multiply(shift2(1));
        part.pivot = (parent ? new THREE.Vector3() : new THREE.Vector3(...t).negate()).applyMatrix4(part.matrix);
      }
      parts.push(part);
      for (const child of node.submodels ?? []) visit(child, part, depth + 1);
      if (node.submodel) visit(node.submodel, part, depth + 1);
    }
    for (const part of model.models) visit(part, "", 0);
    const size2 = model.textureSize;
    const atlas = Array.isArray(size2) && size2.length === 2 && size2.every(Number.isFinite) ? size2.join("\xD7") : "\u672A\u6807\u660E";
    const rows = parts.map(({ name, parent, span, rotation: rotation2, count, uv }) => {
      const ratio = span && longest ? span.map((x) => Math.round(100 * x / longest)).join(":") : "\u2014";
      return `${parent ? parent + " \u2192 " : ""}${name} \xB7 ${count}\u76D2 \xB7 ${ratio} \xB7 ${rotation2.join("/")}\xB0 \xB7 ${uv || "\u2014"}`;
    });
    return { rows, image: diagram(parts), header: `${entry.id} \xB7 ${entry.category} \xB7 UV ${atlas}
\u5404\u90E8\u4EF6\u81EA\u8EAB\u5C40\u90E8\u5305\u56F4\u76D2 XYZ\uFF08\u4E0D\u542B\u5B50\u4EF6\uFF0C\u5168\u4F53\u6700\u957F\u8FB9\u5F52\u4E00\u4E3A100\uFF09\xB7 CEM \u9759\u6001 rotate XYZ \u7EA6\u503C \xB7 UV \u7C7B\u578B` };
  }
  function createCemReader(fetchData = (...args) => fetch(...args)) {
    let pending;
    return async ({ query = "", id: id2 = "", offset = 0, limit = 20 } = {}) => {
      if (typeof query !== "string" || typeof id2 !== "string" || query.trim() && id2.trim()) throw Error("query \u4E0E id \u8BF7\u62E9\u4E00\u4F20\u5165\u5B57\u7B26\u4E32");
      if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isInteger(limit) || limit < 1 || limit > 40) throw Error("offset \u9700\u4E3A\u975E\u8D1F\u6574\u6570\uFF0Climit \u4E3A 1\u201340 \u6574\u6570");
      pending ??= catalog(fetchData).catch((error) => {
        pending = void 0;
        throw error;
      });
      const { index: index2, source } = await pending;
      let header, rows, image;
      if (id2.trim()) {
        const entry = index2.get(id2.trim().toLowerCase());
        if (!entry) throw Error("\u672A\u627E\u5230 CEM \u6807\u8BC6\uFF0C\u8BF7\u5148\u7528 query \u68C0\u7D22");
        ({ header, rows, image } = partsOf(entry));
        if (image) header += "\n\u9759\u6001\u90E8\u4EF6\u5305\u56F4\u6846\u793A\u610F\uFF0C\u9EC4\u70B9\u4E3A\u8F74\u5FC3\uFF0C\u4E0D\u542B\u52A8\u753B\u4E0E\u81A8\u80C0\u3002";
      } else {
        const normalize4 = (s) => s.toLowerCase().replace(/[_ -]+/g, " ");
        const needle = normalize4(query.trim());
        header = "\u6309 id \u67E5\u770B\u7ED3\u6784\u3001\u6BD4\u4F8B\u3001\u9759\u6001\u59FF\u6001\u4E0E UV \u6982\u51B5";
        rows = [...index2.values()].filter((x) => [x.id, x.name, x.category].some((s) => normalize4(s).includes(needle))).map((x) => `${x.id} \xB7 ${x.category}${x.name ? " \xB7 " + x.name : ""}`);
      }
      const next = offset + limit < rows.length ? ` \xB7 nextOffset=${offset + limit}` : "";
      return { text: [source, header, `\u5171 ${rows.length} \u9879${next}`, ...rows.slice(offset, offset + limit)].join("\n"), ...image && { image, mimeType: "image/png" } };
    };
  }

  // desktop/project-save.js
  function filename(name) {
    const stem = Array.from(name.replace(/\.bbmodel$/i, "").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim()).slice(0, 48).join("").replace(/[. ]+$/, "");
    return !stem || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(stem) ? `_${stem || "project"}` : stem;
  }
  function projectSaves(fs, dir) {
    const folder = (p) => `${dir}/drafts/${p.uuid}`;
    const draft = (p, path2) => !!path2 && path2.startsWith(folder(p) + "/");
    function create(p, name, suffix, data, encoding) {
      const base = `${folder(p)}/${filename(name)}`;
      fs.mkdirSync(folder(p), { recursive: true, mode: 448 });
      for (let i = 0; ; i++) {
        const path2 = base + (i ? `-${i}` : "") + suffix;
        try {
          fs.writeFileSync(path2, data, { flag: "wx", mode: 384, encoding });
          return path2;
        } catch (error) {
          if (error.code !== "EEXIST") throw error;
        }
      }
    }
    function assets(p) {
      for (const texture of p.textures ?? []) {
        if (texture.path || !texture.internal || !texture.getDataURL) continue;
        const png = texture.getDataURL().match(/^data:image\/png;base64,(.+)$/);
        if (!png) continue;
        texture.path = create(p, texture.name.replace(/\.png$/i, ""), ".png", png[1], "base64");
        texture.saved = true;
      }
      const codec = p.format.animation_codec;
      if (!p.format.animation_files || !p.animations?.length || !codec?.multiple_per_file || !codec.compileFile) return;
      const clips = p.animations.filter((clip) => !clip.path);
      if (!clips.length) return;
      const existing = p.animations.find((clip) => draft(p, clip.path) && fs.existsSync(clip.path));
      let path2 = existing?.path;
      if (!path2) {
        const data = codec.compileFile(clips);
        path2 = create(p, p.name, ".animation.json", typeof data === "string" ? data : JSON.stringify(data, null, 2));
      }
      for (const clip of clips) {
        clip.path = path2;
        clip.saved = !existing;
        if (clip.saved) clip.saved_name = clip.name;
      }
    }
    function prepare4(p, content, fresh = false) {
      if (!p.save_path) {
        p.save_path = create(p, p.name, ".bbmodel", content);
        if (fresh) p.saved = true;
      }
      if (p === Project) assets(p);
    }
    return { prepare: prepare4, draft };
  }

  // desktop/audit.js
  var FACE_AXES = [
    { name: "-X", axis: 0, sign: -1, face: "west" },
    { name: "+X", axis: 0, sign: 1, face: "east" },
    { name: "-Y", axis: 1, sign: -1, face: "down" },
    { name: "+Y", axis: 1, sign: 1, face: "up" },
    { name: "-Z", axis: 2, sign: -1, face: "north" },
    { name: "+Z", axis: 2, sign: 1, face: "south" }
  ];
  var EPSILON = 1e-8;
  var relief = '\u88C5\u9970\u5C42\u91CD\u9762\uFF1A\u5148\u7528 bb_inspect(section="elements") \u67E5\u539F\u503C\u3002\u6574\u4F53\u5916\u51F8\u6216\u5185\u6536\u5C06 inflate \u9010\u5C42\u52A0\u6216\u51CF 0.0001\uFF1B\u5355\u9762\u53EA\u8C03\u5BF9\u5E94\u7684 from \u6216 to\u3002\u591A\u89D2\u5EA6\u590D\u67E5\u95EA\u70C1\u3002';
  var auditHelp = `bb_audit({near: 0.01}) \u68C0\u67E5\u9759\u6001\u65B9\u76D2\uFF0C\u8BA1\u5165\u81EA\u8EAB\u548C\u7EC4\u65CB\u8F6C\u3002\u5E73\u884C\u9762\u6295\u5F71\u91CD\u53E0\u9762\u79EF > 0 \u4E14\u95F4\u8DDD \u2264 near \u65F6\uFF0C\u6309\u91CD\u5408\u9762\u3001\u8FD1\u9762\u3001\u53CD\u5411\u9762\u8BA1\u6570\u3002\u4F53\u79EF\u76F8\u4EA4\u5019\u9009\u542B\u659C\u7A7F\u548C\u6709\u610F\u642D\u63A5\u3002
\u5185\u85CF\u8BA1\u5165\u539F\u59CB\u603B\u6570\u3002\u906E\u6321\u76D2\u987B\u540C\u7236\u7EC4\u3001\u53EF\u89C1\u3001\u5C01\u95ED\u4E14\u4E0D\u900F\u660E\u3002\u65E0\u7EB9\u7406\u7070\u6A21\u6309\u4E0D\u900F\u660E\u5904\u7406\uFF1B\u900F\u660E\u6216\u65E0\u6CD5\u6838\u5B9E\u7684\u8D34\u56FE\u4E0D\u4F5C\u906E\u6321\u3002
${relief} \u52A8\u753B\u3001\u7F51\u683C\u3001\u53CC\u9762\u6216\u81EA\u5B9A\u4E49\u6750\u8D28\u53E6\u67E5\u5B9E\u9645\u6E32\u67D3\u6548\u679C\u3002`;
  function vector3(value, fallback, label5) {
    const result = value ?? fallback;
    if (!Array.isArray(result) || result.length !== 3 || result.some((part) => typeof part !== "number" || !Number.isFinite(part))) {
      throw new Error(`${label5} \u9700\u4E3A [x,y,z]\uFF0C\u5404\u9879\u4E3A\u6709\u9650\u6570\u503C\u3002`);
    }
    return result;
  }
  function add(a, b) {
    return a.map((value, index2) => value + b[index2]);
  }
  function subtract(a, b) {
    return a.map((value, index2) => value - b[index2]);
  }
  function scale(a, amount) {
    return a.map((value) => value * amount);
  }
  function dot(a, b) {
    return a.reduce((sum, value, index2) => sum + value * b[index2], 0);
  }
  function length(a) {
    return Math.sqrt(dot(a, a));
  }
  function normalize2(a) {
    const size2 = length(a);
    return size2 <= EPSILON ? [0, 0, 0] : scale(a, 1 / size2);
  }
  function rotate(value, degrees2) {
    const [x, y, z] = degrees2.map((angle) => angle * Math.PI / 180);
    const sx = Math.sin(x), cx = Math.cos(x), sy = Math.sin(y), cy = Math.cos(y), sz = Math.sin(z), cz = Math.cos(z);
    const afterX = [value[0], cx * value[1] - sx * value[2], sx * value[1] + cx * value[2]];
    const afterY = [cy * afterX[0] + sy * afterX[2], afterX[1], -sy * afterX[0] + cy * afterX[2]];
    return [cz * afterY[0] - sz * afterY[1], sz * afterY[0] + cz * afterY[1], afterY[2]];
  }
  function applyGroup(point4, group) {
    const pivot = vector3(group.origin, [0, 0, 0], `\u7EC4 ${group.name ?? ""} origin`);
    return add(pivot, rotate(subtract(point4, pivot), vector3(group.rotation, [0, 0, 0], `\u7EC4 ${group.name ?? ""} rotation`)));
  }
  function faceCorners(box2, face2) {
    const origin = add(box2.center, scale(box2.axes[face2.axis], box2.half[face2.axis] * face2.sign));
    const [a, b] = [0, 1, 2].filter((axis2) => axis2 !== face2.axis).map((axis2) => scale(box2.axes[axis2], box2.half[axis2]));
    return [add(add(origin, a), b), add(subtract(origin, a), b), subtract(subtract(origin, a), b), add(subtract(origin, b), a)];
  }
  function project2(point4, origin, basisA, basisB) {
    const relative = subtract(point4, origin);
    return [dot(relative, basisA), dot(relative, basisB)];
  }
  function signedArea(polygon2) {
    return polygon2.reduce((sum, point4, index2) => {
      const next = polygon2[(index2 + 1) % polygon2.length];
      return sum + point4[0] * next[1] - point4[1] * next[0];
    }, 0) / 2;
  }
  function clipPolygon(subject, clip) {
    let output = subject;
    const orientation = Math.sign(signedArea(clip)) || 1;
    for (let edge = 0; edge < clip.length && output.length; edge += 1) {
      const start = clip[edge], end = clip[(edge + 1) % clip.length];
      const inside = (point4) => orientation * ((end[0] - start[0]) * (point4[1] - start[1]) - (end[1] - start[1]) * (point4[0] - start[0])) >= -EPSILON;
      const intersect = (from, to) => {
        const dx = to[0] - from[0], dy = to[1] - from[1], ex = end[0] - start[0], ey = end[1] - start[1];
        const denominator = dx * ey - dy * ex;
        if (Math.abs(denominator) <= EPSILON) return to;
        const amount = ((start[0] - from[0]) * ey - (start[1] - from[1]) * ex) / denominator;
        return [from[0] + amount * dx, from[1] + amount * dy];
      };
      const input = output;
      output = [];
      let previous = input.at(-1);
      for (const current of input) {
        const currentInside = inside(current), previousInside = inside(previous);
        if (currentInside) {
          if (!previousInside) output.push(intersect(previous, current));
          output.push(current);
        } else if (previousInside) output.push(intersect(previous, current));
        previous = current;
      }
    }
    return output;
  }
  function visible(item) {
    return item.visibility !== false && item.visible !== false && item.export !== false;
  }
  function solid(item) {
    return visible(item) && !item.transparent && (item.opacity === void 0 || item.opacity === 1);
  }
  function opaqueFace(face2, cache) {
    if (!solid(face2) || face2.enabled === false || face2.cullface || face2.texture === null) return false;
    try {
      const texture = face2.getTexture?.() || face2.texture;
      if (texture === false || texture === void 0) return true;
      if (!texture || typeof texture !== "object" || !solid(texture)) return false;
      if (cache.has(texture)) return cache.get(texture);
      cache.set(texture, false);
      const { width, height } = texture.canvas;
      if (!(width > 0 && height > 0) || width * height > 4096 ** 2) return false;
      const { data } = texture.ctx.getImageData(0, 0, width, height);
      if (data.length !== width * height * 4) return false;
      for (let i = 3; i < data.length; i += 4) if (data[i] !== 255) return false;
      cache.set(texture, true);
      return true;
    } catch {
      return false;
    }
  }
  function collectBoxes(elements, firstGenerated = 0, boundsOnly = false) {
    const cubes = elements.filter((element) => element.type === "cube");
    const oldCount = elements.slice(0, firstGenerated).filter((element) => element.type === "cube").length;
    const opacity = /* @__PURE__ */ new Map();
    const notes = [];
    if (elements.length !== cubes.length) notes.push(`\u8DF3\u8FC7 ${elements.length - cubes.length} \u4E2A\u975E\u65B9\u76D2\u5143\u7D20\u3002`);
    const groupPath = (parent) => {
      const path2 = [];
      let current = parent;
      while (current && current !== "root") {
        if (typeof current === "string" || path2.includes(current)) throw new Error(`\u68C0\u67E5\u5927\u7EB2 parent\uFF1A${typeof current === "string" ? `\u65E0\u6CD5\u89E3\u6790\u7236\u7EA7 ${current}` : `\u7EC4 ${current.name ?? "\u672A\u547D\u540D"} \u5FAA\u73AF\u5F15\u7528`}\u3002`);
        if (current.type !== "group" && current.constructor?.name !== "Group") notes.push("\u975E\u6807\u51C6\u7236\u8282\u70B9\u6309\u7EC4\u53D8\u6362\u4F30\u7B97\u3002");
        path2.push(current);
        current = current.parent;
      }
      return path2;
    };
    return {
      boxes: cubes.map((cube3, index2) => {
        const name = cube3.name || `\u65B9\u76D2 ${index2 + 1}`;
        const from = vector3(cube3.from, null, `${name} from`), to = vector3(cube3.to, null, `${name} to`);
        if (from.some((value, axis2) => to[axis2] < value)) throw new Error(`${name} \u5404\u8F74\u9700\u6EE1\u8DB3 from \u2264 to\u3002`);
        const origin = vector3(cube3.origin, [0, 0, 0], `${name} origin`);
        const rotation2 = vector3(cube3.rotation, [0, 0, 0], `${name} rotation`);
        const half = from.map((value, axis2) => (to[axis2] - value) / 2 + (cube3.inflate ?? 0));
        if (half.some((value) => !Number.isFinite(value) || value < 0)) throw new Error(`${name} \u5404\u8F74\u5C3A\u5BF8 to - from + 2 \xD7 inflate \u9700\u4E3A\u975E\u8D1F\u6709\u9650\u6570\u503C\u3002`);
        let center = from.map((value, axis2) => (value + to[axis2]) / 2);
        let axes9 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
        center = add(origin, rotate(subtract(center, origin), rotation2));
        axes9 = axes9.map((axis2) => rotate(axis2, rotation2));
        const groups = groupPath(cube3.parent);
        const scaled = cube3.rescale || cube3.stretch?.some((value) => value !== 1);
        let reliable = !scaled;
        for (const group of groups) {
          center = applyGroup(center, group);
          const groupRotation = vector3(group.rotation, [0, 0, 0], `\u7EC4 ${group.name ?? ""} rotation`);
          axes9 = axes9.map((axis2) => rotate(axis2, groupRotation));
          if (group.type !== "group" && group.constructor?.name !== "Group") reliable = false;
          if (group.scale && group.scale.some((value) => value !== 1)) {
            reliable = false;
            notes.push(`\u672A\u8BA1\u5165\u7EC4\u201C${group.name ?? "\u672A\u547D\u540D"}\u201D\u7684 scale\u3002`);
          }
        }
        axes9 = axes9.map(normalize2);
        if (scaled) notes.push(`\u672A\u8BA1\u5165 ${name} \u7684 rescale \u6216 stretch\u3002`);
        if (half.some((value) => value <= EPSILON)) notes.push(`${name} \u6309\u96F6\u539A\u5EA6\u5904\u7406\uFF0C\u4EC5\u67E5\u6709\u9762\u79EF\u7684\u9762\u3002`);
        const extent = center.map((_, i) => axes9.reduce((sum, axis2, j) => sum + Math.abs(axis2[i]) * half[j], 0));
        const box2 = {
          name: `${name}#${cube3.uuid ?? index2 + 1}`,
          center,
          axes: axes9,
          half,
          extent,
          parent: cube3.parent ?? "root",
          reliable,
          generated: index2 >= oldCount
        };
        if (boundsOnly) return { cube: cube3, min: center.map((v, i) => v - extent[i]), max: center.map((v, i) => v + extent[i]) };
        box2.surfaces = FACE_AXES.filter(({ axis: axis2, face: face2 }) => cube3.faces?.[face2] && cube3.faces[face2].texture !== null && half.every((size2, i) => axis2 === i || size2 > EPSILON)).map((face2) => ({ ...face2, corners: faceCorners(box2, face2), normal: scale(axes9[face2.axis], face2.sign) }));
        box2.opaque = reliable && solid(cube3) && groups.every(solid) && box2.surfaces.length === 6 && box2.surfaces.every(({ face: face2 }) => opaqueFace(cube3.faces[face2], opacity));
        return box2;
      }),
      notes: [...new Set(notes)]
    };
  }
  function staticBounds(cubes) {
    return collectBoxes(cubes, 0, true);
  }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function radius(box2, axis2) {
    return box2.axes.reduce((sum, direction2, i) => sum + Math.abs(dot(direction2, axis2)) * box2.half[i], 0);
  }
  function intersects(a, b) {
    if (a.half.some((h) => h <= EPSILON) || b.half.some((h) => h <= EPSILON)) return false;
    const delta = subtract(a.center, b.center);
    const separated = (axis2) => Math.abs(dot(delta, axis2)) >= radius(a, axis2) + radius(b, axis2) - EPSILON;
    if (a.axes.some(separated) || b.axes.some(separated)) return false;
    for (const u of a.axes) for (const v of b.axes) {
      const axis2 = cross(u, v), size2 = length(axis2);
      if (size2 > EPSILON && separated(scale(axis2, 1 / size2))) return false;
    }
    return true;
  }
  function contains(outer, inner) {
    const delta = subtract(inner.center, outer.center);
    return outer.axes.every((axis2, i) => Math.abs(dot(axis2, delta)) + radius(inner, axis2) < outer.half[i] - EPSILON);
  }
  function internalVolume(a, b, blockers) {
    if (a.parent !== b.parent || !a.reliable || !b.reliable) return false;
    if (a.opaque && contains(a, b) || b.opaque && contains(b, a)) return true;
    if (!blockers.length || blockers.length === 1 && blockers[0] === b) return false;
    const min = a.center.map((x, i) => Math.max(x - a.extent[i], b.center[i] - b.extent[i]));
    const max = a.center.map((x, i) => Math.min(x + a.extent[i], b.center[i] + b.extent[i]));
    const bound = { center: scale(add(min, max), 0.5), half: scale(subtract(max, min), 0.5), axes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
    return blockers.some((box2) => box2 !== b && box2.extent[0] > bound.half[0] + EPSILON && (contains(box2, bound) || contains(box2, a) || contains(box2, b)));
  }
  function subtractCover(polygon2, planes, remaining) {
    const start = remaining.length;
    let inside = polygon2;
    for (const [u, v, offset] of planes) {
      const distance3 = (p) => u * p[0] + v * p[1] - offset;
      const next = [], outside = [];
      let previous = inside.at(-1), d = distance3(previous);
      for (const point4 of inside) {
        const t = distance3(point4);
        if (d < 0 !== t < 0) {
          const cut = add(previous, scale(subtract(point4, previous), d / (d - t)));
          next.push(cut);
          outside.push(cut);
        }
        if (t < 0) next.push(point4);
        else outside.push(point4);
        previous = point4;
        d = t;
      }
      if (!next.length) {
        remaining.length = start;
        remaining.push(polygon2);
        return;
      }
      if (outside.length >= 3 && signedArea(outside) !== 0) remaining.push(outside);
      inside = next;
    }
  }
  function uncoveredArea(polygon2, area2, blockers, right, face2, basisA, basisB, shift2) {
    const origin = face2.corners[0];
    face2.blockers ??= blockers.filter((box2) => Math.abs(dot(face2.normal, subtract(origin, box2.center))) < radius(box2, face2.normal) - EPSILON);
    if (!face2.blockers.length) return area2;
    let patches = [polygon2];
    for (const box2 of face2.blockers) {
      if (box2 === right) continue;
      const delta = subtract(origin, box2.center);
      const planes = FACE_AXES.map(({ axis: axis2, sign }) => {
        const normal = scale(box2.axes[axis2], sign);
        return [
          dot(normal, basisA),
          dot(normal, basisB),
          box2.half[axis2] - EPSILON - dot(normal, delta) - Math.max(0, dot(normal, shift2))
        ];
      });
      const remaining = [];
      for (const patch of patches) {
        subtractCover(patch, planes, remaining);
        if (remaining.length > 128) return area2;
      }
      if (!remaining.length) return 0;
      patches = remaining;
    }
    return patches.reduce((sum, patch) => sum + Math.abs(signedArea(patch)), 0);
  }
  function findingsFor(boxes, near, limit) {
    const raw = { \u91CD\u5408\u9762: 0, \u8FD1\u9762: 0, \u53CD\u5411\u9762: 0 };
    const shown = [], crossings = [], external = [];
    const stats = { coplanar: 0, internalCoplanar: 0, near: 0, hidden: 0, intersections: 0 };
    const priority = { \u53CD\u5411\u9762: 2, \u91CD\u5408\u9762: 0, \u8FD1\u9762: 1 };
    const compare3 = (a, b) => Number(a.hidden) - Number(b.hidden) || priority[a.kind] - priority[b.kind] || b.area - a.area;
    boxes.sort((a, b) => a.center[0] - a.extent[0] - (b.center[0] - b.extent[0]));
    const active = /* @__PURE__ */ new Set();
    for (let i = 0; i < boxes.length; i += 1) {
      const left = boxes[i];
      const min = left.center[0] - left.extent[0] - near - EPSILON;
      const max = left.center[0] + left.extent[0] + near + EPSILON;
      if (!left.generated) {
        active.add(left);
        continue;
      }
      const neighbors = [];
      const close = (b) => left.center.every((v, k) => Math.abs(v - b.center[k]) <= left.extent[k] + b.extent[k] + near + EPSILON);
      for (const box2 of active) {
        if (box2.center[0] + box2.extent[0] < min) active.delete(box2);
        else if (close(box2)) neighbors.push(box2);
      }
      const previous = neighbors.length;
      active.add(left);
      for (let j = i + 1; j < boxes.length; j++) {
        const box2 = boxes[j];
        if (box2.center[0] - box2.extent[0] > max) break;
        if (close(box2)) neighbors.push(box2);
      }
      const blockers = neighbors.filter((b) => b.opaque && b.parent === left.parent && left.reliable);
      for (const [index2, right] of neighbors.entries()) {
        if (index2 < previous && right.generated) continue;
        if (intersects(left, right) && !internalVolume(left, right, blockers)) {
          stats.intersections++;
          const list4 = right.generated ? crossings : external;
          if (list4.length < limit) list4.push(`${left.name} \u2194 ${right.name}`);
        }
        const canClip = right.reliable && right.parent === left.parent && blockers.length > 0;
        for (const leftFace of left.surfaces) for (const rightFace of right.surfaces) {
          const normal = leftFace.normal;
          const alignment = dot(normal, rightFace.normal);
          if (Math.abs(alignment) < 1 - 1e-10) continue;
          const origin = leftFace.corners[0];
          const offset = dot(normal, subtract(rightFace.corners[0], origin));
          const separation2 = Math.abs(offset);
          if (separation2 > near + EPSILON) continue;
          const basisA = left.axes[(leftFace.axis + 1) % 3], basisB = left.axes[(leftFace.axis + 2) % 3];
          const project3 = (point4) => project2(point4, origin, basisA, basisB);
          leftFace.polygon ??= leftFace.corners.map(project3);
          const overlap2 = clipPolygon(leftFace.polygon, rightFace.corners.map(project3));
          const area2 = Math.abs(signedArea(overlap2));
          if (area2 <= EPSILON) continue;
          const kind = alignment < 0 ? "\u53CD\u5411\u9762" : separation2 <= EPSILON ? "\u91CD\u5408\u9762" : "\u8FD1\u9762";
          raw[kind]++;
          const uncovered = canClip && length(cross(normal, rightFace.normal)) <= Number.EPSILON * 32 ? uncoveredArea(overlap2, area2, blockers, right, leftFace, basisA, basisB, scale(normal, offset)) : area2;
          const hidden = uncovered === 0;
          if (alignment > 0) {
            if (hidden) stats.hidden++;
            else if (kind === "\u91CD\u5408\u9762") {
              stats.coplanar++;
              if (left.generated && right.generated) stats.internalCoplanar++;
            } else stats.near++;
          }
          const finding = { kind, left, right, leftFace, rightFace, separation: separation2, area: area2, uncovered, hidden };
          if (shown.length < limit || compare3(finding, shown.at(-1)) < 0) {
            shown.push(finding);
            shown.sort(compare3);
            if (shown.length > limit) shown.pop();
          }
        }
      }
    }
    return { raw, shown, crossings: external.concat(crossings).slice(0, limit), stats };
  }
  function pair({ left, right, leftFace, rightFace }) {
    return `${left.name} ${leftFace.name} \u2194 ${right.name} ${rightFace.name}`;
  }
  function inspectContacts(elements, near = 0.01, firstGenerated = 0) {
    if (!Number.isFinite(near) || near < 0 || near > 1) throw new Error("near \u5FC5\u987B\u662F 0 \u5230 1 \u4E4B\u95F4\u7684\u6709\u9650\u6570\u503C\u3002");
    if (!Number.isInteger(firstGenerated) || firstGenerated < 0 || firstGenerated > elements.length) throw new Error(`\u8D77\u59CB\u7D22\u5F15 firstGenerated \u9700\u4E3A 0 \u5230 ${elements.length} \u7684\u6574\u6570\u3002`);
    const { boxes } = collectBoxes(elements, firstGenerated);
    const { stats, shown, crossings } = findingsFor(boxes, near, 5);
    const examples = shown.filter((f) => !f.hidden && f.kind !== "\u53CD\u5411\u9762").map((f) => `${f.kind}\uFF1A${pair(f)}`);
    return { ...stats, examples: examples.concat(crossings.map((msg) => `\u76F8\u4EA4\u5019\u9009\uFF1A${msg}`)).slice(0, 5).map((s) => s.slice(0, 160)) };
  }
  function audit(args = {}) {
    const near = args.near ?? 0.01, maxFindings = args.maxFindings ?? 20;
    if (typeof near !== "number" || !Number.isFinite(near) || near < 0.01 || near > 1) throw new Error("near \u5FC5\u987B\u662F 0.01 \u5230 1 \u4E4B\u95F4\u7684\u6709\u9650\u6570\u503C\u3002");
    if (!Number.isInteger(maxFindings) || maxFindings < 1 || maxFindings > 100) throw new Error("maxFindings \u5FC5\u987B\u662F 1 \u5230 100 \u7684\u6574\u6570\u3002");
    const project3 = typeof Project === "undefined" ? null : Project;
    if (!project3 || !Array.isArray(project3.elements)) throw new Error("\u8BF7\u5728 Blockbench \u6253\u5F00\u6216\u9009\u4E2D\u5F85\u68C0\u67E5\u7684\u5DE5\u7A0B\u3002");
    const { boxes, notes } = collectBoxes(project3.elements);
    if (!boxes.length) throw new Error('\u5F53\u524D\u5DE5\u7A0B\u6CA1\u6709\u65B9\u76D2\uFF08type="cube"\uFF09\u3002');
    const { raw, shown, stats, crossings } = findingsFor(boxes, near, maxFindings);
    const total = raw.\u91CD\u5408\u9762 + raw.\u8FD1\u9762 + raw.\u53CD\u5411\u9762;
    const lines = [`${project3.name || "\u672A\u547D\u540D"} \xB7 \u9759\u6001 ${boxes.length} \u76D2 \xB7 near=${near} \xB7 \u91CD\u5408\u9762 ${raw.\u91CD\u5408\u9762}\uFF0C\u8FD1\u9762 ${raw.\u8FD1\u9762}\uFF0C\u53CD\u5411\u9762 ${raw.\u53CD\u5411\u9762}${raw.\u53CD\u5411\u9762 ? "\uFF08\u53E6\u67E5\u5254\u9664\uFF09" : ""}\u3002`];
    if (raw.\u91CD\u5408\u9762 || raw.\u8FD1\u9762) lines.push(`\u540C\u5411\u9762\uFF1A\u5B8C\u5168\u5185\u85CF ${stats.hidden}\uFF0C\u5F85\u6838\u91CD\u5408 ${stats.coplanar}\u3001\u8FD1\u9762 ${stats.near}\u3002`);
    if (shown.length) lines.push(...shown.map((f) => {
      const status = f.hidden ? "\u5B8C\u5168\u5185\u85CF" : f.uncovered < f.area - EPSILON ? `\u90E8\u5206\u906E\u6321\uFF0C\u672A\u906E\u9762\u79EF ${Number(f.uncovered.toFixed(5))}` : "\u5F85\u6838";
      return `- ${f.kind}\uFF1A${pair(f)}\uFF1B\u95F4\u8DDD ${Number(f.separation.toFixed(5))}\uFF0C\u91CD\u53E0\u9762\u79EF ${Number(f.area.toFixed(5))}\uFF0C${status}\u3002`;
    }));
    if (total > shown.length) lines.push(`\u7701\u7565 ${total - shown.length} \u6761\u9762\u660E\u7EC6\uFF08maxFindings=${maxFindings}\uFF09\u3002`);
    if (stats.coplanar) lines.push(relief);
    lines.push(`\u4F53\u79EF\u76F8\u4EA4\u5019\u9009 ${stats.intersections} \u5BF9${crossings.length ? `\uFF08\u542B\u642D\u63A5\u548C\u659C\u7A7F\uFF09\uFF0C\u793A\u4F8B\uFF1A${crossings.slice(0, 5).join("\uFF1B")}` : "\u3002"}`);
    if (notes.length) lines.push(`\u590D\u6838\uFF1A${notes.join(" ")}`);
    const findings = shown.map((f) => ({ kind: f.kind, pair: pair(f), separation: f.separation, area: f.area, uncovered: f.uncovered, hidden: f.hidden }));
    return { text: lines.join("\n"), data: { boxes: boxes.length, near, raw, stats, total, findings, crossings: crossings.slice(0, 5), notes } };
  }

  // desktop/pattern.js
  var patternKey = "blockbench_new_patterns";
  var patternHelp = `\u7EAF\u65B9\u76D2\u6216\u7EAF\u65B9\u76D2\u7EC4\u9635\u5217\uFF0Csource \u4E3A\u540D\u79F0/UUID\u3002op \u9ED8\u8BA4 plan \u53EA\u8BD5\u7B97\uFF0Ccreate \u63D0\u4EA4\u5E76\u4FDD\u5B58\u5173\u8054\u3002\u5750\u6807\u6309\u6E90\u7684\u7236\u7EC4\u9759\u6B62\u7A7A\u95F4\uFF0Ccount \u542B\u539F\u4EF6\uFF082\u2013256\uFF09\uFF0C\u6700\u591A\u65B0\u589E 1024 \u4E2A\u8282\u70B9\u3002\u53EF\u9009 name \u547D\u540D\u3001uvStep:[u,v] \u9010\u4EFD\u9519\u5F00 UV\uFF08\u9ED8\u8BA4\u5171\u4EAB\uFF09\u3002
linear \u7EBF\u6027\uFF1A{"mode":"linear","source":"fin","count":8,"step":[2,0,0],"endScale":0.5}
radial \u73AF\u5F62\uFF1A{"mode":"radial","source":"blade","axis":"z","center":[0,8,0],"count":24,"angle":360}\uFF0Caxis \u4E5F\u53EF\u4F20\u5411\u91CF\uFF0C\u6574\u5708\u4E0D\u91CD\u590D\u672B\u7AEF\u3002
path \u8DEF\u5F84\uFF1A{"mode":"path","source":"scale","points":[[0,0,0],[4,1,0],[6,4,0]],"count":6}\uFF0C\u6CBF\u6298\u7EBF\u5F27\u957F\u5206\u5E03\uFF0C\u9996\u70B9\u5BF9\u9F50\u6E90\u3002\u73AF\u5F62\u548C\u8DEF\u5F84 follow \u9ED8\u8BA4 true\uFF0C\u8DDF\u968F\u65B9\u5411\u3002
\u4E0A\u8FF0\u4E09\u79CD\u53EF\u7528 endScale \u672B\u4EFD\u7B49\u6BD4\u500D\u7387\u3001rotationStep \u6BCF\u4EFD\u53E0\u52A0 XYZ \u5EA6\u3001spacingPower \u95F4\u8DDD\u6307\u6570\uFF08\u9ED8\u8BA4 1\uFF09\u3002
mirror \u955C\u50CF\uFF1A{"op":"create","source":"wing","mode":"mirror","axis":"x","center":[0,0,0]}\uFF0Caxis \u53EF\u4E3A xy \u7B49\u591A\u8F74\u7EC4\u5408\u3002\u4EC5\u590D\u5236\u7ED3\u6784\u4E0E UV\uFF0C\u4E0D\u590D\u5236\u52A8\u753B\u548C\u7EA6\u675F\u3002\u7528 feature \u66F4\u65B0\u6216\u89E3\u9664\u3002`;
  var featureHelp = `\u5C40\u90E8\u91CD\u5EFA\u5DF2\u5173\u8054\u9635\u5217\u3002\u7A7A\u67E5 list\uFF1Bid \u4E3A\u9635\u5217\u540D\u6216 UUID\uFF0Cshow \u8FD4\u56DE\u53C2\u6570\u548C\u6E90\u5BF9\u5E94\u3002{"op":"plan","id":"fin_linear","set":{"count":12}} \u8BD5\u7B97\uFF0C\u6539 op:update \u63D0\u4EA4\uFF0C\u7701\u7565 set \u6309\u5F53\u524D\u6E90\u91CD\u5EFA\u3002\u4FDD\u7559\u5339\u914D\u8282\u70B9 UUID\uFF1B\u526F\u672C\u624B\u6539\u3001\u9501\u5B9A\u3001\u7F3A\u5931\u6216\u5220\u51CF\u88AB\u5F15\u7528\u90E8\u4EF6\u65F6\u62D2\u7EDD\u3002{"op":"detach","id":"fin_linear"} \u4EC5\u89E3\u9664\u5173\u8054\uFF0C\u4FDD\u7559\u5168\u90E8\u51E0\u4F55\u3002`;
  var zero = [0, 0, 0];
  var xyz2 = "xyz";
  var rad3 = Math.PI / 180;
  var pairs = [["east", "west"], ["up", "down"], ["south", "north"]];
  var sides2 = pairs.flat();
  var check = (valid2, message) => {
    if (!valid2) throw Error(message);
  };
  var rounded = (n) => +n.toFixed(9);
  var point = (a) => new THREE.Vector3().fromArray(a);
  var coords = (p) => p.toArray().map(rounded);
  var order = (node) => node.mesh?.rotation?.order ?? "ZYX";
  var quaternion = (a, sequence = "ZYX") => new THREE.Quaternion().setFromEuler(new THREE.Euler(...a.map((v) => v * rad3), sequence));
  var parentId = (node) => node.parent?.uuid ?? "root";
  var nodes = () => [...Group.all, ...Outliner.elements];
  var asMap = (list4) => new Map(list4.map((node) => [node.uuid, node]));
  function fields3(value, allowed2) {
    check(value && typeof value === "object" && !Array.isArray(value), "\u9700\u4F20\u53C2\u6570\u5BF9\u8C61");
    for (const key of Object.keys(value)) check(allowed2.includes(key), `\u4E0D\u9002\u7528\u7684\u53C2\u6570 ${key}`);
  }
  function vector4(v, label5, n = 3) {
    check(Array.isArray(v) && v.length === n && [...v].every(Number.isFinite), `${label5} \u9700\u8981 ${n} \u4E2A\u6709\u9650\u6570\u503C`);
    return v;
  }
  function pathFrames(points2) {
    check(Array.isArray(points2) && points2.length >= 2 && points2.length <= 256, "points \u9700\u8981 2\u2013256 \u4E2A\u70B9");
    const path2 = points2.map((p, i) => point(vector4(p, `points[${i}]`)));
    const segments = [];
    let total = 0, tangent;
    const frame3 = new THREE.Quaternion();
    for (let i = 1; i < path2.length; i++) {
      const delta = path2[i].clone().sub(path2[i - 1]), length3 = delta.length();
      check(length3 > 1e-8 && Number.isFinite(length3), `points[${i}] \u4E0E\u524D\u4E00\u70B9\u91CD\u5408\u6216\u8DDD\u79BB\u6EA2\u51FA`);
      const next = delta.normalize();
      if (tangent) frame3.premultiply(new THREE.Quaternion().setFromUnitVectors(tangent, next));
      tangent = next;
      segments.push({ start: total, end: total += length3, offset: path2[i - 1].clone().sub(path2[0]), tangent, spin: frame3.clone() });
    }
    return (t) => {
      const distance3 = total * t;
      const s = segments.find((s2) => s2.end > distance3) ?? segments.at(-1);
      return { offset: s.offset.clone().addScaledVector(s.tangent, distance3 - s.start), spin: s.spin.clone() };
    };
  }
  function frames(spec, pivot) {
    const { mode, count, axis: axis2 = "x", center = zero, angle = 360, follow: follow4 = true, endScale = 1, spacingPower = 1, rotationStep = zero } = spec;
    const options5 = { linear: ["step"], radial: ["axis", "center", "angle", "follow"], path: ["points", "follow"], mirror: ["axis", "center"] };
    check(typeof mode === "string" && Object.hasOwn(options5, mode), "mode \u9700\u8981 linear\u3001radial\u3001path \u6216 mirror");
    const common3 = mode === "mirror" ? [] : ["count", "endScale", "rotationStep", "spacingPower"];
    fields3(spec, ["mode", "source", "name", "uvStep", ...options5[mode], ...common3]);
    const origin = point(vector4(center, "center"));
    if (mode === "mirror") {
      check(typeof axis2 === "string" && /^[xyz]+$/.test(axis2) && new Set(axis2).size === axis2.length, "mirror.axis \u4E3A xyz \u7684\u975E\u7A7A\u65E0\u91CD\u590D\u5B50\u96C6");
      return Array.from({ length: (1 << axis2.length) - 1 }, (_, i) => ({ origin, flip: [...axis2].filter((_2, bit) => i + 1 & 1 << bit).join("") }));
    }
    check(Number.isInteger(count) && count >= 2 && count <= 256, "count \u542B\u539F\u4EF6\uFF0C\u987B\u4E3A 2\u2013256 \u7684\u6574\u6570");
    check(Number.isFinite(endScale) && endScale > 0 && Number.isFinite(spacingPower) && spacingPower > 0, "endScale \u548C spacingPower \u9700\u4E3A\u6B63\u6570");
    vector4(rotationStep, "rotationStep");
    check(typeof follow4 === "boolean", "follow \u9700\u4E3A\u5E03\u5C14\u503C");
    let direction2, along;
    if (mode === "linear") {
      direction2 = point(vector4(spec.step, "step"));
      check(direction2.lengthSq() > 0, "step \u4E0D\u80FD\u4E3A\u96F6\u5411\u91CF");
    } else if (mode === "radial") {
      direction2 = typeof axis2 === "string" && /^[xyz]$/.test(axis2) ? point([...xyz2].map((c) => +(c === axis2))) : point(vector4(axis2, "axis"));
      check(direction2.length() > 0 && Number.isFinite(direction2.length()), "axis \u9700\u4E3A\u975E\u96F6\u65B9\u5411");
      direction2.normalize();
      check(Number.isFinite(angle) && angle !== 0 && Math.abs(angle) <= 360, "angle \u7EDD\u5BF9\u503C\u987B\u5927\u4E8E 0 \u4E14\u4E0D\u8D85\u8FC7 360 \u5EA6");
    } else along = pathFrames(spec.points);
    return Array.from({ length: count - 1 }, (_, j) => {
      const fraction = (j + 1) / (count - 1), t = ((j + 1) / (mode === "radial" && Math.abs(angle) === 360 ? count : count - 1)) ** spacingPower;
      let spin = new THREE.Quaternion(), offset;
      if (mode === "linear") offset = direction2.clone().multiplyScalar(t * (count - 1));
      else if (mode === "radial") {
        spin.setFromAxisAngle(direction2, angle * t * rad3);
        offset = pivot.clone().sub(origin).applyQuaternion(spin).add(origin).sub(pivot);
      } else ({ offset, spin } = along(t));
      if (!follow4) spin.identity();
      spin.multiply(quaternion(vector4(rotationStep.map((v) => v * (j + 1)), "rotationStep")));
      return { pivot, offset, spin, scale: 1 + (endScale - 1) * fraction };
    });
  }
  function capture(node) {
    const data = { name: node.name, origin: [...node.origin ?? zero], rotation: [...node.rotation ?? zero] };
    for (const k of ["visibility", "export", "color", "shade", "mirror_uv", "reset", "rescale", "render_order", "light_emission"]) {
      if (node[k] !== void 0 && typeof node[k] !== "function") data[k] = node[k];
    }
    if (node.type === "cube") {
      Object.assign(data, { from: [...node.from], to: [...node.to], inflate: node.inflate ?? 0, box_uv: !!node.box_uv, uv_offset: [...node.uv_offset ?? [0, 0]], faces: {} });
      for (const key of sides2) {
        const face2 = node.faces[key], copy = { uv: [...face2.uv], texture: face2.texture, rotation: face2.rotation ?? 0 };
        for (const k of ["cullface", "tint", "material_name", "enabled"]) if (face2[k] !== void 0) copy[k] = face2[k];
        data.faces[key] = copy;
      }
    }
    return data;
  }
  function stamp(node) {
    return JSON.stringify(
      [parentId(node), capture(node), node.children?.map((c) => c.uuid), node.stretch, node.autouv, node.scale],
      (_, v) => typeof v === "number" ? +v.toFixed(5) : v
    );
  }
  function flipUV(data, axis2) {
    const [a, b] = pairs[xyz2.indexOf(axis2)], faces2 = data.faces;
    [faces2[a], faces2[b]] = [faces2[b], faces2[a]];
    for (const key of sides2) {
      const face2 = faces2[key];
      if (face2.cullface === a || face2.cullface === b) face2.cullface = face2.cullface === a ? b : a;
      const vertical = axis2 === "y" || axis2 === "z" && pairs[1].includes(key);
      const i = +(vertical !== !!(face2.rotation % 180));
      [face2.uv[i], face2.uv[i + 2]] = [face2.uv[i + 2], face2.uv[i]];
    }
    if (axis2 === "x" && data.box_uv) data.mirror_uv = !data.mirror_uv;
  }
  function place(node, frame3, root, shift2) {
    const data = capture(node), cube3 = node.type === "cube";
    const { flip, origin, pivot, offset, spin, scale: scale2 = 1 } = frame3;
    const reflect = (a) => a.map((v, i) => flip.includes(xyz2[i]) ? 2 * origin.getComponent(i) - v : v);
    if (flip) {
      data.origin = reflect(data.origin);
      for (const axis2 of flip) data.rotation = data.rotation.map((v, i) => xyz2[i] === axis2 ? v : -v);
    } else {
      const move = pivot.clone().sub(point(root.origin ?? zero)).multiplyScalar(scale2);
      const correction2 = move.clone().sub(move.applyQuaternion(spin));
      data.origin = coords(point(data.origin).sub(pivot).multiplyScalar(scale2).add(pivot).add(offset).add(correction2));
      if (node === root && Math.abs(spin.w) < 1 - 1e-14) {
        const e = new THREE.Euler().setFromQuaternion(spin.clone().multiply(quaternion(data.rotation, order(node))), order(node));
        data.rotation = [e.x, e.y, e.z].map((n) => rounded(n / rad3));
      }
    }
    vector4(data.origin, "origin");
    vector4(data.rotation, "rotation");
    const java = ["java_block", "java_item"].includes(Format.id);
    const angles3 = data.rotation.filter((n) => Math.abs(n) > 1e-7);
    if (angles3.length) {
      check(cube3 ? Format.rotate_cubes !== false : Format.bone_rig !== false, `${node.name} \u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301\u8BE5\u65CB\u8F6C`);
      if (cube3 && (java || Format.rotation_limit === true)) check(angles3.length === 1 && [22.5, 45].includes(Math.abs(angles3[0])), "\u5F53\u524D\u683C\u5F0F\u8981\u6C42\u5355\u8F74 \xB122.5\xB0 \u6216 \xB145\xB0");
    }
    if (!cube3) return data;
    if (data.box_uv && (scale2 !== 1 || flip?.match(/[yz]/))) {
      check(Format.optional_box_uv || !Format.box_uv, "\u5F3A\u5236\u76D2\u5F0F UV \u4E0D\u652F\u6301\u5C3A\u5BF8\u6E10\u53D8\u6216 Y/Z \u955C\u50CF");
      data.box_uv = false;
    }
    if (flip) {
      data.from = reflect(node.from);
      data.to = reflect(node.to);
      for (const axis2 of flip) {
        const i = xyz2.indexOf(axis2);
        [data.from[i], data.to[i]] = [data.to[i], data.from[i]];
        flipUV(data, axis2);
      }
    } else {
      for (const key of ["from", "to"]) data[key] = coords(point(data[key]).sub(point(node.origin ?? zero)).multiplyScalar(scale2).add(point(data.origin)));
      data.inflate *= scale2;
    }
    vector4(data.from, "from");
    vector4(data.to, "to");
    check(Number.isFinite(data.inflate) && data.to.every((v, i) => v - data.from[i] > 1e-6 && v - data.from[i] + 2 * data.inflate > 1e-6), `${node.name} \u5C3A\u5BF8\u9000\u5316`);
    if (java) check([...data.from, ...data.to].every((v) => v >= -16 && v <= 32), "Java \u5750\u6807\u987B\u843D\u5728 [-16,32]");
    if (Format.integer_size) check(data.to.every((v, i) => Math.abs(v - data.from[i] - Math.round(v - data.from[i])) < 1e-7), "\u5F53\u524D\u683C\u5F0F\u8981\u6C42\u6574\u6570\u8FB9\u957F");
    if (shift2.some(Boolean)) {
      data.uv_offset = data.uv_offset.map((n, i) => n + shift2[i]);
      for (const [key, face2] of Object.entries(data.faces)) {
        const tex = Format.per_texture_uv_size && node.faces[key].getTexture?.();
        const size2 = [tex?.uv_width || Project.texture_width, tex?.uv_height || Project.texture_height];
        face2.uv = face2.uv.map((n, i) => n + shift2[i % 2]);
        if (face2.texture !== null) check(face2.uv.every((v, i) => v >= 0 && v <= size2[i % 2]), `${node.name}.${key} \u7684 uvStep \u8D85\u51FA UV \u753B\u5E03`);
      }
    }
    return data;
  }
  function sourceNodes(root) {
    const list4 = [], seen = /* @__PURE__ */ new Set();
    function visit(node) {
      check(node.type === "cube" || node.type === "group", `\u4EC5\u652F\u6301\u7EAF\u65B9\u76D2\u53CA\u7EC4\uFF1A${node.name}`);
      check(!seen.has(node) && list4.length < 1024, "\u6E90\u90E8\u4EF6\u5C42\u7EA7\u5FAA\u73AF\u6216\u8D85\u8FC7 1024 \u8282\u70B9");
      check(node.rescale !== true && [node.scale, node.stretch].every((s) => s == null || typeof s === "function" || s === 1 || Array.isArray(s) && s.every((n) => n === 1)), `${node.name} \u542B\u7279\u6B8A\u62C9\u4F38\uFF0C\u4E0D\u652F\u6301\u590D\u5236`);
      seen.add(node);
      list4.push(node);
      if (node.type === "group") node.children.forEach(visit);
    }
    visit(root);
    check(list4.some((n) => n.type === "cube"), "\u6E90\u90E8\u4EF6\u6CA1\u6709\u65B9\u76D2");
    return list4;
  }
  function prepare(spec, root, old, records = []) {
    const name = spec.name ?? `${root.name}_${spec.mode}`;
    check(typeof name === "string" && name.trim() && name.length <= 128, "name \u9700\u8981 1\u2013128 \u4E2A\u5B57\u7B26");
    check(!records.some((r) => r !== old && r.name === name), `\u9635\u5217\u540D ${name} \u5DF2\u4F7F\u7528\uFF0C\u8BF7\u6362 name`);
    const step = vector4(spec.uvStep ?? [0, 0], "uvStep", 2);
    const source = sourceNodes(root), origin = point(root.origin ?? zero);
    const pivot = root.type === "cube" ? point(root.from).lerp(point(root.to), 0.5).sub(origin).applyQuaternion(quaternion(root.rotation ?? zero, order(root))).add(origin) : origin;
    const transforms = frames(spec, pivot);
    check(transforms.length * source.length <= 1024, "\u526F\u672C\u8D85\u8FC7 1024 \u8282\u70B9\uFF0C\u8BF7\u51CF\u5C11 count \u6216\u6E90\u8303\u56F4");
    const all = nodes(), index2 = asMap(all), pending = /* @__PURE__ */ new Map(), owned = /* @__PURE__ */ new Set(), blocked = [];
    for (const entry of old?.copies ?? []) {
      const n = index2.get(entry.uuid);
      check(!owned.has(entry.uuid) && !source.includes(n) && !pending.has(entry.key), "\u9635\u5217\u8BB0\u5F55\u91CD\u590D\uFF0C\u6216\u6E90\u5305\u542B\u526F\u672C\uFF1B\u8BF7\u5148 detach");
      if (!n || n.locked || n.parent?.locked || n.type !== entry.type || stamp(n) !== entry.stamp) blocked.push(`${n?.name ?? entry.uuid} \u5DF2\u624B\u6539\u3001\u9501\u5B9A\u6216\u7F3A\u5931`);
      owned.add(entry.uuid);
      pending.set(entry.key, entry);
    }
    for (let p = root.parent; p && p !== "root"; p = p.parent) check(!p.locked && !owned.has(p.uuid), "\u6E90\u4E0A\u7EA7\u5DF2\u9501\u5B9A\u6216\u96B6\u5C5E\u4E8E\u526F\u672C");
    const used = new Set(all.filter((n) => !owned.has(n.uuid)).map((n) => n.name));
    const rows = [];
    for (const [i, frame3] of transforms.entries()) {
      const parents = /* @__PURE__ */ new Map(), prefix = `${name}_${i + 1}`;
      for (const node of source) {
        const key = `${frame3.flip ?? i + 1}:${node.uuid}`, entry = pending.get(key);
        pending.delete(key);
        const data = place(node, frame3, root, step.map((v) => v * (i + 1)));
        const base = node === root ? prefix : `${prefix}_${node.name}`;
        data.name = base;
        for (let suffix = 2; used.has(data.name); suffix++) data.name = `${base}_${suffix}`;
        used.add(data.name);
        const row = { key, type: node.type, data, target: index2.get(entry?.uuid), parent: parents.get(node.parent) };
        if (entry && entry.type !== node.type) blocked.push(`${key} \u6E90\u7C7B\u578B\u6539\u53D8`);
        parents.set(node, row);
        rows.push(row);
      }
    }
    const remove = [...pending.values()].map((e) => index2.get(e.uuid)).filter(Boolean).reverse();
    const references = JSON.stringify([
      Project.blockbench_new_constraints,
      Project.blockbench_new_first_person,
      records.filter((r) => r !== old).map((r) => r.spec.source),
      Outliner.elements.filter((n) => n.type === "null_object").map((n) => [n.ik_target, n.ik_source, n.ik_pole])
    ]);
    for (const n of remove) {
      if (references.includes(JSON.stringify(n.uuid)) || Project.animations?.some((a) => a.animators?.[n.uuid]?.keyframes?.length)) blocked.push(`${n.name} \u4ECD\u88AB\u5F15\u7528\uFF0C\u4E0D\u80FD\u5220\u51CF`);
      if (n.children?.some((c) => !owned.has(c.uuid))) blocked.push(`${n.name} \u542B\u989D\u5916\u5B50\u8282\u70B9`);
    }
    const summary2 = {
      name,
      mode: spec.mode,
      instances: transforms.length,
      added: rows.filter((r) => !r.target).length,
      updated: rows.filter((r) => r.target).length,
      removed: remove.length,
      canApply: !blocked.length,
      blockers: blocked.slice(0, 6),
      uv: step.some(Boolean) ? "\u504F\u79FB\uFF0C\u4E0D\u590D\u5236\u50CF\u7D20" : "\u4E0E\u6E90\u5171\u4EAB",
      examples: rows.slice(0, 4).map(({ data: { name: name2, from, to, origin: origin2, rotation: rotation2 } }) => ({ name: name2, from, to, origin: origin2, rotation: rotation2 }))
    };
    return { spec: { ...spec, name, source: root.uuid }, root, rows, remove, summary: summary2 };
  }
  function resolveSource(id2) {
    check(typeof id2 === "string" && id2.trim(), "source \u9700\u4E3A\u6E90\u540D\u79F0\u6216 UUID");
    const matches = nodes().filter((n) => n.name === id2 || n.uuid === id2);
    check(matches.length === 1, `source\u300C${id2}\u300D\u4E0D\u5B58\u5728\u6216\u91CD\u540D\uFF0C\u8BF7\u6838\u5BF9 UUID`);
    return matches[0];
  }
  function patternEdit({ op = "plan", ...spec }) {
    check(op === "plan", "\u4E8B\u52A1\u5185 pattern \u53EA\u63A5\u53D7 plan");
    const { root, rows } = prepare(spec, resolveSource(spec.source));
    const groups = [], cubes = [];
    for (const { type, data, parent } of rows) {
      const { name, origin, rotation: rotation2, from, to, inflate } = data;
      const group = parent?.data.name ?? root.parent?.uuid;
      check(data.visibility !== false && data.export !== false && !data.rescale && data.shade !== false && !data.light_emission && !data.mirror_uv && !data.reset, "\u8BE5\u90E8\u4EF6\u542B\u7279\u6B8A\u5C5E\u6027\uFF0C\u8BF7\u7528 pattern.create");
      if (type === "group") groups.push({ name, origin, rotation: rotation2, ...group && { parent: group } });
      else {
        const faces2 = {};
        for (const [key, f] of Object.entries(data.faces)) {
          check(f.texture !== null && !f.cullface && !(f.tint >= 0) && !f.material_name && f.enabled !== false, "\u8BE5\u9762\u542B\u9690\u85CF\u6216\u7279\u6B8A\u5C5E\u6027\uFF0C\u8BF7\u7528 pattern.create");
          faces2[key] = { uv: f.uv, rotation: f.rotation, ...f.texture && { texture: f.texture } };
        }
        const mapping = data.box_uv ? { uv: data.uv_offset, ...data.faces.north.texture && { texture: data.faces.north.texture } } : { faces: faces2 };
        if (data.box_uv) check(sides2.every((k) => data.faces[k].texture === data.faces.north.texture), "\u76D2\u5F0F\u591A\u8D34\u56FE\u8BF7\u7528 pattern.create");
        cubes.push({ name, origin, rotation: rotation2, from, to, inflate, ...group && { group }, ...mapping });
      }
    }
    return { groups, cubes };
  }
  function save(records) {
    if (records.length) Project[patternKey] = records;
    else delete Project[patternKey];
  }
  function installPatterns() {
    if (typeof Property === "undefined" || typeof ModelProject === "undefined" || !globalThis.Blockbench?.on) return () => {
    };
    const property = new Property(ModelProject, "object", patternKey, { exposed: false, default: () => void 0 });
    const create = Blockbench.on("create_undo_save", ({ save: save2, aspects }) => {
      if (aspects?.[patternKey]) save2[patternKey] = structuredClone(Project[patternKey] ?? []);
    });
    const load2 = Blockbench.on("load_undo_save", ({ save: state }) => {
      if (Object.hasOwn(state, patternKey) && globalThis.Project) save(structuredClone(state[patternKey]));
    });
    return () => {
      for (const h of [load2, create, property]) h?.delete();
    };
  }
  function registerPattern({ add: add4, change: change2, info: info2 }) {
    function apply2({ spec, root, rows, remove, summary: summary2 }, records, old) {
      check(summary2.canApply, `${summary2.blockers.join("\uFF1B")}\uFF0C\u8BF7\u5148\u6838\u5BF9\u6216 detach`);
      const affected = [...rows.map((r) => r.target).filter(Boolean), ...remove];
      const aspects = { outliner: true, [patternKey]: true, elements: affected.filter((n) => n.type === "cube"), groups: affected.filter((n) => n.type === "group") };
      return change2(aspects, old ? "\u91CD\u5EFA\u9635\u5217" : "\u751F\u6210\u9635\u5217", () => {
        for (const row of rows) {
          const { type, data, target } = row, parent = row.parent?.node ?? root.parent ?? "root";
          const node = row.node = target ?? (type === "cube" ? new Cube({ ...data, autouv: 0 }) : new Group(data));
          if (!target) (type === "cube" ? aspects.elements : aspects.groups).push(node);
          else {
            const { faces: faces2, ...props } = data;
            Object.assign(node, props);
            if (faces2) for (const key of sides2) Object.assign(node.faces[key], faces2[key]);
          }
          if (node.parent !== parent) node.addTo(parent);
          if (!target) node.init();
          check(node.name === data.name, `\u683C\u5F0F\u8C03\u6574\u4E86\u540D\u79F0 ${data.name}\uFF0C\u8BF7\u4F7F\u7528\u517C\u5BB9\u7684 name`);
          for (const k of type === "cube" ? ["from", "to", "origin", "rotation"] : ["origin", "rotation"]) {
            check(data[k].every((v, i) => Math.abs(node[k]?.[i] - v) < 1e-6), `${data.name}.${k} \u88AB\u683C\u5F0F\u8C03\u6574\uFF0C\u4E0D\u80FD\u4FDD\u7559\u9635\u5217\u7ED3\u679C`);
          }
        }
        for (const node of remove) {
          check(!node.children?.length, `${node.name} \u4ECD\u6709\u5B50\u8282\u70B9\uFF0C\u65E0\u6CD5\u5B89\u5168\u5220\u51CF`);
          node.remove(false);
        }
        Canvas.updateView?.({ elements: aspects.elements.filter((n) => !remove.includes(n)), element_aspects: { transform: true, geometry: true, uv: true, faces: true }, outliner: true });
        const id2 = old?.id ?? (typeof guid === "function" ? guid() : crypto.randomUUID());
        const copies = rows.map(({ key, node }) => ({ key, type: node.type, uuid: node.uuid, stamp: stamp(node) }));
        save([...records.filter((r) => r !== old), { id: id2, name: spec.name, spec: structuredClone(spec), copies }]);
        return info2({ id: id2, ...summary2 });
      }, true);
    }
    add4("pattern", patternHelp, ({ op = "plan", ...spec } = {}) => {
      check(["plan", "create"].includes(op), "pattern.op \u53EA\u652F\u6301 plan\u3001create");
      const records = Project[patternKey] ?? [];
      const plan7 = prepare(spec, resolveSource(spec.source), null, records);
      return op === "plan" ? info2(plan7.summary) : apply2(plan7, records);
    });
    add4("feature", featureHelp, ({ op = "list", id: id2, set = {}, ...extra } = {}) => {
      fields3(extra, []);
      check(["list", "show", "plan", "update", "detach"].includes(op), "feature.op \u9700\u4E3A list\u3001show\u3001plan\u3001update \u6216 detach");
      const records = Project[patternKey] ?? [];
      if (op === "list") return info2(records.map(({ id: id3, name, spec, copies }) => ({ id: id3, name, mode: spec.mode, source: spec.source, nodes: copies.length })));
      const matches = records.filter((r) => r.id === id2 || r.name === id2);
      check(matches.length === 1, `\u9635\u5217 ${id2} \u4E0D\u5B58\u5728\u6216\u91CD\u540D\uFF0C\u8BF7\u67E5 list`);
      const old = matches[0];
      if (op === "show") return info2({ id: old.id, spec: structuredClone(old.spec), copies: old.copies.map(({ key, uuid }) => ({ key, uuid })) });
      if (op === "detach") return change2({ [patternKey]: true }, "\u89E3\u9664\u9635\u5217\u5173\u8054", () => {
        const live = asMap(nodes());
        save(records.filter((r) => r !== old));
        return info2({ detached: old.id, retained: old.copies.filter((e) => live.has(e.uuid)).length });
      }, true);
      fields3(set, ["axis", "center", "step", "angle", "points", "count", "rotationStep", "spacingPower", "endScale", "follow", "uvStep"]);
      const root = nodes().find((n) => n.uuid === old.spec.source);
      check(root, "\u6E90\u5DF2\u5220\u9664\uFF0C\u8BF7\u7528 detach \u89E3\u9664\u5173\u8054");
      const plan7 = prepare({ ...old.spec, ...set }, root, old, records);
      return op === "plan" ? info2(plan7.summary) : apply2(plan7, records, old);
    });
  }

  // desktop/context.js
  var help = `\u53EA\u8BFB\u5C40\u90E8\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u9700 revision\u3002{target:"left_arm",near:1,include:["ancestors","children","bounds","nearby","constraints","animations","textures"]}\u3002target \u586B\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF0C\u9ED8\u8BA4\u9012\u5F52\u6574\u4E2A\u5B50\u6811\u3002near \u6309\u9759\u6001\u6A21\u578B\u5305\u56F4\u76D2\u7B5B\u9644\u8FD1\u65B9\u76D2\uFF0C\u975E\u5B9E\u9645\u7A7F\u900F\u6DF1\u5EA6\u3002include \u9ED8\u8BA4\u5168\u90E8\uFF0Crecursive:false \u53EA\u53D6\u76EE\u6807\u548C\u76F4\u63A5\u5B50\u8282\u70B9\u3002\u53EF\u53E6\u7528 {region:[[0,0,0],[8,8,8]],texture:"skin"} \u7B5B\u76F8\u4EA4\u65B9\u76D2\uFF0C\u6216\u53EA\u6309\u7EB9\u7406\u7B5B\u9009\u3002
{since:"12"} \u53D6\u6307\u5B9A\u5DE5\u7A0B\u7248\u672C\u540E\u7684\u589E\u91CF\uFF08\u72EC\u7ACB\u8C03\u7528\uFF09\uFF0C\u6309 UUID \u548C\u5B57\u6BB5\u540D\u5217\u53D8\u66F4\uFF0C\u4E0D\u4F20\u6574\u4E2A\u6A21\u578B\uFF1B\u684C\u9762\u63D2\u4EF6\u5185\u5B58\u6700\u8FD1 16 \u6B21\uFF0C\u91CD\u8F7D\u6216\u8FC7\u671F\u540E\u91CD\u65B0\u67E5\u76EE\u6807\u3002offset \u4ECE 0 \u5F00\u59CB\uFF0Climit \u9ED8\u8BA4 12\uFF0C\u6700\u591A 100\u3002`;
  var sections = ["ancestors", "children", "bounds", "nearby", "constraints", "animations", "textures"];
  var collections = ["groups", "elements", "textures", "animations", "animation_controllers", constraintKey, patternKey];
  var ignore = /* @__PURE__ */ new Set(["selected", "primary_selected", "isOpen", "saved"]);
  var keysOf = (a, b) => [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])];
  var differs = (a, b) => a !== b && JSON.stringify(a) !== JSON.stringify(b);
  function index(model) {
    const map = /* @__PURE__ */ new Map();
    for (const kind of collections) {
      const rows = model[kind];
      if (!Array.isArray(rows)) continue;
      rows.forEach((item, i) => {
        if (!item || typeof item !== "object") return;
        const id2 = item.uuid || item.id || `${kind}:${i}`;
        map.set(`${kind}:${id2}`, { kind, id: id2, item });
      });
    }
    const stack = [[model.outliner, "root"]];
    while (stack.length) {
      const [list4, parent] = stack.pop();
      if (!Array.isArray(list4)) continue;
      for (const [order2, node] of list4.entries()) {
        const id2 = typeof node === "string" ? node : node?.uuid;
        if (!id2) continue;
        const key = typeof node === "string" ? `elements:${id2}` : `groups:${id2}`;
        if (!map.has(key) && typeof node === "object") {
          const { children, ...item } = node;
          map.set(key, { kind: "groups", id: id2, item });
        }
        const row = map.get(key);
        if (row) Object.assign(row, { parent, order: order2 });
        if (node?.children) stack.push([node.children, id2]);
      }
    }
    return map;
  }
  function revisionDiff(before, after) {
    const a = index(before), b = index(after), rows = [];
    const fields10 = keysOf(before, after).filter((k) => k !== "outliner" && !(collections.includes(k) && (Array.isArray(before[k]) || Array.isArray(after[k]))) && differs(before[k], after[k]));
    if (fields10.length) rows.push({ kind: "project", change: "modify", fields: fields10 });
    for (const id2 of /* @__PURE__ */ new Set([...a.keys(), ...b.keys()])) {
      const from = a.get(id2), to = b.get(id2), { kind, item } = to ?? from;
      const change2 = !from ? "add" : !to ? "remove" : "modify";
      const row = { kind, uuid: (to ?? from).id, name: item.name, change: change2 };
      if (from && to) {
        const changed = keysOf(from.item, to.item).filter((k) => !ignore.has(k) && differs(from.item[k], to.item[k]));
        for (const key of ["parent", "order"]) if (from[key] !== to[key]) changed.push(key);
        if (!changed.length) continue;
        row.fields = changed;
      }
      rows.push(row);
    }
    return rows;
  }
  function createJournal() {
    const history = /* @__PURE__ */ new WeakMap();
    function record(project3, prior, version2, content) {
      if (!prior || prior.version === version2) return;
      const logs = history.get(project3) ?? [];
      const rows = revisionDiff(JSON.parse(prior.content), JSON.parse(content));
      if (rows.length > 8192) {
        history.delete(project3);
        return;
      }
      logs.push({ from: prior.version, to: version2, rows });
      while (logs.length > 16 || logs.reduce((n, x) => n + x.rows.length, 0) > 8192) logs.shift();
      history.set(project3, logs);
    }
    function read2(project3, since, version2, prior, content) {
      if (!["string", "number"].includes(typeof since) || !/^\d+$/.test(String(since)) || !Number.isSafeInteger(+since) || +since > version2) throw Error("since \u9700\u4E3A\u5F53\u524D\u6216\u66F4\u65E9\u7684\u7248\u672C\u53F7");
      const rows = [];
      let cursor = +since;
      for (const batch of history.get(project3) ?? []) {
        if (batch.from !== cursor) continue;
        for (const row of batch.rows) rows.push({ ...row, revision: String(batch.to) });
        cursor = batch.to;
      }
      if (cursor !== version2 && cursor === prior?.version) {
        for (const row of revisionDiff(JSON.parse(prior.content), JSON.parse(content))) rows.push({ ...row, revision: String(version2) });
        cursor = version2;
      }
      if (cursor !== version2) throw Error(`\u589E\u91CF\u7248\u672C ${since} \u5DF2\u8FC7\u671F\u6216\u672A\u8BB0\u5F55\uFF0C\u5F53\u524D ${version2}\uFF1B\u8BF7\u91CD\u65B0\u67E5\u8BE2 context \u76EE\u6807`);
      return rows;
    }
    return { record, read: read2 };
  }
  var ref = (node) => ({ name: node.name, uuid: node.uuid, type: node.type });
  var round = (n) => +n.toFixed(6);
  var bounds = ({ min, max }) => ({ min: min.map(round), max: max.map(round) });
  var gap = (a, b) => Math.hypot(...a.min.map((x, i) => Math.max(0, x - b.max[i], b.min[i] - a.max[i])));
  var textures = (cube3) => [...new Set(Object.values(cube3.faces ?? {}).filter((f) => f.texture !== null).map((f) => f.getTexture?.()?.uuid || f.texture).filter(Boolean))];
  function objectRows2(args, find2) {
    const { target, region, texture, near = 1, include = sections, recursive = true } = args;
    if (!Number.isFinite(near) || near < 0 || typeof recursive !== "boolean") throw Error("near \u9700\u4E3A\u975E\u8D1F\u6709\u9650\u6570\uFF0Crecursive \u9700\u4E3A\u5E03\u5C14\u503C");
    if (!Array.isArray(include) || !include.length || include.some((s) => !sections.includes(s))) throw Error(`include \u6307\u5B9A ${sections.join("\u3001")}`);
    const nodes2 = [...Project.groups ?? [], ...Project.elements], cubes = Project.elements.filter((n) => n.type === "cube");
    const atlas = Project.textures ?? [];
    const rows = [];
    if (region !== void 0 || texture !== void 0) {
      if (target !== void 0) throw Error("target \u4E0E region/texture \u7B5B\u9009\u5206\u5F00\u8C03\u7528");
      if (region !== void 0 && (!Array.isArray(region) || region.length !== 2 || !region.every((v) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite)) || region[0].some((v, i) => v > region[1][i]))) throw Error("region \u9700\u4E3A [minXYZ,maxXYZ]");
      const tex = texture === void 0 ? null : find2(atlas, texture, "texture");
      const { boxes, notes } = staticBounds(tex ? cubes.filter((c) => textures(c).includes(tex.uuid)) : cubes);
      for (const box2 of boxes) if (!region || !gap(box2, { min: region[0], max: region[1] })) rows.push({ ...ref(box2.cube), ...bounds(box2) });
      return { rows, notes };
    }
    if (typeof target !== "string" || !target) throw Error("context \u9700\u4F20 target\uFF0C\u6216\u4F7F\u7528 since\u3001region\u3001texture");
    const root = find2(nodes2, target, "target"), selected = /* @__PURE__ */ new Set([root]), path2 = /* @__PURE__ */ new Set([root]);
    const children = /* @__PURE__ */ new Map();
    for (const n of nodes2) {
      if (!children.has(n.parent)) children.set(n.parent, []);
      children.get(n.parent).push(n);
    }
    for (let n = root.parent; n && n !== "root"; n = n.parent) {
      if (path2.has(n) || typeof n !== "object") throw Error("\u7236\u8282\u70B9\u5FAA\u73AF\u6216\u5931\u6548");
      path2.add(n);
      if (include.includes("ancestors")) rows.push({ relation: "ancestor", ...ref(n) });
    }
    for (const n of selected) {
      if (n !== root && !recursive) continue;
      for (const child of children.get(n) ?? []) {
        selected.add(child);
        if (include.includes("children")) rows.push({ relation: "child", ...ref(child), parent: n.uuid });
      }
    }
    const summary2 = { target: { ...ref(root), origin: root.origin ?? root.position, rotation: root.rotation }, nodes: selected.size };
    const ids2 = new Set([...selected].map((n) => n.uuid));
    const drivers2 = /* @__PURE__ */ new Set();
    if (include.includes("constraints") || include.includes("animations")) {
      for (const c of Project[constraintKey] ?? []) if (ids2.has(c.bone) || ids2.has(c.source)) {
        if (c.source) drivers2.add(c.source);
        if (include.includes("constraints")) rows.push({ relation: "constraint", ...c });
      }
      for (const node of nodes2) if (node.ik_target && [node.uuid, node.ik_target, node.ik_source, node.ik_pole].some((id2) => ids2.has(id2))) {
        drivers2.add(node.uuid);
        if (node.ik_pole) drivers2.add(node.ik_pole);
        if (include.includes("constraints")) rows.push({ relation: "ik", ...ref(node), source: node.ik_source, target: node.ik_target, pole: node.ik_pole });
      }
    }
    if (include.includes("animations")) for (const clip of Project.animations ?? []) {
      for (const [id2, track] of Object.entries(clip.animators ?? {})) if ((ids2.has(id2) || drivers2.has(id2)) && track.keyframes?.length) rows.push({ relation: "clip", clip: clip.name, uuid: clip.uuid, bone: track.name ?? id2, keys: track.keyframes.length, ...!ids2.has(id2) && { via: "driver" } });
    }
    const inside = cubes.filter((c) => selected.has(c));
    if (include.includes("textures")) for (const id2 of new Set(inside.flatMap(textures))) rows.push({ relation: "texture", uuid: id2, name: atlas.find((t) => t.uuid === id2)?.name });
    if (inside.length && (include.includes("bounds") || include.includes("nearby"))) {
      const { boxes, notes } = staticBounds(include.includes("nearby") ? cubes : inside);
      if (notes.length) summary2.notes = notes.slice(0, 3);
      const area2 = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
      for (const box2 of boxes) if (selected.has(box2.cube)) for (let i = 0; i < 3; i++) {
        area2.min[i] = Math.min(area2.min[i], box2.min[i]);
        area2.max[i] = Math.max(area2.max[i], box2.max[i]);
      }
      summary2.bounds = bounds(area2);
      if (include.includes("nearby")) {
        for (const box2 of boxes) if (!selected.has(box2.cube) && gap(area2, box2) <= near) rows.push({ relation: "nearby", ...ref(box2.cube), aabbGap: round(gap(area2, box2)) });
      }
    }
    return { rows, ...summary2 };
  }
  function registerContext({ add: add4, find: find2, info: info2 }) {
    add4("context", help, (args, owner, shared, raw, meta) => {
      const { since, offset = 0, limit = 12 } = args;
      const allowed2 = since === void 0 ? ["target", "region", "texture", "near", "include", "recursive"] : ["since"];
      for (const key of Object.keys(args)) if (![...allowed2, "offset", "limit"].includes(key)) throw Error(`context \u4E0D\u9002\u7528\u53C2\u6570 ${key}`);
      if (!Number.isInteger(offset) || offset < 0 || !Number.isInteger(limit) || limit < 1 || limit > 100) throw Error("offset \u4ECE\u96F6\u5F00\u59CB\uFF0Climit \u4E3A 1\u2013100 \u7684\u6574\u6570");
      if (since !== void 0 && !meta?.changes) throw Error("\u589E\u91CF context \u9700\u5355\u72EC\u8C03\u7528");
      const { rows, ...summary2 } = since === void 0 ? objectRows2(args, find2) : { since, rows: meta.changes(since) };
      return info2({ ...summary2, total: rows.length, offset, next: offset + limit < rows.length ? offset + limit : null, items: rows.slice(offset, offset + limit) });
    });
  }

  // desktop/queries.js
  var plans = ["generate", "gait", "contact", "compose", "paint_face", "pattern", "strand", "pendulum", "surface"];
  function nativeQuery(name, args) {
    const op = args?.op;
    if (name === "curve") return ["fit", "sample"].includes(op ?? "fit");
    if (name === "first_person" || name === "third_person") return ["show", "code", "preview"].includes(op);
    if (["reference", "motion_audit", "context"].includes(name)) return true;
    if (name === "spatial" || name === "csg") return args?.apply === void 0 || args.apply === false;
    if (name === "library") return ["list", "export", "plan"].includes(op ?? "list");
    if (name === "feature") return ["list", "show", "plan"].includes(op ?? "list");
    if (name === "uv") return ["audit", "plan"].includes(op ?? "audit");
    if (name === "transaction") return ["plan", "show"].includes(op ?? "plan");
    return plans.includes(name) && (op === void 0 || op === "plan");
  }

  // desktop/router.js
  function formatOf(id2) {
    if (!Object.hasOwn(Formats, id2)) throw Error(`\u672A\u77E5\u683C\u5F0F ${id2}\uFF0Cformat \u53EF\u9009 ${Object.keys(Formats).join("\u3001")}`);
    return Formats[id2];
  }
  function snapshot(standalone = false) {
    if (Blockbench.hasFlag("compiling_bbmodel")) throw Error("\u5DE5\u7A0B\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    try {
      const model = Codecs.project.compile({ raw: true, bitmaps: true, absolute_paths: false, uuids: true });
      if (!model?.meta?.model_format) throw Error("\u5DE5\u7A0B\u5FEB\u7167\u7F3A\u5C11 meta.model_format");
      if (standalone) {
        for (const item of model.textures ?? []) delete item.relative_path;
        for (const item of model.animations ?? []) delete item.path;
      }
      return JSON.stringify(model);
    } finally {
      Blockbench.removeFlag("compiling_bbmodel");
    }
  }
  function changedField(before, after) {
    if (before === after) return;
    function stripGroupState(nodes2) {
      for (const node of nodes2 || []) {
        if (typeof node === "string") continue;
        delete node.isOpen;
        delete node.selected;
        delete node.primary_selected;
        stripGroupState(node.children);
      }
    }
    const models = [JSON.parse(before), JSON.parse(after)];
    for (const model of models) {
      stripGroupState(model.groups);
      stripGroupState(model.outliner);
      for (const texture of model.textures || []) delete texture.saved;
    }
    const [a, b] = models;
    for (const key of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (JSON.stringify(a[key]) !== JSON.stringify(b[key])) return key;
    }
  }
  function projectName(name) {
    return typeof name === "string" ? name.trim().normalize("NFKC").toLowerCase() : "";
  }
  function load(model, { uuid, savePath = "", saved = false } = {}) {
    if (!model?.meta?.model_format) throw Error(".bbmodel \u7F3A\u5C11 meta.model_format");
    const format = formatOf(model.meta.model_format);
    if (!Array.isArray(model.elements)) throw Error(".bbmodel \u7684 elements \u9700\u4E3A\u6570\u7EC4");
    if (!model.meta.format_version) throw Error(".bbmodel \u7F3A\u5C11 meta.format_version");
    delete model.editor_state;
    delete model.history;
    const previous = Project;
    if (!setupProject(format, uuid) || !Project || Project === previous || uuid && Project.uuid !== uuid) {
      throw Error("\u5BFC\u5165\u5931\u8D25\uFF1A\u65E0\u6CD5\u521B\u5EFA\u72EC\u7ACB\u5DE5\u7A0B\u6807\u7B7E");
    }
    const project3 = Project;
    Codecs.project.parse(model, "");
    if (Project !== project3) throw Error(`\u5BFC\u5165\u65F6\u6807\u7B7E\u5DF2\u5207\u6362\uFF0C\u7528 bb_list \u67E5\u627E ${project3.uuid}`);
    project3.save_path = savePath;
    project3.saved = saved;
    return project3;
  }
  function uvWarning(project3) {
    const islands2 = [];
    for (const cube3 of project3.elements) {
      if (cube3.type !== "cube") continue;
      for (const [side, face2] of Object.entries(cube3.faces)) {
        if (face2.texture === null || !face2.uv) continue;
        const [u, v, x, y] = face2.uv;
        if (u === x || v === y) continue;
        islands2.push({ left: Math.min(u, x), right: Math.max(u, x), top: Math.min(v, y), bottom: Math.max(v, y), texture: face2.getTexture?.()?.uuid ?? face2.texture, label: `${cube3.name}.${side}` });
      }
    }
    islands2.sort((a, b) => a.left - b.left);
    for (const [i, a] of islands2.entries()) {
      for (let j = i + 1; j < islands2.length && islands2[j].left < a.right - 1e-8; j++) {
        const b = islands2[j];
        if (a.texture === b.texture && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1e-8) {
          return `UV \u91CD\u53E0\u793A\u4F8B ${a.label} \u2194 ${b.label}\uFF0C\u72EC\u7ACB\u7ED8\u5236\u65F6\u7ED9\u4E24\u9762\u5206\u914D\u4E0D\u540C\u7684 uv \u533A\u57DF`;
        }
      }
    }
  }
  function inspect(project3, { section: section2 = "summary", offset = 0, limit = 20, filter = "" } = {}) {
    if (section2 !== "summary") {
      const items = [];
      let total = 0;
      const query = filter.toLowerCase();
      const include = (name) => {
        if (!name.toLowerCase().includes(query)) return false;
        const index2 = total++;
        return index2 >= offset && index2 - offset < limit;
      };
      if (section2 === "codecs") {
        const add4 = (id2, label5 = id2) => {
          if (include(id2)) items.push({ id: id2, label: label5 });
        };
        if (project3.format?.animation_codec?.compileFile) add4("animations", "animations \xB7 \u6E38\u620F\u52A8\u753B\uFF08GeckoLib/\u57FA\u5CA9\u5BFC\u51FA\u65F6\u81EA\u52A8\u70D8\u7119 IK \u4E0E\u7EA6\u675F\uFF09");
        if (project3.format?.id === "geckolib_model") add4("gecko_geometry", "gecko_geometry \xB7 GeckoLib \u51E0\u4F55");
        if (project3[mappingKey]) for (const id2 of mappingCodecs) add4(id2, `${id2} \xB7 \u540C\u4E00\u53CC\u89C6\u89D2\u7C7B \xB7 1.21.1 NeoForge Mojmap GeckoLib 4.8.4`);
        for (const [id2, codec] of Object.entries(Codecs)) {
          if (codec.compile && (id2 === "project" || codec === project3.format.codec || codec.export_action && Condition(codec.export_action.condition))) add4(id2, id2);
        }
      } else if (section2 === "animations") {
        for (const clip of project3.animations || []) {
          if (include(clip.name)) items.push({
            name: clip.name,
            uuid: clip.uuid,
            length: clip.length,
            loop: clip.loop,
            status: project3.format.bone_rig ? rigReport(project3, clip).text : void 0
          });
          for (const track of Object.values(clip.animators)) {
            for (const key of track.keyframes || []) {
              const label5 = `${clip.name}/${track.name}/${key.channel}`;
              if (include(label5)) items.push({
                clip: clip.name,
                track: track.name,
                channel: key.channel,
                time: key.time,
                values: key.data_points.map((p) => [p.x, p.y, p.z]),
                interpolation: key.easing || key.interpolation
              });
            }
          }
        }
      } else {
        for (const item of (section2 === "groups" ? project3.groups : project3.elements) || []) {
          if (section2 === "uv" && item.type !== "cube") continue;
          if (!include(`${item.name} ${item.uuid}`)) continue;
          const { name, uuid } = item;
          if (section2 === "uv") {
            const faces2 = Object.entries(item.faces).map(([side, f]) => ({ side, uv: f.uv, texture: f.getTexture?.()?.name ?? f.texture, rotation: f.rotation ?? 0 }));
            items.push({ name, uuid, boxUV: !!item.box_uv, faces: faces2 });
          } else items.push({
            name,
            uuid,
            type: item.type,
            parent: item.parent?.name ?? "root",
            parentUUID: item.parent?.uuid,
            origin: item.origin,
            rotation: item.rotation,
            from: item.from,
            to: item.to,
            inflate: item.type === "cube" ? item.inflate ?? 0 : void 0
          });
        }
      }
      const next = offset + limit < total ? offset + limit : null;
      const data2 = { section: section2, total, offset, next, items };
      const lines2 = [`${section2} \xB7 ${items.length}/${total} \u6761 offset=${offset}${next === null ? "" : ` \xB7 \u4E0B\u4E00\u9875 offset=${next}`}`];
      if (section2 === "codecs") lines2.push(...items.map((item) => item.label));
      if (section2 === "animations") {
        let previous;
        const vector14 = (values) => `[${values.map((v) => typeof v === "string" && /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(v) ? v : cell(v)).join(",")}]`;
        for (const item of items) {
          if (item.clip === void 0) {
            lines2.push(`${cell(item.name)} ${item.uuid} ${item.length}s ${item.loop}${item.status ? " \xB7 " + item.status : ""}`);
            previous = void 0;
            continue;
          }
          const label5 = [item.clip, item.track, item.channel].map(cell).join(" / ");
          if (previous !== label5) lines2.push(label5);
          previous = label5;
          lines2.push(`  ${item.time}s ${item.values.map(vector14).join(" \u2192 ")} ${item.interpolation}`);
        }
      }
      if (items.length && (section2 === "groups" || section2 === "elements")) {
        const keys = ["name", "uuid", "parent", "type", "from", "to", "origin", "rotation", "inflate"].filter((k) => items.some((item) => item[k] !== void 0));
        lines2.push("\u5750\u6807 XYZ\uFF0C\u65CB\u8F6C \xB0", objectRows(items, keys));
      }
      if (section2 === "uv") {
        if (items.length) lines2.push("\u9762=[u1,v1,u2,v2]\uFF0C\u7701\u7565\u96F6\u65CB\u8F6C");
        for (const { name, uuid, boxUV, faces: faces2 } of items) {
          const same = faces2.length && faces2.every((f) => f.texture === faces2[0].texture);
          const layout3 = faces2.map((f) => `${f.side}=${cell(f.uv)}${same ? "" : `:${cell(f.texture)}`}${f.rotation ? "@" + f.rotation + "\xB0" : ""}`);
          lines2.push(`${cell(name)} ${uuid} ${boxUV ? "\u76D2\u5F0F" : "\u9010\u9762"}${same ? " texture=" + cell(faces2[0].texture) : ""} ${layout3.join(" ")}`);
        }
        data2.textures = [];
        for (const t of project3.textures ?? []) {
          const local = project3.format.per_texture_uv_size;
          const uv = [local ? t.uv_width : project3.texture_width, local ? t.uv_height : project3.texture_height];
          data2.textures.push({ name: t.name, uuid: t.uuid, width: t.width, height: t.height, uv });
          lines2.push(`${cell(t.name)} \u4F4D\u56FE ${t.width}\xD7${t.height}\uFF0C\u903B\u8F91 UV ${uv.join("\xD7")}`);
        }
        const warning = uvWarning(project3);
        if (warning) {
          data2.warning = warning;
          lines2.push(warning);
        }
      }
      return { text: lines2.join("\n"), data: data2 };
    }
    const data = { section: section2, name: project3.name, format: project3.format.id, uvSize: [project3.texture_width, project3.texture_height] };
    const lines = [`${cell(project3.name)} \xB7 ${project3.format.id} \xB7 UV ${data.uvSize.join("\xD7")}`];
    if (project3.save_path) {
      data.savePath = project3.save_path;
      data.saved = project3.saved;
      lines.push(`\u4FDD\u5B58\u4F4D\u7F6E\uFF1A${project3.save_path}${project3.saved ? "" : "\uFF08\u6709\u672A\u4FDD\u5B58\u4FEE\u6539\uFF09"}`);
    }
    if (project3[mappingKey]) lines.push('\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0\u5171\u7528\u7ED1\u5B9A \xB7 \u7B2C\u4E09\u4EBA\u79F0\u4EC5\u6839\u8F68\u6DF7\u5408\uFF0Cthird_person \u7684 op:"show" \u67E5\u9A71\u52A8\uFF0C\u914D\u7F6E\u4E0E\u63A5\u5165\u67E5 bb_catalog(name="third_person")');
    for (const [key, label5] of [["groups", "\u7EC4"], ["elements", "\u5143\u7D20"], ["textures", "\u8D34\u56FE"], ["animations", "\u52A8\u753B"]]) {
      const items = project3[key] ?? [], names2 = items.slice(0, 24).map((item) => item.name);
      data[key] = { total: items.length, names: names2 };
      const more = key === "textures" ? 'bb_call(kind="resource",name="textures")' : `bb_inspect(section="${key}"${key === "animations" ? "" : ",offset=24"})`;
      if (items.length) lines.push(`${label5} ${items.length} \xB7 ${names2.map(cell).join(", ")}${items.length > 24 ? ` \u2026 \u53E6 ${items.length - 24} \u9879\uFF0C${more}` : ""}`);
    }
    if (project3.format.bone_rig && project3.format.animation_mode) {
      data.rig = rigReport(project3).text;
      lines.push(data.rig);
    }
    return { text: lines.join("\n"), data };
  }
  function list2(records) {
    const projects = ModelProject.all.map(({ uuid, name, format, elements, [mappingKey]: mapping }) => ({ uuid, name, format: format.id, count: elements.length, revision: records[uuid]?.version, ...mapping && format.id === "geckolib_model" && { firstPerson: true } }));
    const formats = Object.keys(Formats);
    const rows = projects.map((p) => `${p.uuid} ${cell(p.name)} (${p.format})${p.uuid === Project?.uuid ? " [\u5F53\u524D]" : ""}${p.firstPerson ? " [\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0]" : ""} \xB7 ${p.count} \u4E2A\u5143\u7D20`);
    const hidden = Boolean(globalThis.document?.hidden);
    return { projects, current: Project?.uuid ?? null, hidden, formats, text: `${rows.join("\n") || "\u6682\u65E0\u6253\u5F00\u7684\u5DE5\u7A0B"}
\u53EF\u7528\u683C\u5F0F ${formats.join(", ")}` };
  }
  function exportFile(codec) {
    if (mappingCodecs.includes(codec)) return mappingCode(resolveMapping());
    if (codec === "animations") {
      const data = Project.format.animation_codec?.compileFile?.(Project.animations);
      if (!data) throw Error(`${Project.format.id} \u65E0\u6CD5\u5BFC\u51FA codec=animations`);
      return typeof data === "string" ? data : JSON.stringify(data, null, 2);
    }
    if (codec === "gecko_geometry" && Project.format.id === "geckolib_model") {
      const data = Codecs.bedrock.compile();
      return typeof data === "string" ? data : JSON.stringify(data, null, 2);
    }
    if (!Object.hasOwn(Codecs, codec) || typeof Codecs[codec].compile !== "function") throw Error(`codec=${codec} \u4E0D\u53EF\u7528\uFF0C\u7528 bb_inspect(section="codecs") \u67E5\u770B\u5BFC\u51FA\u683C\u5F0F`);
    const target = Codecs[codec];
    if (target !== Project.format.codec && (!target.export_action || !Condition(target.export_action.condition))) {
      throw Error(`${Project.format.id} \u65E0\u6CD5\u5BFC\u51FA codec=${codec}\uFF0C\u7528 bb_inspect(section="codecs") \u67E5\u770B\u53EF\u7528\u683C\u5F0F`);
    }
    const file = target.compile();
    if (typeof file !== "string") throw Error(`codec=${codec} \u8F93\u51FA\u975E\u6587\u672C\u6570\u636E\uFF0C\u4FDD\u5B58\u5DE5\u7A0B\u7528 codec=project`);
    return file;
  }
  var serial = Promise.resolve();
  function createRouter({ fs, dir, handlers, debug = false, onDispose }) {
    const cem = createCemReader();
    const journal = createJournal();
    const previews = /* @__PURE__ */ new Map();
    let rendering;
    function cachePreview(receipt, { image, text: text2 }) {
      if (image?.length > 4 * 1024 * 1024) return;
      previews.set(receipt, { image, text: text2 });
      if (previews.size > 8) previews.delete(previews.keys().next().value);
    }
    async function preview(result, committed, { firstPerson, thirdPerson, rigPreview } = {}) {
      try {
        const options5 = rigPreview ?? (thirdPerson ? { thirdPerson: true, hand: "both", width: 512, height: 512 } : firstPerson ? { firstPerson: true, hand: "both", ...firstPerson } : { width: 512, height: 512, fitHeight: true, columns: 3, views: { front: [0, 0, -1], iso: [1, 0.65, -1], rear: [-1, 0.35, 1] } });
        const sheet = await handlers.render(options5);
        if (committed && !sheet?.image) throw Error("\u672A\u8FD4\u56DE\u56FE\u7247");
        result.image = sheet.image;
        if (sheet.diagnostics && !result.text.includes(sheet.diagnostics)) result.text += `
${sheet.diagnostics}`;
      } catch (error) {
        result.text += `
${committed ? "\u7F16\u8F91\u5DF2\u63D0\u4EA4\uFF0C" : ""}${thirdPerson ? "\u7B2C\u4E09\u4EBA\u79F0" : firstPerson ? "\u7B2C\u4E00\u4EBA\u79F0" : rigPreview ? "\u9AA8\u67B6" : ""}\u9884\u89C8\u5931\u8D25\uFF1A${error.message}\uFF08\u7528 bb_render \u91CD\u65B0\u53D6\u56FE\uFF09`;
      }
    }
    fs.mkdirSync(dir, { recursive: true });
    const path2 = `${dir}/router-state.json`;
    let state = fs.existsSync(path2) ? JSON.parse(fs.readFileSync(path2, "utf8")) : { projects: {}, receipts: {}, active: {} };
    const saves = projectSaves(fs, dir);
    const pendingExports = /* @__PURE__ */ new WeakMap();
    const deferredAssets = /* @__PURE__ */ new WeakSet();
    const defaultPaths = /* @__PURE__ */ new WeakMap();
    const capture3 = () => snapshot(!!state.projects[Project.uuid]?.createdBy);
    const recoverable = new Set(Object.keys(state.projects).filter((id2) => !ModelProject.all.some((p) => p.uuid === id2)));
    function prepare4(project3, content, fresh, result) {
      const original = project3.save_path;
      try {
        saves.prepare(project3, content, fresh);
      } catch (error) {
        const message = `\u8BBE\u7F6E\u9ED8\u8BA4\u4FDD\u5B58\u4F4D\u7F6E\u5931\u8D25\uFF1A${error.message}`;
        if (result) result.text += `
${message}`;
        else Blockbench.showQuickMessage?.(message);
      }
      if (!original && project3.save_path) defaultPaths.set(project3, project3.save_path);
    }
    if (onDispose && Blockbench.on) {
      const listener = Blockbench.on("select_project", ({ project: project3 }) => {
        if (deferredAssets.delete(project3)) prepare4(project3, state.projects[project3.uuid].content, false);
      });
      onDispose(() => listener?.delete());
    }
    let migrated = false;
    for (const project3 of ModelProject.all) {
      const record = state.projects[project3.uuid];
      if (record?.createdBy) {
        prepare4(project3, record.content, false);
        if (defaultPaths.has(project3) || !record.savePath && saves.draft(project3, project3.save_path)) {
          record.agentPath = record.savePath = project3.save_path;
          defaultPaths.delete(project3);
          migrated = true;
        }
        if (project3 !== Project) deferredAssets.add(project3);
      }
      if (!project3.save_path && record?.savePath === void 0 && record?.source && !ModelProject.all.some((other) => other.save_path === record.source)) project3.save_path = record.source;
    }
    if (migrated) commit(state);
    function commit(next) {
      fs.writeFileSync(path2 + ".tmp", JSON.stringify(next), { encoding: "utf8", mode: 384, flush: true });
      fs.renameSync(path2 + ".tmp", path2);
      state = next;
    }
    function remember(next, key, receipt) {
      next.receipts[key] = receipt;
      const keys = Object.keys(next.receipts);
      if (keys.length > 2048) delete next.receipts[keys[0]];
    }
    function unavailable(project3) {
      return { project: project3, closed: true, error: true, text: `\u5DE5\u7A0B ${project3} \u5DF2\u5173\u95ED\uFF0C\u7528 bb_list \u67E5\u770B\u6253\u5F00\u7684\u6807\u7B7E` };
    }
    function checkDuplicate(model, source) {
      const name = projectName(model.name);
      const ids2 = new Set([...model.elements ?? [], ...model.groups ?? []].map((item) => item.uuid).filter(Boolean));
      const matches = ModelProject.all.filter((p) => source && (state.projects[p.uuid]?.source === source || p.save_path === source) || name && projectName(p.name) === name || p.elements?.some((item) => ids2.has(item.uuid)) || p.groups?.some((item) => ids2.has(item.uuid)));
      if (!matches.length) return;
      if (matches.length === 1) select3(matches[0].uuid, false);
      throw Error(`\u5339\u914D\u5230\u5DF2\u6709\u5DE5\u7A0B\uFF0C\u672A\u65B0\u5EFA\u6807\u7B7E\u3002\u7528 bb_attach \u7ED1\u5B9A\uFF1A${matches.map((p) => `${p.name} (${p.uuid})`).join("\u3001")}`);
    }
    function select3(id2, recover = recoverable.has(id2)) {
      let project3 = ModelProject.all.find((p) => p.uuid === id2);
      if (!project3 && recover && Object.hasOwn(state.projects, id2)) {
        const record = state.projects[id2];
        const model = JSON.parse(record.content);
        const savePath = record.savePath ?? record.source;
        checkDuplicate(model, savePath || record.source);
        project3 = load(model, { uuid: id2, savePath });
        if (record.createdBy) prepare4(project3, record.content, false);
      }
      if (!project3) throw Error(`\u5DE5\u7A0B ${id2} \u672A\u6253\u5F00\uFF0C\u7528 bb_list \u67E5\u770B\u53EF\u7ED1\u5B9A\u7684 UUID`);
      recoverable.delete(id2);
      if (Project !== project3) project3.select();
      if (Project !== project3 || project3.selected === false || !ModelProject.all.includes(project3)) throw Error(`\u65E0\u6CD5\u9009\u4E2D\u5DE5\u7A0B ${id2}`);
      return project3;
    }
    async function execute({ owner, id: id2, op, args = {} }, write) {
      if (![owner, id2].every((v) => typeof v === "string" && v.length)) throw Error("owner \u548C\u8BF7\u6C42 id \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32");
      if (op === "list") return list2(state.projects);
      if (op === "catalog" && !args.project) return handlers.catalog(args);
      if (op === "saved") {
        const p = ModelProject.all.find((item) => item.uuid === args.project);
        const pending = pendingExports.get(p);
        const record = state.projects[args.project];
        if (!pending || pending.owner !== owner || pending.id !== args.exportId) throw Error("\u5BFC\u51FA\u56DE\u6267\u5DF2\u5931\u6548\uFF0C\u672A\u5207\u6362\u4FDD\u5B58\u4F4D\u7F6E");
        pendingExports.delete(p);
        if (p.save_path !== pending.original || record.version !== pending.version || Project?.locked || globalThis.Undo?.current_save || ModelProject.all.some((other) => other !== p && other.save_path === args.path) || fs.readFileSync(args.path, "utf8") !== pending.file) {
          throw Error("\u5DE5\u7A0B\u6216\u6587\u4EF6\u5DF2\u53D8\u5316\uFF0C\u672A\u5207\u6362\u4FDD\u5B58\u4F4D\u7F6E");
        }
        select3(p.uuid, false);
        if (changedField(record.content, capture3()) !== void 0) throw Error("\u5BFC\u51FA\u540E\u5DE5\u7A0B\u6709\u4FEE\u6539\uFF0C\u672A\u5207\u6362\u4FDD\u5B58\u4F4D\u7F6E");
        if (pending.animations) {
          for (const clip of p.animations) {
            if (!saves.draft(p, clip.path) && clip.path) continue;
            clip.path = args.path;
            clip.saved = true;
            clip.saved_name = clip.name;
          }
          return { text: "\u5DF2\u7ED1\u5B9A\u52A8\u753B\u4FDD\u5B58\u4F4D\u7F6E" };
        }
        const next = { ...record, savePath: args.path, agentPath: args.path };
        commit({ ...state, projects: { ...state.projects, [p.uuid]: next } });
        p.save_path = args.path;
        p.saved = true;
        return { text: "\u5DF2\u7ED1\u5B9A\u5DE5\u7A0B\u4FDD\u5B58\u4F4D\u7F6E" };
      }
      const opening = op === "create" || op === "load";
      const binding = opening || op === "attach";
      if (Project?.locked) throw Error(`\u5DE5\u7A0B ${Project.name} \u5DF2\u9501\u5B9A`);
      if (globalThis.Undo?.current_save) throw Error("\u7F16\u8F91\u8FDB\u884C\u4E2D\uFF0C\u5B8C\u6210\u540E\u91CD\u8BD5");
      if (op === "focus") {
        select3(args.project, false);
        return list2(state.projects);
      }
      if (op === "preview") {
        const project4 = Project;
        if (!project4 || project4.uuid !== args.project || !ModelProject.all.includes(project4)) throw Error("\u5F53\u524D\u6807\u7B7E\u5DF2\u53D8\u5316");
        const result2 = { text: project4.name, project: project4.uuid };
        if (args.firstPerson && args.thirdPerson) throw Error("\u9762\u677F\u9884\u89C8\u6BCF\u6B21\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\u89C6\u89D2");
        if (project4.elements.length || args.firstPerson === true || args.thirdPerson === true) await preview(result2, false, { firstPerson: args.firstPerson === true, thirdPerson: args.thirdPerson === true });
        if (Project !== project4 || !ModelProject.all.includes(project4)) throw Error("\u5F53\u524D\u6807\u7B7E\u5DF2\u53D8\u5316");
        return result2;
      }
      const key = JSON.stringify([owner, id2]);
      const receipt = state.receipts[key];
      if (receipt) {
        if (receipt.op !== op || args.project && args.project !== receipt.project) throw Error(`\u8BF7\u6C42 id ${id2} \u5DF2\u7528\u4E8E ${receipt.op}\uFF0C\u5DE5\u7A0B ${receipt.project}`);
        const { op: _, hasPreview, firstPerson: firstPerson2, rigPreview: rigPreview2, ...result2 } = receipt;
        if (receipt.closed || !receipt.revision) return result2;
        if (!recoverable.has(receipt.project) && !ModelProject.all.some((p) => p.uuid === receipt.project)) return unavailable(receipt.project);
        const live = select3(receipt.project);
        if (opening) result2.opened = true;
        const record = state.projects[receipt.project];
        let current = record?.version === Number(receipt.revision);
        if (hasPreview) {
          const cached = previews.get(receipt);
          if (current && cached) {
            try {
              current = !globalThis.Undo?.current_save && !Project?.locked && changedField(record.content, capture3()) === void 0;
            } catch {
              current = false;
            }
          }
          if (current && cached) Object.assign(result2, cached);
          else result2.text += "\n\u539F\u81EA\u52A8\u9884\u89C8\u4E0D\u53EF\u7528\uFF0C\u7528 bb_render \u83B7\u53D6\u5F53\u524D\u5DE5\u7A0B\u753B\u9762\u3002";
        }
        if (!ModelProject.all.includes(live)) return unavailable(receipt.project);
        if (!current) {
          result2.text = `\u5386\u53F2\u56DE\u6267\uFF08\u7248\u672C ${receipt.revision}\uFF09\uFF0C\u7528 bb_inspect \u8BFB\u53D6\u6700\u65B0\u7248\u672C
${result2.text}`;
        }
        return result2;
      }
      let project3;
      const model = op === "load" ? JSON.parse(args.content) : void 0;
      if (opening) checkDuplicate(model ?? { name: args.name }, args.source);
      if (op === "create") {
        if (!args.name?.trim()) throw Error("bb_create.name \u9700\u8981\u975E\u7A7A\u5DE5\u7A0B\u540D");
        const before = Project;
        if (!newProject(formatOf(args.format ?? "free")) || !Project || Project === before) throw Error(`\u521B\u5EFA\u5DE5\u7A0B ${args.name} \u5931\u8D25\uFF08format=${args.format ?? "free"}\uFF09`);
        project3 = Project;
        project3.name = args.name;
      } else if (op === "load") {
        project3 = load(model, { savePath: args.source, saved: Boolean(args.source) });
      } else {
        const projectId = args.project ?? state.active[owner];
        const record = Object.hasOwn(state.projects, projectId) && state.projects[projectId];
        if (!binding && !record?.owners?.includes(owner)) throw Error("\u5DE5\u7A0B\u672A\u7ED1\u5B9A\uFF0C\u5411 bb_attach \u4F20\u5165 project UUID");
        const resume = write && record && args.revision === String(record.version) && !args.shared;
        project3 = select3(projectId, resume || recoverable.has(projectId));
      }
      const uuid = project3.uuid;
      const isOpen = () => Boolean(uuid) && project3.uuid === uuid && ModelProject.all.includes(project3);
      const isCurrent = () => Project === project3 && project3.selected !== false && isOpen();
      function interrupted() {
        const failure = isOpen() ? { project: uuid, error: true, text: `\u6267\u884C\u65F6\u6807\u7B7E\u5DF2\u5207\u6362\uFF0C\u7528 bb_attach(project="${uuid}") \u6838\u5BF9\u64CD\u4F5C\u7ED3\u679C` } : unavailable(uuid);
        if (binding || write) {
          const next = { ...state, receipts: { ...state.receipts } };
          remember(next, key, { op, ...failure });
          commit(next);
        }
        return failure;
      }
      if (!isCurrent()) return interrupted();
      const prior = state.projects[uuid];
      let content = capture3();
      const field2 = prior && changedField(prior.content, content);
      let version2 = prior?.version ?? 0;
      function advance(event, field3) {
        version2++;
        if (debug) console.debug("[blockbench_new] revision", { project: uuid, version: version2, event, field: field3, op, id: id2, owner });
      }
      if (!prior) advance("bind");
      else if (field2 !== void 0) advance("external", field2);
      let result;
      if (binding || op === "inspect") {
        result = inspect(project3, args);
        if (op === "create" && args.plan) {
          try {
            result = await handlers.edit(args.plan);
          } catch (error) {
            result = { error: true, partial: true, text: `\u6279\u91CF\u5EFA\u6A21\u672A\u5B8C\u6210\uFF1A${error.message}
\u5DE5\u7A0B\u5DF2\u7ED1\u5B9A\uFF0C\u7528 bb_edit \u4FEE\u6B63` };
          }
          if (!isCurrent()) return interrupted();
          content = capture3();
        }
      } else if (op === "export") {
        const isProject = !args.codec || args.codec === "project";
        result = { text: `\u5DF2\u5BFC\u51FA ${project3.name}`, file: isProject ? content : exportFile(args.codec) };
        if (!isProject) {
          const after = capture3();
          const exported = changedField(content, after);
          if (exported !== void 0) advance("export", exported);
          content = after;
        }
        const managed = !project3.save_path || project3.save_path === prior.agentPath;
        const animations = args.codec === "animations" && project3.format.animation_files && project3.animations.some((c) => !c.path || saves.draft(project3, c.path));
        if (args.path && prior.createdBy === owner && (isProject && managed || animations)) {
          result.bindSave = true;
          pendingExports.set(project3, { owner, id: id2, version: version2, original: project3.save_path, file: result.file, animations });
        }
      } else {
        if (!Object.hasOwn(handlers, op) || typeof handlers[op] !== "function") throw Error(`\u672A\u77E5\u64CD\u4F5C op=${op}`);
        if (write && (field2 !== void 0 || args.revision !== String(version2))) {
          const reason = args.revision == null ? "\u7F3A\u5C11 revision" : `\u7248\u672C\u51B2\u7A81\uFF08\u6536\u5230 ${args.revision}\uFF0C\u5F53\u524D ${version2}\uFF09`;
          const data = { code: args.revision == null ? "REVISION_REQUIRED" : "REVISION_MISMATCH", received: args.revision, field: field2, written: false };
          return {
            error: true,
            project: uuid,
            revision: String(version2),
            data,
            text: `${reason}\uFF0C\u672A\u5199\u5165\u3002\u7528 bb_inspect \u67E5\u770B${field2 ? ` ${field2} \u7684` : ""}\u6700\u65B0\u6539\u52A8\uFF0C\u6838\u5BF9\u540E\u7528\u65B0 revision \u63D0\u4EA4\u3002`
          };
        }
        if (op === "call" && args.shared && write) {
          const uncertain = { op, project: uuid, revision: String(version2), error: true, text: `${args.name} \u7F3A\u5C11\u5B8C\u6210\u56DE\u6267\uFF0C\u5148\u6838\u5BF9\u7F16\u8F91\u5668\u548C\u8F93\u51FA\u6587\u4EF6` };
          commit({ ...state, receipts: { ...state.receipts, [key]: uncertain } });
        }
        if (op === "call" && args.name === "close_draft" && write) {
          const own = prior.createdBy === owner || Object.entries(state.receipts).some(([k, r]) => r.op === "create" && r.project === uuid && JSON.parse(k)[0] === owner);
          if (!args.shared) throw Error("close_draft \u9700 shared:true");
          if (args.args?.confirm !== uuid || args.args?.name !== project3.name) throw Error("close_draft \u7684 args.name \u548C args.confirm \u9700\u4E0E\u5DE5\u7A0B\u540D\u548C UUID \u4E00\u81F4");
          const managed = prior.agentPath === project3.save_path && (saves.draft(project3, project3.save_path) || project3.save_path && project3.saved && fs.readFileSync(project3.save_path, "utf8") === content);
          if (project3.save_path && !managed || !own || prior.owners.length !== 1) throw Error("close_draft \u4EC5\u9650\u81EA\u5DF1\u521B\u5EFA\u4E14\u72EC\u5360\u7684\u8349\u7A3F");
          await project3.close(true);
          if (ModelProject.all.includes(project3)) throw Error(`\u8349\u7A3F ${project3.name} \u4ECD\u5904\u4E8E\u6253\u5F00\u72B6\u6001`);
          const next = { ...state, projects: { ...state.projects }, active: { ...state.active }, receipts: { ...state.receipts } };
          delete next.projects[uuid];
          if (next.active[owner] === uuid) delete next.active[owner];
          remember(next, key, { op, project: uuid, closed: true, text: "\u8349\u7A3F\u5DF2\u5173\u95ED" });
          commit(next);
          return { closed: true, text: "\u8349\u7A3F\u5DF2\u5173\u95ED", project: uuid };
        }
        const meta = op === "call" ? { revision: String(version2), changes: (since) => journal.read(project3, since, version2, prior, content) } : void 0;
        result = await handlers[op](args, owner, meta);
        if (!isCurrent()) return interrupted();
        if (write && (!result.error || result.partial)) {
          content = capture3();
          if (op !== "call") advance("write");
          else {
            const modified = changedField(prior.content, content);
            if (modified !== void 0) advance("native", modified);
          }
        }
      }
      const show = op === "edit" || op === "create" && args.plan || op === "call" && args.name === "curve" && args.args?.op === "create" && write;
      if (show && !result.error && project3.elements?.length) {
        const warning = uvWarning(project3);
        if (warning) result.text += `
${warning}`;
      }
      const firstPerson = result.firstPersonPreview;
      const rigPreview = result.rigPreview;
      delete result.firstPersonPreview;
      delete result.rigPreview;
      const autoPreview2 = (rigPreview || firstPerson || show && args.preview !== false && project3.elements?.length) && !result.error && handlers.render;
      if (!isCurrent()) return interrupted();
      if (op === "create" || write && prior?.createdBy && (!result.error || result.partial)) {
        prepare4(project3, content, op === "create", result);
        if (op === "create" && project3.save_path) result.text += `
\u8349\u7A3F\u4FDD\u5B58\u4F4D\u7F6E\uFF1A${project3.save_path}`;
      }
      if (opening) {
        result.opened = true;
        result.text += `
\u5DF2\u6253\u5F00 ${project3.name} \xB7 ${project3.elements.length} \u4E2A\u5143\u7D20`;
      }
      if (binding && !result.error && !prior?.owners?.includes(owner)) {
        if (!args.plan?.curves?.length) result.text += '\n\u65B9\u76D2\u62DF\u5408\u53C2\u6570\uFF1Abb_catalog(name="curve")';
        if (project3.format.bone_rig && project3.format.animation_mode && !project3[mappingKey]) {
          if (args.plan) result.text += `
${rigReport(project3).text}`;
          result.text += '\n\u53EF\u52A8\u5B9E\u4F53\u548C\u673A\u6784\u5148\u8BBE groups.parent/origin\u3002\u6253\u952E\u524D\u7528 bb_call(name="constraint") \u67E5\u6539\u6301\u7EED\u8054\u52A8\u548C\u9650\u4F4D\uFF1B\u672B\u7AEF\u843D\u70B9\u7528 rig \u5EFA IK \u5E76\u7ED9 controller \u6253\u4F4D\u7F6E\u952E\u3002\u89C1 bb_help(topic="motion")\u3002';
        }
      }
      const response = { ...result, project: uuid, revision: String(version2) };
      const savePath = project3.save_path || "";
      if (binding || write || prior?.content !== content || prior?.savePath !== savePath) {
        const owners = [.../* @__PURE__ */ new Set([...prior?.owners || [], owner])];
        const createdBy = op === "create" ? owner : prior?.createdBy;
        const source = op === "load" ? args.source : prior?.source;
        const agentPath = prior?.agentPath === savePath || defaultPaths.get(project3) === savePath ? savePath : void 0;
        defaultPaths.delete(project3);
        const next = { projects: { ...state.projects, [uuid]: { owners, version: version2, content, createdBy, source, savePath, agentPath } }, receipts: { ...state.receipts }, active: { ...state.active } };
        if (binding) next.active[owner] = uuid;
        if (binding || write) {
          const hasPreview = !!(autoPreview2 || op === "call" && args.name === "batch" && response.image);
          const receipt2 = { op, hasPreview, text: response.text, project: uuid, revision: response.revision, opened: response.opened, error: response.error, partial: response.partial };
          if (response.data !== void 0) receipt2.data = JSON.parse(JSON.stringify(response.data));
          if (response.truncated) receipt2.truncated = true;
          remember(next, key, receipt2);
        }
        commit(next);
        if (prior && prior.version !== version2) {
          try {
            journal.record(project3, prior, version2, content);
          } catch (error) {
            console.warn("[blockbench_new] \u589E\u91CF\u8BB0\u5F55\u672A\u5199\u5165", error);
          }
        }
        const saved = next.receipts[key];
        if (autoPreview2) {
          rendering = { key, op, project: uuid, response: { ...response } };
          try {
            await preview(response, true, { firstPerson, rigPreview });
          } finally {
            rendering = void 0;
          }
          if (!isCurrent()) return interrupted();
        }
        if (saved?.hasPreview) cachePreview(saved, response);
      }
      return response;
    }
    return (request) => {
      if (request.op === "cem") {
        if (![request.owner, request.id].every((v) => typeof v === "string" && v.length)) return Promise.resolve({ error: true, text: "owner \u548C\u8BF7\u6C42 id \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32" });
        return cem(request.args).catch((error) => ({ error: true, text: error.message }));
      }
      if (rendering && rendering.key === JSON.stringify([request.owner, request.id])) {
        const { op, project: project3, response } = rendering;
        if (request.op !== op || request.args?.project && request.args.project !== project3) {
          return Promise.resolve({ error: true, text: `\u8BF7\u6C42 id ${request.id} \u5DF2\u7528\u4E8E ${op}\uFF0C\u5DE5\u7A0B ${project3}` });
        }
        if (!ModelProject.all.some((p) => p.uuid === project3)) return Promise.resolve(unavailable(project3));
        return Promise.resolve({ ...response, text: `${response.text}
\u7F16\u8F91\u5DF2\u63D0\u4EA4\uFF0C\u81EA\u52A8\u9884\u89C8\u4ECD\u5728\u751F\u6210\uFF0C\u53EF\u7528 bb_render \u53E6\u53D6\u753B\u9762\u3002` });
      }
      const work = serial.then(async () => {
        const previous = Project;
        const { op, args } = request;
        const write = op === "edit" || op === "motion" || op === "call" && (args?.kind ?? "tool") === "tool" && !nativeQuery(args?.name, args?.args);
        const restore = !write && !["create", "load", "attach", "focus"].includes(op);
        try {
          return await execute(request, write);
        } finally {
          if (restore && previous && Project !== previous && ModelProject.all.includes(previous)) previous.select();
        }
      });
      serial = work.catch((error) => ({ error: true, text: error.message || String(error) }));
      return serial;
    };
  }

  // package.json
  var version = "1.4.0";

  // desktop/curve-profile.js
  var import_polygon_clipping = __toESM(require_polygon_clipping_umd(), 1);

  // desktop/curve-path.js
  var EPS = 1e-8;
  var DEG = 180 / Math.PI;
  var axes2 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  var sub = (a, b) => a.map((v, i) => v - b[i]);
  var shift = (a, b, t) => a.map((v, i) => v + b[i] * t);
  var mix = (a, b, t) => shift(a, sub(b, a), t);
  var dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var length2 = (a) => Math.hypot(...a);
  var point2 = (a) => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite);
  function unit(a) {
    const size2 = length2(a);
    if (!(size2 > EPS && Number.isFinite(size2))) throw Error(`\u8DEF\u5F84\u65B9\u5411\u5411\u91CF\u957F\u5EA6\u9700\u6709\u9650\u4E14 > ${EPS}\uFF1B\u5206\u5F00\u91CD\u5408\u7AEF\u70B9\u6216\u62C6\u5206\u6298\u8FD4\u6BB5`);
    return a.map((v) => v / size2);
  }
  function helix({ start, end, turns, radius: radius2, phase = 0 }, steps = Math.max(64, Math.ceil(Math.abs(turns) * 128))) {
    if (!point2(start) || !point2(end) || !Number.isFinite(turns) || !turns || Math.abs(turns) > 32 || !Number.isFinite(radius2) || radius2 <= 0 || !Number.isFinite(phase)) {
      throw Error("helix \u9700\u4E09\u7EF4\u8F74\u7AEF\u70B9 start/end\u3001radius > 0\u30010 < |turns| \u2264 32\uFF1Bphase \u4E3A\u6709\u9650\u5EA6\u6570");
    }
    const axis2 = unit(sub(end, start));
    const ref2 = Math.abs(axis2[0]) > 0.99 ? axes2[1] : axes2[0];
    const u = unit(shift(ref2, axis2, -dot2(ref2, axis2))), v = cross2(axis2, u);
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps, theta = (phase % 360 + turns * 360 * t) / DEG;
      return shift(shift(mix(start, end, t), u, radius2 * Math.cos(theta)), v, radius2 * Math.sin(theta));
    });
  }
  function path({ points: points2, interpolation: interpolation2 = "linear" }) {
    if (!Array.isArray(points2) || points2.length < 2 || points2.length > 64 || !points2.every(point2)) {
      throw Error("path.points \u9700 2\u201364 \u4E2A [x,y,z]\uFF0C\u5404\u5750\u6807\u4E3A\u6709\u9650\u6570\u503C");
    }
    if (!["linear", "catmull", "bezier"].includes(interpolation2)) throw Error("interpolation \u53EF\u9009 linear\u3001catmull \u6216 bezier");
    const bezier = interpolation2 === "bezier" && points2.length > 2;
    const stride = bezier ? Math.min(3, points2.length - 1) : 1;
    const spans = (points2.length - 1) / stride;
    if (!Number.isInteger(spans)) throw Error(`bezier \u5F53\u524D ${points2.length} \u70B9\uFF1B\u4E8C\u6B21\u9700 3 \u70B9\uFF0C\u5206\u6BB5\u4E09\u6B21\u9700 3n+1 \u70B9`);
    const steps = Math.min(128, Math.floor(4096 / spans));
    const result = [points2[0].slice()];
    for (let i = 0; i < points2.length - 1; i += stride) {
      const a = points2[i], b = points2[i + stride];
      let c, d;
      if (bezier) {
        c = stride === 3 ? points2[i + 1] : mix(a, points2[i + 1], 2 / 3);
        d = stride === 3 ? points2[i + 2] : mix(b, points2[i + 1], 2 / 3);
      } else if (interpolation2 === "catmull") {
        c = shift(a, sub(b, points2[i - 1] ?? a), 1 / 6);
        d = shift(b, sub(points2[i + 2] ?? b, a), -1 / 6);
      }
      for (let j = 1; j <= steps; j++) {
        const t = j / steps, u = 1 - t;
        result.push(c ? a.map((x, k) => u * u * u * x + 3 * u * u * t * c[k] + 3 * u * t * t * d[k] + t * t * t * b[k]) : mix(a, b, t));
      }
    }
    return result;
  }
  function samplePath(spec) {
    if (spec.mode !== "helix" && spec.mode !== "path") throw Error("\u8DEF\u5F84\u91C7\u6837\u7684 mode \u53EF\u9009 path \u6216 helix");
    const samples = spec.mode === "helix" ? helix(spec) : path(spec);
    const result = [];
    for (const p of samples) {
      if (!point2(p)) throw Error("\u8DEF\u5F84\u91C7\u6837\u51FA\u73B0\u975E\u6709\u9650\u5750\u6807\uFF1B\u7F29\u5C0F\u8F93\u5165\u5750\u6807\u6216 radius");
      if (!result.length || length2(sub(p, result.at(-1))) > EPS) result.push(p);
    }
    if (result.length < 2) throw Error(`\u8DEF\u5F84\u81F3\u5C11\u9700 2 \u4E2A\u95F4\u8DDD > ${EPS} \u7684\u91C7\u6837\u70B9\uFF1B\u589E\u5927\u7AEF\u70B9\u95F4\u8DDD`);
    return result;
  }
  function fitHelix(spec) {
    const { width, endWidth = width, depth, turns, radius: radius2, tolerance: tolerance2, maxCubes } = spec;
    const taper = Math.abs(width - endWidth) * (depth === void 0 ? Math.SQRT2 : 1) / 4;
    const arc = Math.PI * Math.abs(turns);
    let count = 1, error;
    for (; count <= maxCubes; count++) {
      error = radius2 * (1 - Math.cos(Math.min(Math.PI, arc / count))) + taper / count;
      if (count === maxCubes || count >= Math.abs(turns) * 3 && error <= tolerance2) break;
    }
    const points2 = helix(spec, count);
    return Array.from({ length: count }, (_, i) => {
      const w = width + (endWidth - width) * ((i + 0.5) / count);
      return { a: points2[i], b: points2[i + 1], error, w, h: depth ?? w };
    });
  }
  function simplify(samples, { width, endWidth = width, depth, tolerance: tolerance2, maxCubes }) {
    const arc = [0];
    for (let i = 1; i < samples.length; i++) arc.push(arc[i - 1] + length2(sub(samples[i], samples[i - 1])));
    const widthAt = (i) => width + (endWidth - width) * (arc[i] / arc.at(-1));
    function measure3(lo, hi) {
      const a = samples[lo], b = samples[hi], delta = sub(b, a);
      const w = (widthAt(lo) + widthAt(hi)) / 2;
      let split = -1, peak = -1, balance = 1;
      for (let i = lo + 1; i < hi; i++) {
        const t = (arc[i] - arc[lo]) / (arc[hi] - arc[lo]);
        const distance3 = length2(sub(samples[i], shift(a, delta, t)));
        if (distance3 > peak + EPS || Math.abs(distance3 - peak) <= EPS && Math.abs(t - 0.5) < balance) {
          peak = distance3;
          balance = Math.abs(t - 0.5);
          split = i;
        }
      }
      const taper = Math.abs(widthAt(lo) - widthAt(hi)) / 4 * (depth === void 0 ? Math.SQRT2 : 1);
      const error = Math.max(0, peak) + taper;
      const priority = length2(delta) < EPS ? Infinity : error;
      return { a, b, lo, hi, split, error, priority, w, h: depth ?? w };
    }
    const parts = [measure3(0, samples.length - 1)];
    while (parts.length < maxCubes) {
      let worst = -1;
      for (let i = 0; i < parts.length; i++) {
        if (parts[i].split >= 0 && parts[i].priority > tolerance2 && (worst < 0 || parts[i].priority > parts[worst].priority)) worst = i;
      }
      if (worst < 0) break;
      const { lo, hi, split } = parts[worst];
      parts.splice(worst, 1, measure3(lo, split), measure3(split, hi));
    }
    for (let i = 1; i < parts.length; ) {
      const merged = measure3(parts[i - 1].lo, parts[i].hi);
      if (merged.priority <= tolerance2) parts.splice(i - 1, 2, merged);
      else i++;
    }
    return parts;
  }
  function pathNormal(samples, plane2) {
    if (plane2 !== void 0) return axes2[plane2];
    const start = samples[0], t = unit(sub(samples[1], start));
    for (const p of samples) {
      const normal = cross2(t, sub(p, start));
      if (length2(normal) <= EPS) continue;
      const axis2 = unit(normal);
      if (samples.every((q) => Math.abs(dot2(sub(q, start), axis2)) <= EPS)) return axis2;
      break;
    }
  }
  function freeFrame(t, previous, normal, twist = 0) {
    let n;
    if (previous && dot2(previous.t, t) > -1 + EPS) {
      const sum = shift(previous.t, t, 1);
      n = unit(shift(previous.n, sum, -dot2(previous.n, t) / (1 + dot2(previous.t, t))));
    } else {
      const reference = normal ?? axes2[Math.abs(t[2]) > 0.99 ? 1 : 2];
      n = unit(cross2(reference, t));
    }
    const transported = n;
    if (twist) n = shift(n.map((v) => v * Math.cos(twist)), cross2(t, n), Math.sin(twist));
    const b = cross2(t, n), horizontal = Math.hypot(t[0], t[1]);
    const x = horizontal < EPS ? 0 : Math.atan2(n[2], b[2]);
    const y = Math.atan2(-t[2], horizontal);
    const z = horizontal < EPS ? Math.atan2(-n[0], n[1]) : Math.atan2(t[1], t[0]);
    return { n, transported, binormal: b, rotation: [x, y, z].map((v) => v * DEG), order: [0, 1, 2] };
  }
  function limitedFrame(t, rotation2, plane2) {
    const k = plane2 ?? [2, 1, 0].find((i2) => Math.abs(t[i2]) < EPS);
    const j = [0, 1, 2].sort((a, b) => Math.abs(t[b]) - Math.abs(t[a]))[0];
    if (k === void 0 || j === k) throw Error("\u8DEF\u5F84\u9700\u8981\u591A\u8F74\u65CB\u8F6C\uFF1B\u6539\u7528\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F\u6216\u5C06\u8DEF\u5F84\u9650\u5236\u5728 xy\u3001xz \u6216 yz \u5E73\u9762");
    const i = 3 - k - j;
    const angle = Math.atan(t[i] / t[j]) * DEG * cross2(axes2[j], axes2[i])[k];
    const legal = rotation2 === "none" ? 0 : Math.round(angle / 22.5) * 22.5;
    if (Math.abs(angle - legal) > 1e-6) throw Object.assign(Error(`\u8DEF\u5F84\u65CB\u8F6C ${angle.toFixed(3)}\xB0\uFF1B\u8C03\u6574\u63A7\u5236\u70B9\u4F7F\u7EBF\u6BB5${rotation2 === "none" ? "\u4E0E\u5750\u6807\u8F74\u5E73\u884C" : "\u4EC5\u7ED5\u5355\u8F74\u65CB\u8F6C 0\xB0\u3001\xB122.5\xB0 \u6216 \xB145\xB0"}`), { code: "PATH_ANGLE" });
    const angles3 = [0, 0, 0];
    angles3[k] = legal || 0;
    return { n: cross2(axes2[k], t), binormal: axes2[k], rotation: angles3, order: [j, i, k] };
  }
  function relieve(left, right, tolerance2, next) {
    if (dot2(left.t, right.t) > 1 - Number.EPSILON) return;
    const sides6 = [["n", "w"], ["binormal", "h"]];
    for (const [axis2, size2] of sides6) {
      const neighbors = next ? [left, next] : [left];
      const occupied = neighbors.flatMap((part) => sides6.filter(([other]) => Math.abs(dot2(right[axis2], part[other])) > 1 - 1e-10).map(([, dimension]) => part[dimension]));
      const relief2 = Math.min(0.011, right[size2] * 0.02, tolerance2 * 0.1);
      for (let i = 0; i < occupied.length && occupied.some((v) => Math.abs(right[size2] - v) < EPS); i++) {
        right[size2] -= relief2 * 2;
        right.error += relief2;
      }
    }
  }
  function join(left, right, tolerance2, warnings) {
    const cosine = dot2(left.t, right.t), sine = length2(cross2(left.t, right.t));
    if (cosine < -0.5) warnings.add("\u8DEF\u5F84\u8F6C\u89D2\u8D85\u8FC7 120\xB0\uFF0C\u68C0\u67E5\u63A5\u7F1D\u5C16\u89D2\u548C\u7A7F\u63D2");
    if (sine < EPS) return;
    function radius2(part, adjacent) {
      return (Math.abs(dot2(part.n, adjacent.t)) * part.w + Math.abs(dot2(part.binormal, adjacent.t)) * part.h) / (2 * sine);
    }
    const a = radius2(left, right), b = radius2(right, left);
    function overlap2(part, own, other) {
      let ideal = cosine < 0 ? other : Math.max(0, Math.min(other * sine, (other - own * cosine) / sine));
      if (Math.abs(cosine) < EPS) ideal -= Math.min(0.011, ideal * 0.05, tolerance2 * 0.1);
      if (ideal > part.size / 2) warnings.add("\u62D0\u89D2\u642D\u63A5\u4E0A\u9650\u4E3A\u6BB5\u957F\u7684\u4E00\u534A\uFF1B\u63A5\u7F1D\u5916\u9732\u65F6\u51CF\u5C0F\u622A\u9762\u6216\u52A0\u957F\u8BE5\u6BB5");
      return Math.min(part.size / 2, ideal);
    }
    left.after = overlap2(left, a, b);
    right.before = overlap2(right, b, a);
  }
  function cube({ a, b, t, w, h, before, after, size: size2, rotation: rotation2, order: order2 }) {
    const origin = shift(mix(a, b, 0.5), t, (after - before) / 2);
    const half = [];
    half[order2[0]] = (size2 + before + after) / 2;
    half[order2[1]] = w / 2;
    half[order2[2]] = h / 2;
    const from = sub(origin, half), to = shift(origin, half, 1);
    if (!point2(from) || !point2(to) || from.some((v, i) => to[i] - v <= EPS)) throw Error(`\u8DEF\u5F84\u65B9\u76D2\u7684 from/to \u9700\u4E3A\u6709\u9650\u5750\u6807\uFF0C\u5404\u8F74 to - from > ${EPS}`);
    return { from, to, rotation: rotation2, origin };
  }
  function strandBoxes(parts, twist, swings, warnings) {
    let previous;
    for (const [i, part] of parts.entries()) {
      const delta = sub(part.b, part.a), t = unit(delta);
      const normal = Math.abs(t[2]) > 0.99 ? axes2[1] : axes2[2];
      const frame3 = freeFrame(t, previous, normal, twist * part.mid / DEG);
      Object.assign(part, frame3, { t, size: length2(delta), before: 0, after: 0, error: 0 });
      previous = { t, n: frame3.transported };
      if (!i) continue;
      const left = parts[i - 1];
      if (dot2(left.t, t) < -0.5) throw Error(`\u7B2C ${i + 1} \u6BB5\u6298\u8FD4\u8FC7\u6025\uFF0C\u589E\u52A0\u5F2F\u9053\u534A\u5F84\u6216\u8C03\u6574\u622A\u9762`);
      if (swings[i] || twist) {
        for (const axis2 of ["w", "h"]) if (Math.abs(left[axis2] - part[axis2]) < EPS) part[axis2] -= Math.min(0.022, part[axis2] * 0.02);
      }
      relieve(left, part, 0.25);
      join(left, part, 0.25, warnings);
      if (swings[i]) {
        const radius2 = Math.max(Math.hypot(left.w, left.h), Math.hypot(part.w, part.h)) / 2;
        const pad = radius2 * Math.tan(swings[i] / (2 * DEG));
        if (pad > Math.min(left.size, part.size) / 2) warnings.add("\u8F6C\u89D2\u4F59\u91CF\u53D7\u6BB5\u957F\u9650\u5236\uFF0C\u68C0\u67E5\u5F2F\u6298\u5904\u6216\u51CF\u5C0F\u6446\u5E45");
        left.after = Math.min(left.size / 2, left.after + pad);
        part.before = Math.min(part.size / 2, part.before + pad);
      }
    }
    return parts.map(cube);
  }
  function fitPath(spec, { rotation: rotation2 }) {
    const { width, endWidth = width, depth = width, maxCubes, tolerance: tolerance2 } = spec;
    if (![width, depth, tolerance2].every((v) => Number.isFinite(v) && v > 0) || !Number.isFinite(endWidth) || endWidth < 0 || !Number.isInteger(maxCubes) || maxCubes < 1 || maxCubes > 128) {
      throw Error("width\u3001depth\u3001tolerance \u9700\u4E3A\u6B63\u6570\uFF0CendWidth \u2265 0\uFF0CmaxCubes \u4E3A 1\u2013128 \u7684\u6574\u6570");
    }
    if (!["free", "java", "none"].includes(rotation2)) throw Error("\u8DEF\u5F84\u65CB\u8F6C\u9650\u5236 rotation \u53EF\u9009 free\u3001java \u6216 none");
    const samples = samplePath(spec), warnings = /* @__PURE__ */ new Set();
    const parts = spec.mode === "helix" ? fitHelix(spec) : simplify(samples, spec);
    if (spec.mode === "helix" && parts.length < Math.abs(spec.turns) * 3) warnings.add("\u87BA\u65CB\u6BCF\u5708\u4E0D\u8DB3 3 \u6BB5\uFF0C\u73AF\u7ED5\u5F62\u6001\u7F3A\u5931");
    const plane2 = [2, 1, 0].find((k) => samples.every((p) => Math.abs(p[k] - samples[0][k]) < EPS));
    const normal = rotation2 === "free" && parts.length > 1 ? pathNormal(samples, plane2) : axes2[plane2];
    for (const [i, part] of parts.entries()) {
      const delta = sub(part.b, part.a), t = unit(delta);
      const frame3 = rotation2 === "free" ? freeFrame(t, parts[i - 1], normal) : limitedFrame(t, rotation2, plane2);
      Object.assign(part, { t, size: length2(delta), before: 0, after: 0 }, frame3);
      if (i) relieve(parts[i - 1], part, tolerance2);
    }
    const closed = parts.length > 2 && length2(sub(parts[0].a, parts.at(-1).b)) <= EPS;
    if (closed) relieve(parts.at(-1), parts[0], tolerance2, parts[1]);
    for (let i = closed ? 0 : 1; i < parts.length; i++) join(parts.at(i - 1), parts[i], tolerance2, warnings);
    const error = Math.max(...parts.map((p) => p.error));
    if (error > tolerance2 + EPS) warnings.add(`\u8DEF\u5F84\u8D85\u51FA\u5BB9\u5DEE\uFF0C\u5DF2\u7528 ${parts.length}/${maxCubes} \u76D2\uFF1B\u68C0\u67E5\u5F2F\u6298\u548C\u5BBD\u5EA6\u53D8\u5316`);
    return { cubes: parts.map(cube), error, warnings: [...warnings], samples: samples.length };
  }

  // desktop/curve-profile.js
  /*! polygon-clipping | Copyright (c) 2018 Mike Fogel, 2016 Alexander Milevski
   * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
   * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
   */
  var EPS2 = 1e-7;
  var round2 = (v) => Math.round(v * 1e8) / 1e8;
  var mix2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  var cross3 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  var edges = (ring2) => ring2.map((a, i) => [a, ring2[(i + 1) % ring2.length]]);
  var area = (ring2) => Math.abs(edges(ring2).reduce((sum, [a, b]) => sum + cross3(ring2[0], a, b), 0)) / 2;
  var totalArea = (polygons) => polygons.reduce((sum, [outer, ...holes]) => sum + area(outer) - holes.reduce((s, h) => s + area(h), 0), 0);
  function distance(p, a, b) {
    const x = b[0] - a[0], y = b[1] - a[1], d = x * x + y * y;
    const t = d ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / d)) : 0;
    return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y);
  }
  function simplify2(points2, tolerance2) {
    const result = [points2[0]], stack = [[0, points2.length - 1]];
    while (stack.length) {
      const [a, b] = stack.pop();
      let max = tolerance2, index2;
      for (let i = a + 1; i < b; i++) {
        const d = distance(points2[i], points2[a], points2[b]);
        if (d > max) {
          max = d;
          index2 = i;
        }
      }
      if (index2) stack.push([index2, b], [a, index2]);
      else result.push(points2[b]);
    }
    return result;
  }
  function planarPath(spec, limits) {
    const samples = samplePath(spec);
    const normal = [2, 1, 0].find((i) => samples.every((p) => Math.abs(p[i] - samples[0][i]) < EPS2));
    if (normal === void 0 || spec.endWidth !== void 0 && spec.endWidth !== spec.width && spec.depth === void 0) return;
    const [u, v] = [0, 1, 2].filter((i) => i !== normal);
    const points2 = simplify2(samples.map((p) => [p[u], p[v]]), spec.tolerance / 10);
    if (points2.length > 64 || dist(points2[0], points2.at(-1)) < EPS2) return;
    const arc = [0], normals = [];
    for (let i = 1; i < points2.length; i++) {
      const a = points2[i - 1], b = points2[i], len = dist(a, b);
      if (len < EPS2) return;
      arc.push(arc.at(-1) + len);
      normals.push([(a[1] - b[1]) / len, (b[0] - a[0]) / len]);
    }
    const upper = [], lower = [];
    for (let i = 0; i < points2.length; i++) {
      const a = normals[i - 1] ?? normals[0], b = normals[i] ?? normals.at(-1);
      const cosine = a[0] * b[0] + a[1] * b[1];
      if (cosine < -0.5) return;
      const half = (spec.width + ((spec.endWidth ?? spec.width) - spec.width) * arc[i] / arc.at(-1)) / 2;
      const shift2 = a.map((n, k) => (n + b[k]) * half / (1 + cosine));
      upper.push(points2[i].map((x, k) => x + shift2[k]));
      lower.push(points2[i].map((x, k) => x - shift2[k]));
    }
    const result = fitProfile({ upper, lower, depth: spec.depth ?? spec.width, offset: samples[0][normal], plane: ["yz", "xz", "xy"][normal], maxCubes: spec.maxCubes, tolerance: spec.tolerance }, limits);
    result.warnings.unshift("\u65CB\u8F6C\u53D7\u9650\uFF0C\u6539\u7528\u53CC\u8FB9\u8F6E\u5ED3\u62DF\u5408\uFF1Berror \u6309\u8F6E\u5ED3\u8BA1\u7B97");
    return result;
  }
  function profilePoints({ outline, upper, lower, interpolation: interpolation2 = "linear", tolerance: tolerance2 }) {
    function rail(points3) {
      if (!Array.isArray(points3) || points3.length < 2 || points3.length > 64 || !points3.every((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) throw Error("\u4F20 outline \u6216\u540C\u65F6\u4F20 upper\u3001lower\uFF0C\u6BCF\u7EC4 2\u201364 \u4E2A\u6709\u9650\u4E8C\u7EF4\u70B9\uFF0C\u53CC\u8FB9\u540C\u5411\u6392\u5217");
      if (interpolation2 === "linear") return points3;
      const samples = samplePath({ mode: "path", points: points3.map((p) => [...p, 0]), interpolation: interpolation2 });
      return simplify2(samples.map((p) => p.slice(0, 2)), tolerance2 / 10);
    }
    if (outline && (upper || lower)) throw Error("profile \u53EA\u4F20 outline\uFF0C\u6216\u540C\u65F6\u4F20 upper\u3001lower");
    const points2 = outline ? rail(outline) : [...rail(upper), ...rail(lower).slice().reverse()];
    const ring2 = points2.filter((p, i) => dist(p, points2[(i + 1) % points2.length]) > EPS2).map((p) => p.map(round2));
    if (ring2.length < 3 || ring2.length > 128) throw Error(`\u8F6E\u5ED3\u91C7\u6837\u53BB\u91CD\u540E\u6709 ${ring2.length} \u4E2A\u9876\u70B9\uFF0C\u9700 3\u2013128 \u4E2A\uFF1B${ring2.length < 3 ? "\u8865\u5145\u4E0D\u540C\u7684\u9876\u70B9" : "\u51CF\u5C11\u63A7\u5236\u70B9\u6216\u589E\u5927 tolerance"}`);
    const segments = edges(ring2);
    for (const [i, [a, b]] of segments.entries()) {
      const next = ring2[(i + 2) % ring2.length];
      if (distance(next, a, b) < EPS2 || distance(a, b, next) < EPS2) throw Error(`\u8F6E\u5ED3\u5728\u91C7\u6837\u70B9 [${b}] \u6298\u8FD4\u6216\u91CD\u53E0\uFF1B\u8C03\u6574\u76F8\u90BB\u70B9\u987A\u5E8F`);
      for (let j = i + 2; j < ring2.length; j++) {
        if (i === 0 && j === ring2.length - 1) continue;
        const [c, d] = segments[j];
        if (cross3(a, b, c) * cross3(a, b, d) < 0 && cross3(c, d, a) * cross3(c, d, b) < 0 || Math.min(distance(a, c, d), distance(b, c, d), distance(c, a, b), distance(d, a, b)) < EPS2) throw Error(`\u8F6E\u5ED3\u81EA\u4EA4\u6216\u76F8\u5207\uFF1A\u91C7\u6837\u8FB9 [${a}]\u2192[${b}] \u4E0E [${c}]\u2192[${d}]\uFF1B\u8C03\u6574\u8FB9\u754C\u70B9\u987A\u5E8F`);
      }
    }
    if (area(ring2) < EPS2) throw Error(`\u8F6E\u5ED3\u9762\u79EF\u9700 \u2265 ${EPS2}\uFF1B\u589E\u5927\u8F6E\u5ED3\u6216\u79FB\u5F00\u5171\u7EBF\u9876\u70B9`);
    return ring2;
  }
  function angles2(ring2, rotation2) {
    if (rotation2 === "none") return [0];
    if (rotation2 === "java") return [0, 45, 22.5, -22.5];
    const result = [0];
    const sorted = edges(ring2).map(([a, b]) => ({ a, b, size: dist(a, b) })).sort((a, b) => b.size - a.size);
    for (const { a, b } of sorted) {
      const angle = round2((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 225) % 90 - 45);
      if (result.every((v) => Math.abs(v - angle) > 0.05)) result.push(angle);
      if (result.length === 12) break;
    }
    return result;
  }
  function slabs(ring2, tolerance2) {
    const xs = [...new Set(ring2.map((p) => round2(p[0])))].sort((a, b) => a - b);
    const sides6 = edges(ring2).filter(([a, b]) => a[0] !== b[0]);
    const bands = [];
    for (let i = 1; i < xs.length; i++) {
      const start = xs[i - 1], end = xs[i], mid = (start + end) / 2;
      if (end - start < EPS2) continue;
      const hits = sides6.filter(([a, b]) => a[0] > mid !== b[0] > mid).map(([a, b]) => {
        const slope = (b[1] - a[1]) / (b[0] - a[0]);
        return (x) => a[1] + (x - a[0]) * slope;
      }).sort((a, b) => a(mid) - b(mid));
      if (hits.length % 2) throw Error("\u8F6E\u5ED3\u6295\u5F71\u4E0E\u626B\u63CF\u7EBF\u7684\u4EA4\u70B9\u6570\u4E3A\u5947\u6570\uFF1B\u5408\u5E76\u76F8\u90BB\u7684\u8FC7\u8FD1\u9876\u70B9");
      const change2 = Math.max(0, ...hits.map((f) => Math.abs(f(end) - f(start))));
      const count = Math.max(1, Math.min(Math.ceil(Math.min(change2, end - start) / tolerance2), Math.ceil(96 / xs.length)));
      for (let k = 0; k < count; k++) {
        const x = start + (end - start) * k / count, y = start + (end - start) * (k + 1) / count;
        const intervals = [];
        for (let j = 0; j < hits.length; j += 2) {
          const low = hits[j], high = hits[j + 1];
          const bound = (f, sign) => {
            const exact = Math.max(sign * f(x), sign * f(y));
            return sign * (exact - Math.min(tolerance2 * 0.55, Math.abs(f(x) - f(y)) * 0.5));
          };
          intervals.push([bound(low, 1), bound(high, -1), Math.max(low(x), low(y)), Math.min(high(x), high(y))]);
        }
        bands.push({ x, y, intervals });
      }
    }
    return bands;
  }
  function frame(angle) {
    const c = Math.cos(angle * Math.PI / 180), s = Math.sin(angle * Math.PI / 180);
    return { angle, local: ([x, y]) => [round2(c * x + s * y), round2(c * y - s * x)], world: (x, y) => [round2(c * x - s * y), round2(c * y + s * x)] };
  }
  function candidates(ring2, angle, tolerance2) {
    const basis = frame(angle), bands = slabs(ring2.map(basis.local), tolerance2);
    const list4 = [];
    for (let start = 0; start < bands.length; start++) {
      let spans = [[-Infinity, Infinity, -Infinity, Infinity]];
      const x = bands[start].x;
      for (let i = start; i < bands.length && spans.length; i++) {
        const { y, intervals } = bands[i], next = [];
        for (const [a, b, c, d] of spans) for (const [l, h, lower, upper] of intervals) {
          const lo = Math.max(a, l), hi = Math.min(b, h);
          if (hi - lo <= EPS2) continue;
          const minimum = Math.max(c, lower), maximum = Math.min(d, upper);
          next.push([lo, hi, minimum, maximum]);
          if (bands[i + 1]?.intervals.some(([u, v]) => u <= lo + EPS2 && v >= hi - EPS2)) continue;
          if (start && bands[start - 1].intervals.some(([u, v]) => u <= lo + EPS2 && v >= hi - EPS2)) continue;
          const pad = minimum - lo + hi - maximum > EPS2 ? Math.max(0, Math.min(tolerance2 * 0.8, (y - x) * 0.25) - (hi - lo)) / 2 : 0;
          list4.push({ basis, x, y, lo: lo - pad, hi: hi + pad, minimum, maximum, area: (y - x) * (hi - lo + 2 * pad) });
        }
        spans = next;
      }
    }
    return list4.sort((a, b) => b.area - a.area).slice(0, 600);
  }
  function polygon({ basis, x, y, lo, hi }) {
    return [basis.world(x, lo), basis.world(y, lo), basis.world(y, hi), basis.world(x, hi)];
  }
  function separate(rect, placed, relief2) {
    const r = { ...rect }, levels = /* @__PURE__ */ new Set();
    const inset = (key, sign, p) => {
      if (Math.abs(r[key] - p[key]) < relief2 - EPS2) r[key] = p[key] + sign * relief2;
    };
    for (const p of placed) {
      if (p.basis.angle === r.basis.angle) {
        if (Math.min(r.hi, p.hi) - Math.max(r.lo, p.lo) > EPS2) {
          inset("x", 1, p);
          inset("y", -1, p);
        }
        if (Math.min(r.y, p.y) - Math.max(r.x, p.x) > EPS2) {
          inset("lo", 1, p);
          inset("hi", -1, p);
        }
      }
    }
    if (r.y - r.x <= EPS2 || r.hi - r.lo <= EPS2) return;
    for (const p of placed) {
      if ([r, p].every((q, i) => {
        const pts = polygon(i ? r : p).map(q.basis.local);
        return [[q.x, q.y], [q.lo, q.hi]].every(([lo, hi], j) => {
          const values = pts.map((a) => a[j]);
          return Math.min(hi, Math.max(...values)) - Math.max(lo, Math.min(...values)) > EPS2;
        });
      })) levels.add(p.level);
    }
    r.connected = levels.size > 0;
    r.level = 0;
    while (levels.has(r.level)) r.level++;
    return r;
  }
  function cube2(r, { depth, plane: plane2 = "xy", offset = 0 }, relief2) {
    const [u, v] = [...plane2].map((c) => "xyz".indexOf(c)), k = 3 - u - v;
    const origin = [], half = [], rotation2 = [0, 0, 0];
    [origin[u], origin[v]] = r.basis.world((r.x + r.y) / 2, (r.lo + r.hi) / 2);
    origin[k] = offset;
    half[u] = (r.y - r.x) / 2;
    half[v] = (r.hi - r.lo) / 2;
    half[k] = depth / 2 - relief2 * r.level;
    rotation2[k] = (k === 1 ? -1 : 1) * r.basis.angle || 0;
    return { origin, rotation: rotation2, from: origin.map((x, i) => round2(x - half[i])), to: origin.map((x, i) => round2(x + half[i])) };
  }
  function discPoints({ center: [x, y], radius: radius2, sides: sides6, phase }) {
    return Array.from({ length: sides6 }, (_, i) => {
      const a = phase * Math.PI / 180 + (2 * i - 1) * Math.PI / sides6;
      return [round2(x + radius2 * Math.cos(a)), round2(y + radius2 * Math.sin(a))];
    });
  }
  function fitDisc(spec, { rotation: rotation2 }) {
    const { center, radius: radius2, sides: sides6, phase, maxCubes, depth } = spec;
    const count = sides6 === 4 ? 1 : sides6 / 2;
    const a = Math.PI / sides6, apothem = radius2 * Math.cos(a), half = radius2 * Math.sin(a);
    const relief2 = 0.011, inset = (count - 1) * relief2;
    if (maxCubes < count) throw Error(`sides=${sides6} \u7684\u5706\u76D8\u9700 maxCubes \u2265 ${count}\uFF0C\u5F53\u524D\u4E3A ${maxCubes}`);
    if (depth <= 2 * inset + EPS2) throw Error(`\u5706\u76D8\u539A\u5EA6\u4E0D\u8DB3\u4EE5\u9519\u5F00\u7AEF\u9762\uFF1Adepth=${depth}\uFF0C\u5EFA\u8BAE\u589E\u81F3 ${round2(2 * inset + 1e-5)} \u6216\u66F4\u5927`);
    const cubes = Array.from({ length: count }, (_, i) => {
      const angle = phase + i * 360 / sides6, quarter = Math.round(angle / 90);
      const tilt = angle - quarter * 90;
      if (rotation2 === "none" && Math.abs(tilt) > EPS2 || rotation2 === "java" && Math.abs(tilt - Math.round(tilt / 22.5) * 22.5) > EPS2) {
        throw Error(`\u5706\u76D8\u65CB\u8F6C\u9650\u5236\uFF1A${rotation2 === "none" ? "sides=4\uFF0Cphase \u4E3A 90\xB0 \u7684\u500D\u6570" : "sides \u53EF\u9009 4\u30018\u300116\uFF0Cphase \u4E3A 22.5\xB0 \u7684\u500D\u6570"}\uFF1B\u4FDD\u7559\u5F53\u524D\u53C2\u6570\u9700\u81EA\u7531\u65CB\u8F6C`);
      }
      const basis = frame(rotation2 === "free" ? tilt : Math.round(tilt / 22.5) * 22.5);
      const [x, y] = basis.local(center), [u, v] = quarter % 2 ? [half, apothem] : [apothem, half];
      const level = Math.min(2 * i, 2 * (count - i) - 1);
      return cube2({ basis, x: x - u, y: x + u, lo: y - v, hi: y + v, level }, spec, relief2);
    });
    const metrics = { method: "diameters", corners: sides6, radialError: radius2 - apothem, gap: 0, notch: 0, outside: 0, missingArea: 0, extraArea: 0, islands: 1, holes: 0 };
    return { cubes, metrics, samples: sides6, error: inset, warnings: [] };
  }
  function witnesses(ring2, tolerance2) {
    const result = [];
    const perimeter = edges(ring2).reduce((sum, [a, b]) => sum + dist(a, b), 0);
    for (const [a, b] of edges(ring2)) {
      const n = Math.max(1, Math.ceil(dist(a, b) / Math.max(tolerance2 / 2, perimeter / 480)));
      for (let i = 0; i < n; i++) result.push(mix2(a, b, i / n));
    }
    return result;
  }
  function boxDistance({ x, y, lo, hi }, [a, b]) {
    return Math.hypot(Math.max(x - a, a - y, 0), Math.max(lo - b, b - hi, 0));
  }
  function measure(target, placed, points2, union, tolerance2) {
    const missing = import_polygon_clipping.default.difference([target], union), extra = import_polygon_clipping.default.difference(union, [target]);
    let gap2 = 0, outside = 0, notch = 0, worst;
    const boundary = edges(target);
    for (const p of points2) gap2 = Math.max(gap2, Math.min(...placed.map((r) => boxDistance(r, r.basis.local(p)))));
    for (const [ring2] of union) for (const p of witnesses(ring2, tolerance2)) {
      const d = Math.min(...boundary.map(([a, b]) => distance(p, a, b)));
      let inside = false;
      for (const [a, b] of boundary) if (a[1] > p[1] !== b[1] > p[1] && p[0] < a[0] + (p[1] - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) inside = !inside;
      if (inside) {
        if (d > notch) {
          notch = d;
          worst = p;
        }
      } else outside = Math.max(outside, d);
    }
    return { gap: gap2, notch, outside, worst, missingArea: totalArea(missing), extraArea: totalArea(extra), islands: union.length, holes: union.reduce((n, p) => n + p.slice(1).filter((h) => area(h) > EPS2).length, 0) };
  }
  function fitRail(path2, rotation2, margin) {
    const step = (path2.at(-1)[0] - path2[0][0]) / 72;
    const points2 = [path2[0]];
    for (let k = 1; k < path2.length; k++) {
      const a = path2[k - 1], b = path2[k], n = Math.ceil((b[0] - a[0]) / step);
      for (let j = 1; j < n; j++) points2.push(mix2(a, b, j / n));
      points2.push(b);
    }
    const states = [{ cost: 0 }], legal = [0, Math.SQRT2 - 1, 1, Math.SQRT2 + 1];
    for (let j = 1; j < points2.length; j++) {
      const [x, y] = points2[j];
      for (let i = 0; i < j; i++) {
        if (!states[i]) continue;
        const [u, v] = points2[i], slope = (y - v) / (x - u);
        for (const m of rotation2 === "free" ? [slope] : slope === 0 ? [0] : legal.map((k) => Math.sign(slope) * k)) {
          let lo = Infinity, hi = -Infinity;
          for (let k = i; k <= j; k++) {
            const h = points2[k][1] - points2[k][0] * m;
            lo = Math.min(lo, h);
            hi = Math.max(hi, h);
          }
          const error = (hi - lo) / (2 * Math.hypot(1, m));
          if (error > margin) continue;
          const cost = states[i].cost + (states[i].m === m ? 2.3 : 1) + 0.32 * (error / margin) ** 2;
          if (!states[j] || cost < states[j].cost) states[j] = { cost, i, m, b: (lo + hi) / 2 };
        }
      }
    }
    const lines = [];
    for (let j = points2.length - 1; j > 0; ) {
      const line = states[j];
      if (!line) return;
      lines.unshift(line);
      j = line.i;
    }
    const spans = [];
    let start = points2[0][0];
    for (const [i, line] of lines.entries()) {
      const next = lines[i + 1], { m, b } = line;
      if (!next) {
        spans.push({ m, b, start, end: points2.at(-1)[0] });
        break;
      }
      const x = points2[next.i][0], delta = next.m * x + next.b - (m * x + b);
      const joint = x + delta / (m - next.m);
      if (joint > start && joint < points2[lines[i + 2]?.i ?? points2.length - 1][0]) {
        spans.push({ m, b, start, end: joint });
        start = joint;
      } else {
        const bevel = m * delta < 0 && next.m * delta < 0 ? 0 : Math.sign(delta) * (Math.max(Math.abs(m), Math.abs(next.m)) < 0.4 ? Math.SQRT2 - 1 : 1);
        const left = x - delta / (2 * (bevel - m)), right = x + delta / (2 * (bevel - next.m));
        if (!(start < left && left < right && right < points2[lines[i + 2]?.i ?? points2.length - 1][0])) return;
        spans.push({ m, b, start, end: left }, { m: bevel, b: b + (m - bevel) * left, start: left, end: right });
        start = right;
      }
    }
    return spans;
  }
  function railsOf(ring2) {
    const range = (i) => Math.max(...ring2.map((p) => p[i])) - Math.min(...ring2.map((p) => p[i]));
    const swap = range(1) > range(0);
    const project3 = ([x, y]) => swap ? [y, x] : [x, y];
    const pts = ring2.map(project3), xs = pts.map((p) => p[0]);
    const left = xs.indexOf(Math.min(...xs)), right = xs.indexOf(Math.max(...xs));
    const rails = [1, -1].map((step) => {
      const path2 = [pts[left]];
      for (let i = left; i !== right; ) {
        i = (i + step + pts.length) % pts.length;
        path2.push(pts[i]);
      }
      if (path2[0][0] === path2[1][0]) path2.shift();
      if (path2.at(-1)[0] === path2.at(-2)?.[0]) path2.pop();
      return path2;
    });
    if (rails.some((path2) => path2.length < 2 || path2.some(([x], i) => i && x <= path2[i - 1][0]))) return;
    const height = (path2) => path2.slice(1).reduce((s, [x, y], i) => s + (x - path2[i][0]) * (y + path2[i][1]), 0);
    rails.sort((a, b) => height(a) - height(b));
    return { rails, project: project3, swap };
  }
  function capTip(paths, rails, left, width) {
    const index2 = left ? 0 : -1, key = left ? "start" : "end", sign = left ? -1 : 1;
    const [x, y] = rails[0].at(index2);
    if (Math.abs(rails[1].at(index2)[1] - y) > EPS2) return;
    const [bottom, top] = paths.map((p) => p.at(index2));
    if ((bottom.m - top.m) * sign <= EPS2 || 1 + bottom.m * top.m <= EPS2) return;
    const lower = Math.abs(bottom.m) >= Math.abs(top.m);
    const owner = lower ? bottom : top, other = lower ? top : bottom;
    const previous = paths[lower ? 1 : 0].at(left ? 1 : -2);
    if (!previous || Math.abs(other.m - previous.m) < EPS2) return;
    const d = (lower ? 1 : -1) * width / Math.hypot(1, owner.m);
    const end = x - owner.m * d;
    const offset = owner.m * x + owner.b + d - end * other.m;
    const join2 = (previous.b - offset) / (other.m - previous.m);
    if ((end - join2) * sign < width || (join2 - previous[key]) * sign < -0.5 * (previous.end - previous.start)) return;
    other.b = offset;
    other[key] = end;
    previous[key] = other[left ? "end" : "start"] = join2;
    owner.cap = true;
  }
  function railBoxes({ rails, project: project3, swap }, rotation2, tolerance2, margin, relief2, width, maxCubes) {
    const paths = rails.map((r) => fitRail(r, rotation2, margin));
    if (paths.some((p) => !p) || paths[0].length + paths[1].length > maxCubes) return;
    capTip(paths, rails, true, width);
    capTip(paths, rails, false, width);
    const sides6 = paths.flat().map(({ m, b, start, end }) => [[start, m * start + b], [end, m * end + b]]);
    const placed = [];
    for (const [index2, path2] of paths.entries()) for (const [j, { start, end, m, b, cap }] of path2.entries()) {
      const scale2 = Math.hypot(1, m), dir = index2 ? -1 : 1;
      const u = (x2) => x2 * scale2 + b * m / scale2;
      const v = b / scale2;
      const segments = sides6.map((pair3) => pair3.map(([x2, y2]) => [(x2 + m * y2) / scale2, dir * ((y2 - m * x2) / scale2 - v)]));
      const extend = (other) => other ? Math.min(width, 0.3 * (other.end - other.start)) : 0;
      const prev = path2[j - 1], next = path2[j + 1];
      let lo = u(start) - (dir * (prev?.m - m) > EPS2 ? extend(prev) : 0);
      let hi = u(end) + (dir * (m - next?.m) > EPS2 ? extend(next) : 0);
      const middle = u((start + end) / 2);
      for (const [[x2, y2], [s2, t2]] of segments) {
        if (Math.max(y2, t2) <= EPS2 || Math.min(y2, t2) >= width) continue;
        const clip = (a2, b2, h, k) => h >= 0 && h <= width ? a2 : a2 + (b2 - a2) * (Math.max(0, Math.min(width, h)) - h) / (k - h);
        const a = clip(x2, s2, y2, t2), z = clip(s2, x2, t2, y2);
        if (Math.max(a, z) < middle) lo = Math.max(lo, a, z);
        else hi = Math.min(hi, a, z);
      }
      let depth = cap ? width : Infinity;
      for (const [[x2, y2], [s2, t2]] of segments) {
        if (Math.abs(s2 - x2) < EPS2 || Math.max(y2, t2) <= EPS2) continue;
        const a = Math.max(lo, Math.min(x2, s2)), z = Math.min(hi, Math.max(x2, s2));
        if (a >= z - EPS2) continue;
        const h = (p) => y2 + (t2 - y2) * (p - x2) / (s2 - x2);
        depth = Math.min(depth, h(a), h(z));
      }
      if (!Number.isFinite(depth) || depth < width - EPS2 || hi - lo < width) return;
      if (!prev && m * dir > 0 || !next && m * dir < 0) depth = Math.min(depth, tolerance2 * 0.8 * scale2 / Math.abs(m));
      depth = Math.max(width, depth - relief2 * 2);
      let angle = Math.atan(m) * 180 / Math.PI;
      if (swap) angle = 90 - angle;
      while (angle > 45) angle -= 90;
      while (angle < -45) angle += 90;
      const basis = frame(rotation2 === "java" ? Math.round(angle / 22.5) * 22.5 : angle);
      const local = (a, h) => basis.local(project3([(a - m * h) / scale2, (h + m * a) / scale2]));
      const [x, y] = local(lo, v), [s, t] = local(hi, v + dir * depth);
      const r = separate({ basis, x: Math.min(x, s), y: Math.max(x, s), lo: Math.min(y, t), hi: Math.max(y, t) }, placed, relief2);
      if (!r) return;
      placed.push(r);
    }
    return placed;
  }
  function fillHoles(boxes, union, relief2, maxCubes, width) {
    const envelope = [union[0][0]];
    const bases = [...new Map(boxes.map((r) => [r.basis.angle, r.basis])).values()].slice(0, 12);
    const bounds5 = (pts, k) => {
      const values = pts.map((p) => p[k]), lo = Math.min(...values), hi = Math.max(...values);
      const pad = Math.max(relief2, (width - hi + lo) / 2);
      return [lo - pad, hi + pad];
    };
    while (boxes.length < maxCubes) {
      const hole = union[0].slice(1).find((h) => area(h) > EPS2);
      if (!hole) break;
      let best, score = 0;
      const target = area(hole);
      search: for (const basis of bases) {
        const points2 = hole.map(basis.local);
        const [x, y] = bounds5(points2, 0), [lo, hi] = bounds5(points2, 1);
        const axis2 = y - x > hi - lo ? 0 : 1;
        for (const fraction of [1, 0.5, 0.25, 0.75]) {
          const cut = axis2 ? lo + (hi - lo) * fraction : x + (y - x) * fraction;
          const sections2 = [[], []];
          for (const [a, b] of edges(points2)) {
            sections2[Number(a[axis2] > cut)].push(a);
            if (a[axis2] > cut !== b[axis2] > cut) {
              const p = mix2(a, b, (cut - a[axis2]) / (b[axis2] - a[axis2]));
              sections2[0].push(p);
              sections2[1].push(p);
            }
          }
          for (const section2 of sections2) {
            if (!section2.length) continue;
            const [x2, y2] = bounds5(section2, 0), [lo2, hi2] = bounds5(section2, 1);
            const r = separate({ basis, x: x2, y: y2, lo: lo2, hi: hi2 }, boxes, relief2);
            if (!r) continue;
            const poly = [polygon(r)];
            if (totalArea(import_polygon_clipping.default.difference(poly, envelope)) > EPS2) continue;
            const gain = totalArea(import_polygon_clipping.default.intersection(poly, [hole]));
            if (gain > score + EPS2) {
              score = gain;
              best = r;
            }
            if (best && score >= target - EPS2) break search;
          }
        }
      }
      if (!best) break;
      boxes.push(best);
      union = import_polygon_clipping.default.union(union, [polygon(best)]);
    }
    return union;
  }
  function fitBands(ring2, points2, { depth, tolerance: tolerance2, maxCubes }, rotation2, relief2) {
    const options5 = angles2(ring2, rotation2).flatMap((a) => candidates(ring2, a, tolerance2));
    if (!options5.length) throw Error(`\u8F6E\u5ED3\u5185\u65E0\u5019\u9009\u65B9\u76D2\uFF1B\u51CF\u5C0F tolerance\uFF08\u5F53\u524D ${tolerance2}\uFF09\u6216\u52A0\u5BBD\u8F6E\u5ED3`);
    const remaining = new Set(points2.keys()), placed = [];
    const size2 = area(ring2), weight = size2 / points2.length;
    const interior = [];
    const xs = ring2.map((p) => p[0]), start = Math.min(...xs), step = (Math.max(...xs) - start) / 40;
    const sides6 = edges(ring2);
    for (let i = 0; i < 40; i++) {
      const x = start + (i + 0.5) * step;
      const ys = sides6.filter(([a, b]) => a[0] > x !== b[0] > x).map(([a, b]) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])).sort((a, b) => a - b);
      for (let j = 0; j < ys.length; j += 2) {
        const count = Math.max(1, Math.min(40, Math.ceil(640 * step * (ys[j + 1] - ys[j]) / size2)));
        const h = (ys[j + 1] - ys[j]) / count;
        for (let k = 0; k < count; k++) interior.push({ point: [x, ys[j] + (k + 0.5) * h], weight: step * h });
      }
    }
    const projections = /* @__PURE__ */ new Map();
    for (const r of options5) {
      if (!projections.has(r.basis)) projections.set(r.basis, [...points2, ...interior.map((p) => p.point)].map(r.basis.local));
      r.hits = [];
      projections.get(r.basis).forEach(([a, b], i) => {
        const dx = Math.max(r.x - a, a - r.y, 0), dy = Math.max(r.lo - b, b - r.hi, 0);
        if (dx * dx + dy * dy <= (i < points2.length ? tolerance2 * tolerance2 * 0.81 : EPS2 * EPS2)) r.hits.push(i);
      });
    }
    let union = [], metrics;
    while (placed.length < maxCubes) {
      let best;
      const repair = metrics?.notch > tolerance2 ? metrics.worst : null;
      for (const r of options5) {
        if (r.used) continue;
        r.score = r.hits.reduce((n, i) => n + (i < points2.length ? remaining.has(i) ? weight : 0 : interior[i - points2.length].weight), 0);
        if (repair && !boxDistance(r, r.basis.local(repair))) r.score += size2;
      }
      options5.sort((a, b) => b.score - a.score || b.area - a.area);
      let tries = 0;
      for (const r of options5) {
        if (r.used) continue;
        if (r.score <= EPS2 || tries >= 32) break;
        const exact = { ...r, lo: r.minimum, hi: r.maximum };
        const inside = !repair && exact.hi - exact.lo >= Math.min(r.hi - r.lo, tolerance2 * 0.75) - EPS2 && r.hits.every((i) => !remaining.has(i) || boxDistance(exact, projections.get(r.basis)[i]) <= tolerance2 * 0.68);
        const proposal = separate(inside ? exact : r, placed, relief2);
        if (!proposal || proposal.level * relief2 >= depth * 0.25) {
          r.used = true;
          continue;
        }
        if (placed.length && !proposal.connected) continue;
        tries++;
        const next = import_polygon_clipping.default.union(union, [polygon(proposal)]);
        if (next.length !== 1 || next[0].slice(1).some((h) => area(h) > EPS2)) continue;
        if (totalArea(next) - totalArea(union) <= EPS2) {
          r.used = true;
          continue;
        }
        if (repair && boxDistance(proposal, proposal.basis.local(repair)) > EPS2) continue;
        best = { r, proposal };
        union = next;
        break;
      }
      if (!best) break;
      best.r.used = true;
      const rect = best.proposal;
      placed.push(rect);
      for (const i of remaining) if (boxDistance(rect, rect.basis.local(points2[i])) <= tolerance2 * 0.9) remaining.delete(i);
      for (const p of interior) if (p.weight && boxDistance(rect, rect.basis.local(p.point)) <= EPS2) p.weight = 0;
      if (!remaining.size || placed.length === maxCubes) {
        metrics = measure(ring2, placed, points2, union, tolerance2);
        if (metrics.notch <= tolerance2 + EPS2) break;
      }
    }
    if (!placed.length) throw Error(`\u8F6E\u5ED3\u672A\u80FD\u653E\u5165\u9996\u4E2A\u65B9\u76D2\uFF1B\u52A0\u5BBD\u8F6E\u5ED3\u6216\u51CF\u5C0F tolerance\uFF08\u5F53\u524D ${tolerance2}\uFF09`);
    return { placed, union, metrics };
  }
  function finish({ placed, union, metrics }, ring2, points2, relief2, spec, method) {
    const { tolerance: tolerance2 } = spec;
    metrics ??= measure(ring2, placed, points2, union, tolerance2);
    const error = Math.max(metrics.gap, metrics.notch, metrics.outside, ...placed.map((r) => r.level * relief2));
    metrics.method = method;
    const visible4 = union[0][0].filter((p, i, a) => !i || dist(p, a[i - 1]) > EPS2);
    metrics.corners = simplify2(visible4, Math.min(tolerance2 / 10, 0.025)).length - 1;
    const warnings = [];
    if (error > tolerance2 + EPS2) warnings.push("\u8F6E\u5ED3\u8D85\u5DEE\uFF1A\u68C0\u67E5 metrics \u7684 gap\uFF08\u7F3A\u53E3\uFF09\u3001notch\uFF08\u5185\u51F9\uFF09\u3001outside\uFF08\u5916\u51F8\uFF09\u548C\u539A\u5EA6\u8BA9\u5C42");
    if (metrics.islands > 1 || metrics.holes) warnings.push("\u52A0\u5BBD\u8F6E\u5ED3\u7A84\u6BB5\u6216\u589E\u52A0\u62DF\u5408\u76D2\u6570\u4EE5\u8FDE\u901A\u3001\u8865\u5B54");
    return { cubes: placed.map((r) => cube2(r, spec, relief2)), error, metrics, warnings, samples: points2.length };
  }
  function fitProfile(spec, { rotation: rotation2 }) {
    const { depth, tolerance: tolerance2, maxCubes } = spec;
    const ring2 = profilePoints(spec), points2 = witnesses(ring2, tolerance2);
    const relief2 = Math.min(0.011, depth / 50, tolerance2 / 12);
    const best = finish(fitBands(ring2, points2, spec, rotation2, relief2), ring2, points2, relief2, spec, "bands");
    if (rotation2 === "none" || best.metrics.missingArea + best.metrics.extraArea < EPS2 || best.metrics.corners <= 5 && !best.warnings.length) return best;
    const rails = railsOf(ring2);
    if (!rails) return best;
    const width = tolerance2 * 0.82;
    for (const ratio of [0.82, 0.65, 0.94]) {
      const placed = railBoxes(rails, rotation2, tolerance2, tolerance2 * ratio, relief2, width, maxCubes);
      if (!placed) continue;
      let union = import_polygon_clipping.default.union(...placed.map((r) => [polygon(r)]));
      if (union.length !== 1) continue;
      union = fillHoles(placed, union, relief2, maxCubes, width);
      if (placed.some((r) => r.level * relief2 >= depth * 0.25)) continue;
      const fit = finish({ placed, union }, ring2, points2, relief2, spec, "rails");
      if (fit.warnings.length) continue;
      if (best.warnings.length || fit.metrics.corners < best.metrics.corners) return fit;
    }
    return best;
  }

  // desktop/curve-sphere.js
  var { PI, sin, cos, hypot } = Math;
  function layout(bands, budget) {
    const step = PI / (2 * bands + 1), half = step / 2;
    const rows = Array.from({ length: bands }, (_, i) => ({ low: i * step, lat: (i + 0.5) * step, n: 5 }));
    const priority = (r) => cos(r.low) ** 0.7 / r.n;
    for (let count = 5 * bands + 1; count + 2 <= budget; count += 2) {
      const row = rows.reduce((a, b) => priority(a) > priority(b) ? a : b);
      row.n += 2;
    }
    let bound = 1;
    for (const r of rows) {
      const alpha = PI / r.n;
      r.w = cos(r.low) * sin(alpha);
      r.h = sin(half) + cos(r.low + step) * sin(r.lat) * (1 - cos(alpha));
      bound = Math.max(bound, hypot(1, r.w, r.h));
    }
    const last = rows.at(-1);
    const cap = Math.max(1, sin(last.lat) + last.h * cos(last.lat));
    bound = Math.max(bound, hypot(cap, sin(half), sin(half)));
    return { rows, cap, half, bound };
  }
  function plan2({ radius: radius2, maxCubes }) {
    let best;
    for (let n = 2; n * 5 + 1 <= maxCubes; n++) {
      const candidate = layout(n, maxCubes);
      if (!best || candidate.bound < best.bound) best = candidate;
    }
    if (!best) throw Error(`sphere \u7684 maxCubes \u9700\u4E3A 11\u2013128\uFF0C\u5F53\u524D\u4E3A ${maxCubes}`);
    return { ...best, scale: 2 * radius2 / (1 + best.bound) };
  }
  function spherePoints(spec) {
    const { rows } = plan2(spec), { origin, radius: radius2 } = spec;
    const points2 = [];
    function ends(v) {
      for (const sign of [1, -1]) points2.push(origin.map((x, i) => x + sign * radius2 * v[i]));
    }
    for (const [i, row] of rows.entries()) for (let j = 0; j < row.n; j++) {
      const yaw = azimuth(i, j, row.n);
      ends([sin(yaw) * cos(row.lat), sin(row.lat), cos(yaw) * cos(row.lat)]);
    }
    ends([0, 1, 0]);
    return points2;
  }
  var azimuth = (i, j, n) => 2 * PI * ((j + i * (Math.sqrt(5) - 1) / 2) % n / n - 0.5);
  function fitSphere(spec, { rotation: rotation2 }) {
    if (rotation2 !== "free") throw Error("sphere \u9700\u652F\u6301\u591A\u8F74\u81EA\u7531\u65CB\u8F6C\u7684\u683C\u5F0F\uFF0C\u4E14 axisOnly \u4E3A false \u6216\u7701\u7565");
    const { rows, scale: scale2, cap, half, bound } = plan2(spec), cubes = [];
    const box2 = (sizes2, rotation3) => {
      const origin = spec.origin.slice();
      const corner = (sign) => origin.map((x, i) => x + sign * sizes2[i] * scale2);
      cubes.push({ origin, rotation: rotation3, from: corner(-1), to: corner(1) });
    };
    for (const [i, row] of rows.entries()) for (let j = 0; j < row.n; j++) {
      box2([row.w, 1, row.h], [90 - row.lat * 180 / PI, azimuth(i, j, row.n) * 180 / PI, 0]);
    }
    box2([sin(half), cap, sin(half)], [0, 0, 0]);
    const error = spec.radius - scale2;
    const metrics = { method: "latitude", sectors: rows.map((r) => r.n), innerRadius: scale2, outerRadius: scale2 * bound, radialError: error };
    return { cubes, metrics, samples: cubes.length * 2, error, warnings: [] };
  }

  // desktop/shapes.js
  var shapeHelp = `\u4EE5\u4E0B\u9AD8\u7EA7\u6A21\u5F0F\u9ED8\u8BA4 maxCubes:128\uFF0Cshape \u8FD4\u56DE\u8BEF\u5DEE\u5B9A\u4E49\u548C\u5206\u6BB5\u4FE1\u606F\uFF1Bsample \u8FD4\u56DE\u4E09\u7EF4\u53C2\u8003\u70B9\uFF0Csweep \u8FD4\u56DE\u8DEF\u5F84\u4E2D\u5FC3\u7EBF\u3002
loft\uFF1A2\u201364 \u4E2A\u5E73\u884C\u77E9\u5F62 sections\uFF0C\u4E2D\u5FC3\u6CBF axis:x/y/z \u4E25\u683C\u5355\u8C03\uFF08\u9ED8\u8BA4\u9009\u8DE8\u5EA6\u6700\u5927\u7684\u5355\u8C03\u8F74\uFF09\uFF0Csize \u6309\u5176\u4F59\u4E24\u8F74 XYZ \u987A\u5E8F\u3002\u793A\u4F8B\uFF1A{"mode":"loft","name":"body","axis":"z","sections":[{"center":[0,0,0],"size":[2,3]},{"center":[0,1,6],"size":[5,4]},{"center":[0,1,10],"size":[2,1]}]}
sweep\uFF1A\u4E8C\u7EF4\u95ED\u5408 outline \u6CBF\u4E09\u7EF4 points \u626B\u63A0\uFF0Cinterpolation \u53EA\u7528\u4E8E\u8DEF\u5F84\uFF1B\u622A\u9762\u5305\u56F4\u76D2\u4E2D\u5FC3\u5BF9\u9F50\u8DEF\u5F84\uFF0C\u8BEF\u5DEE\u6309\u622A\u9762\u548C\u4E2D\u5FC3\u7EBF\u5408\u8BA1\uFF0C\u5F2F\u6298\u642D\u63A5\u53E6\u67E5\u3002\u793A\u4F8B\uFF1A{"mode":"sweep","name":"rail","points":[[0,0,0],[6,0,0],[9,3,0]],"outline":[[-1,-1],[1,-1],[1,0],[0,0],[0,1],[-1,1]]}
ring/arc\uFF1Aplane\u3001center\u3001offset\u3001depth \u540C disc\uFF1B\u5916 radius\uFF0C\u5185 innerRadius\uFF1Bphase \u4E3A\u8D77\u59CB\u5F84\u5411\u89D2\uFF08\u5EA6\uFF09\uFF0Carc \u5FC5\u586B\u6709\u7B26\u53F7 angle\uFF080<\u7EDD\u5BF9\u503C\u2264360\uFF09\u3002tube\uFF1A\u7528\u8F74 start/end \u66FF\u4EE3\u5E73\u9762\u548C\u539A\u5EA6\u3002ring/tube \u53EF\u8BBE sides \u56FA\u5B9A\u58C1\u6BB5\u6570\u3002\u793A\u4F8B\uFF1A{"mode":"ring","name":"rim","radius":6,"innerRadius":5,"depth":2}
cylinder/cone/frustum\uFF1A\u5B9E\u5FC3\u5706\u67F1\u3001\u5706\u9525\u3001\u5706\u53F0\uFF0C\u7528\u4E09\u7EF4\u8F74\u7AEF\u70B9 start/end\u3001\u8D77\u59CB\u534A\u5F84 radius\u3001\u53EF\u9009 phase\uFF0C\u5706\u53F0\u53E6\u586B endRadius\u3002\u793A\u4F8B\uFF1A{"mode":"frustum","name":"base","start":[0,0,0],"end":[0,6,0],"radius":3,"endRadius":1}
ellipsoid\uFF1A\u4E09\u8F74\u534A\u5F84 radii\u3002capsule\uFF1Aradius\u3001\u542B\u5706\u5934\u603B\u957F height\u3001axis \u9ED8\u8BA4 y\u3002rounded_box\uFF1A\u5916\u5C3A\u5BF8 size\u3001\u5706\u89D2 radius\u3002\u4E09\u8005 origin \u4E3A\u4E2D\u5FC3\uFF0C\u9ED8\u8BA4\u539F\u70B9\u3002\u793A\u4F8B\uFF1A{"mode":"ellipsoid","name":"shell","radii":[3,2,5]}`;
  var EPS3 = 1e-8;
  var RAD = Math.PI / 180;
  var axes3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  var add2 = (a, b, t = 1) => a.map((x, i) => x + b[i] * t);
  var mix3 = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross4 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var unit2 = (a) => a.map((v) => v / Math.hypot(...a));
  var box = (origin, half, rotation2 = [0, 0, 0]) => ({ origin, from: add2(origin, half, -1), to: add2(origin, half), rotation: rotation2 });
  function loft({ sections: sections2, axis: axis2, maxCubes, tolerance: tolerance2 }, sample2) {
    if (!sections2) throw Error("loft \u9700\u8981 sections:[{center:[x,y,z],size:[\u5BBD,\u9AD8]},\u2026]");
    const span = (k2) => sections2.at(-1).center[k2] - sections2[0].center[k2];
    const k = (axis2 ? ["xyz".indexOf(axis2)] : [0, 1, 2]).sort((a, b) => Math.abs(span(b)) - Math.abs(span(a))).find((d) => sections2.slice(1).every(({ center }, i) => (center[d] - sections2[i].center[d]) * Math.sign(span(d)) > EPS3));
    if (k === void 0) throw Error("loft \u5404\u622A\u9762\u4E2D\u5FC3\u5728\u653E\u6837\u8F74\u4E0A\u987B\u4E25\u683C\u9012\u589E\u6216\u4E25\u683C\u9012\u51CF");
    const dims = [0, 1, 2].filter((d) => d !== k);
    if (sample2) return sections2.flatMap(({ center, size: size2 }) => [0, 1, 2, 3].map((j) => {
      const p = center.slice();
      dims.forEach((d, i) => {
        p[d] += size2[i] * ((j >> i & 1) - 0.5);
      });
      return p;
    }));
    const spans = sections2.slice(1).map((b, i) => {
      const a = sections2[i], delta = dims.map((d) => Math.abs(a.center[d] - b.center[d]));
      const displacement = Math.hypot(...delta.map((v, j) => v + Math.abs(a.size[j] - b.size[j]) / 2));
      const minimum = 1 + Math.floor(Math.max(...delta.map((v, j) => v / Math.min(a.size[j], b.size[j]))));
      return { a, b, minimum, displacement, count: 1 };
    });
    if (spans.length > maxCubes) throw Error(`loft \u6BCF\u4E24\u622A\u9762\u81F3\u5C11\u4E00\u76D2\uFF0C\u9700 maxCubes \u2265 ${spans.length}`);
    const priority = (p) => p.count < p.minimum ? Infinity : p.displacement / (2 * p.count);
    for (let n = spans.length; n < maxCubes; n++) {
      const worst = spans.reduce((a, b) => priority(a) >= priority(b) ? a : b);
      if (priority(worst) <= tolerance2) break;
      worst.count++;
    }
    const cubes = [], blockers = [];
    for (const { a, b, count } of spans) for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count, center = mix3(a.center, b.center, t), size2 = mix3(a.size, b.size, t), half = [];
      half[k] = Math.abs(b.center[k] - a.center[k]) / (2 * count);
      dims.forEach((d, j) => {
        half[d] = size2[j] / 2;
      });
      const c = box(center, half), prev = cubes.at(-1);
      if (!blockers.length && prev && dims.some((d) => Math.min(prev.to[d], c.to[d]) - Math.max(prev.from[d], c.from[d]) <= EPS3))
        blockers.push(`loft \u7B2C ${cubes.length}\u3001${cubes.length + 1} \u76D2\u65AD\u5F00\uFF1B\u589E\u52A0 maxCubes \u6216\u51CF\u5C0F\u6A2A\u5411\u504F\u79FB`);
      cubes.push(c);
    }
    const error = Math.max(...spans.map((s) => s.displacement / (2 * s.count)));
    return { cubes, error, samples: sections2.length * 4, blockers, warnings: [], shape: { metric: "\u622A\u9762\u89D2\u70B9\u6700\u5927\u504F\u5DEE", axis: "xyz"[k], layers: spans.map((s) => s.count) } };
  }
  function rounded2({ mode, radii, radius: radius2, origin = [0, 0, 0], size: size2, height, axis: axis2 = "y", maxCubes, tolerance: tolerance2 }, sample2) {
    const core = [0, 0, 0];
    if (mode === "ellipsoid") {
      if (!radii) throw Error("ellipsoid \u9700\u8981 radii:[rx,ry,rz]");
    } else {
      if (!radius2) throw Error(`${mode} \u9700\u8981 radius`);
      radii = [radius2, radius2, radius2];
      if (mode === "capsule") {
        if (!(height >= 2 * radius2)) throw Error("capsule \u7684 height \u987B\u5927\u4E8E\u7B49\u4E8E 2 \xD7 radius");
        core["xyz".indexOf(axis2)] = height / 2 - radius2;
      } else {
        if (!size2 || size2.some((v) => v < 2 * radius2)) throw Error("rounded_box \u7684 size \u5404\u8F74\u987B\u5927\u4E8E\u7B49\u4E8E 2 \xD7 radius");
        size2.forEach((v, i) => {
          core[i] = v / 2 - radius2;
        });
      }
    }
    if (sample2) {
      const points2 = [];
      for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8 - i; j++) {
        const dir = [i, j, 8 - i - j].map((x) => Math.sqrt(x / 8));
        for (let s = 0; s < 8; s++) points2.push(origin.map((x, k) => x + (s >> k & 1 ? 1 : -1) * (core[k] + dir[k] * radii[k])));
      }
      return points2;
    }
    let best;
    for (let n2 = 1; n2 * (n2 + 1) / 2 <= maxCubes; n2++) {
      const scale3 = 2 / (1 + Math.sqrt(1 + 2 / n2)), radial = Math.max(...radii) * (1 - scale3);
      const spread = Math.SQRT2 * (n2 - 1) / 2;
      let relief3 = n2 === 1 ? 0 : Math.min(0.011, Math.max(2e-5, (tolerance2 - radial) / spread));
      for (let i = 1; i < n2; i++) {
        const gap2 = Math.min(...radii) * scale3 * (Math.sqrt((i + 1) / n2) - Math.sqrt(i / n2));
        relief3 = Math.min(relief3, gap2 / (n2 - i + 0.5));
      }
      const error2 = radial + spread * relief3;
      if (!best || error2 < best.error) best = { n: n2, scale: scale3, relief: relief3, error: error2 };
      if (error2 <= tolerance2) break;
    }
    const { n, scale: scale2, relief: relief2, error } = best, cubes = [];
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n + 1 - i; j++) {
      const indices = [i, j, n + 2 - i - j];
      const half = indices.map((p, k) => core[k] + radii[k] * scale2 * Math.sqrt(p / n) + relief2 * (indices[(k + 1) % 3] - indices[(k + 2) % 3]) / 2);
      cubes.push(box(origin, half));
    }
    const warnings = relief2 > 0 && relief2 <= 0.01 ? ["\u540C\u7EA7\u76D2\u8BA9\u5C42\u4E0D\u8D85\u8FC7 0.01\uFF0C\u5EFA\u8BAE\u68C0\u67E5\u8FD1\u9762\u53CA\u5BFC\u51FA\u7CBE\u5EA6"] : [];
    return { cubes, error, samples: 360, warnings, shape: { metric: "\u8868\u9762\u8DDD\u79BB\u4E0A\u754C", suggestion: "\u51CF\u5C0F\u534A\u5F84\u6216\u653E\u5BBD tolerance", order: n, relief: relief2 } };
  }
  function oriented(center, half, [u, v, w], rotation2) {
    const k = w.findIndex((_, i) => Math.hypot(w[(i + 1) % 3], w[(i + 2) % 3]) < 1e-12);
    if (k >= 0) {
      const i = (k + 1) % 3, j = (k + 2) % 3, angle = Math.atan2(u[j], u[i]) / RAD, quarter = Math.round(angle / 90);
      let tilt = angle - quarter * 90;
      if (rotation2 !== "free") {
        const legal = rotation2 === "none" ? 0 : Math.round(tilt / 22.5) * 22.5;
        if (Math.abs(tilt - legal) > 1e-7) throw Error("\u622A\u9762\u65CB\u8F6C\u53D7\u9650\uFF0C\u8BF7\u8C03\u6574 phase \u6216\u6539\u7528\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F");
        tilt = legal;
      }
      const dims = [], angles3 = [0, 0, 0];
      dims[k] = half[2];
      dims[i] = half[quarter % 2 ? 1 : 0];
      dims[j] = half[quarter % 2 ? 0 : 1];
      angles3[k] = Math.abs(tilt) < EPS3 ? 0 : tilt;
      return box(center, dims, angles3);
    }
    if (rotation2 !== "free") throw Error("\u503E\u659C\u8F74\u9700\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F\uFF1B\u53D7\u9650\u683C\u5F0F\u8BF7\u4EE4 start/end \u6CBF\u5750\u6807\u8F74");
    const horizontal = Math.hypot(u[0], u[1]);
    return box(center, half, [
      horizontal < EPS3 ? 0 : Math.atan2(v[2], w[2]),
      Math.atan2(-u[2], horizontal),
      horizontal < EPS3 ? Math.atan2(-v[0], v[1]) : Math.atan2(u[1], u[0])
    ].map((a) => a / RAD));
  }
  function axisFrame(mode, start, end) {
    if (!start || !end) throw Error(`${mode} \u9700\u8981\u4E09\u7EF4\u8F74\u7AEF\u70B9 start/end`);
    const delta = add2(end, start, -1), depth = Math.hypot(...delta);
    if (depth < EPS3) throw Error(`${mode} \u7684 start/end \u4E0D\u5F97\u91CD\u5408`);
    const w = unit2(delta), ref2 = Math.abs(w[0]) > 0.99 ? axes3[1] : axes3[0];
    const u = unit2(add2(ref2, w, -dot3(ref2, w)));
    return { u, v: cross4(w, u), w, depth, origin: mix3(start, end, 0.5) };
  }
  var direction = (u, v, angle) => add2(u.map((x) => x * Math.cos(angle * RAD)), v, Math.sin(angle * RAD));
  function spindle({ mode, start, end, radius: radius2, endRadius, phase = 0, maxCubes, tolerance: tolerance2 }, sample2, rotation2) {
    const { u, v, w, depth } = axisFrame(mode, start, end);
    if (!radius2 || mode === "frustum" && !endRadius) throw Error(`${mode} \u9700\u8981 radius\uFF0C\u5706\u53F0\u53E6\u9700 endRadius`);
    endRadius ??= mode === "cone" ? 0 : radius2;
    const radial = (a) => direction(u, v, phase + a);
    const taper = Math.abs(endRadius - radius2);
    if (sample2) {
      const points2 = [];
      for (let i = 0; i <= 8; i++) for (let j = 0; j < 32; j++) points2.push(add2(mix3(start, end, i / 8), radial(j * 360 / 32), radius2 + (endRadius - radius2) * i / 8));
      return points2;
    }
    let best;
    for (let m = 2; m <= Math.max(2, maxCubes); m++) {
      const count2 = m === 2 ? 1 : m, step2 = 180 / m;
      if (rotation2 !== "free" && step2 % (rotation2 === "none" ? 90 : 22.5) > EPS3) continue;
      const halfStep2 = RAD * step2 / 2, c = Math.cos(halfStep2), scale3 = 2 / (1 + c);
      for (let layers2 = 1; layers2 * count2 <= maxCubes; layers2++) {
        const relief3 = count2 === 1 ? 0 : Math.min(0.011, depth / (4 * layers2 * count2), tolerance2 / (3 * count2));
        const error2 = Math.hypot(taper / (2 * layers2) + Math.max(radius2, endRadius) * (scale3 - 1), (count2 - 1) * relief3);
        const cost = layers2 * count2;
        if (!best || (best.error > tolerance2 ? error2 < best.error : error2 <= tolerance2 && (cost < best.cost || cost === best.cost && error2 < best.error)))
          best = { count: count2, layers: layers2, step: step2, halfStep: halfStep2, scale: scale3, relief: relief3, error: error2, cost };
        if (error2 <= tolerance2 || !taper) break;
      }
    }
    const { count, layers, step, halfStep, scale: scale2, relief: relief2, error } = best, cubes = [];
    for (let i = 0; i < layers; i++) for (let j = 0; j < count; j++) {
      const r = (radius2 + (endRadius - radius2) * (i + 0.5) / layers) * scale2;
      const a = radial(step * j), b = cross4(w, a);
      const low = i * depth / layers + j * relief2, high = (i + 1) * depth / layers + (i === layers - 1 ? -1 : 1) * j * relief2;
      cubes.push(oriented(add2(start, w, (low + high) / 2), [r * Math.cos(halfStep), r * Math.sin(halfStep), (high - low) / 2], [a, b, w], rotation2));
    }
    return { cubes, error, samples: 288, warnings: [], shape: { metric: "\u5206\u5C42\u5F84\u5411\u4E0E\u7AEF\u9762\u5408\u6210\u504F\u5DEE", suggestion: "\u51CF\u5C0F\u534A\u5F84\u5DEE\u6216\u653E\u5BBD tolerance", layers, sides: 360 / step, relief: relief2 } };
  }
  function ring({ mode, plane: plane2 = "xy", center = [0, 0], offset = 0, depth = 1, radius: radius2, innerRadius, start, end, phase = 0, sides: sides6, angle = mode === "arc" ? 0 : 360, maxCubes, tolerance: tolerance2 }, sample2, rotation2) {
    if (!innerRadius || !(radius2 > innerRadius)) throw Error(`${mode} \u9700\u8981\u5916\u534A\u5F84 radius > \u5185\u534A\u5F84 innerRadius > 0`);
    if (!angle) throw Error("arc \u9700\u8981\u975E\u96F6\u7684\u6709\u7B26\u53F7\u89D2\u5EA6 angle\uFF0C\u8303\u56F4 \xB1360\xB0");
    let origin = [0, 0, 0], u, v, w;
    if (mode === "tube") {
      ;
      ({ u, v, w, origin, depth } = axisFrame(mode, start, end));
    } else {
      const [i, j] = [...plane2].map((d) => "xyz".indexOf(d));
      u = axes3[i];
      v = axes3[j];
      w = cross4(u, v);
      origin[i] = center[0];
      origin[j] = center[1];
      origin[3 - i - j] = offset;
    }
    const radial = (a) => direction(u, v, a);
    const closed = Math.abs(angle) === 360;
    if (sample2) {
      const points2 = [];
      for (let i = 0; i < (closed ? 64 : 65); i++) for (const radiusAt of [radius2, innerRadius]) for (const sign of [-1, 1])
        points2.push(add2(add2(origin, radial(phase + angle * i / 64), radiusAt), w, sign * depth / 2));
      return points2;
    }
    const min = closed ? 4 : Math.ceil(Math.abs(angle) / 45) + 1;
    if (maxCubes < (sides6 ?? min)) throw Error(`${mode} \u9700 maxCubes \u2265 ${sides6 ?? min}`);
    let plan7;
    for (let n2 = sides6 ?? min; n2 <= (sides6 ?? maxCubes); n2++) {
      const step2 = angle / (closed ? n2 : n2 - 1), c = Math.cos(step2 * RAD / 2), scale2 = 2 * c / (1 + c);
      if (rotation2 !== "free") {
        const pitch = rotation2 === "none" ? 90 : 22.5;
        if ([phase, step2].some((x) => Math.abs(x / pitch - Math.round(x / pitch)) > EPS3)) continue;
      }
      const outer2 = radius2 * scale2, inner2 = innerRadius * scale2, length4 = outer2 * Math.tan(Math.abs(step2) * RAD / 2);
      const levels2 = [], spread = 2 * Math.atan2(length4, inner2) / RAD;
      for (let i = 0; i < n2; i++) {
        const used = /* @__PURE__ */ new Set();
        for (let j = 0; j < i; j++) {
          const d = Math.abs(step2) * (i - j);
          if (Math.min(d, 360 - d) < spread + EPS3) used.add(levels2[j]);
        }
        let level = 0;
        while (used.has(level)) level++;
        levels2.push(level);
      }
      const square2 = closed && n2 === 4, count = square2 ? 0 : Math.max(...levels2);
      const relief3 = count ? Math.min(0.011, depth / (4 * count), tolerance2 / (5 * count)) : 0;
      const overhang = closed || n2 === 2 ? 0 : Math.max(0, length4 * Math.cos(step2 * RAD) - inner2 * Math.abs(Math.sin(step2 * RAD)));
      const error2 = Math.hypot(radius2 * (1 - scale2), count * relief3, overhang);
      if (!plan7 || error2 < plan7.error) plan7 = { n: n2, step: step2, inner: inner2, outer: outer2, length: length4, levels: levels2, relief: relief3, error: error2, square: square2 };
      if (error2 <= tolerance2) break;
    }
    if (!plan7) throw Error("\u73AF\u58C1\u65CB\u8F6C\u53D7\u9650\uFF0C\u68C0\u67E5 phase\u3001angle\u3001sides \u4E0E maxCubes\uFF1BJava \u53EF\u7528 4/8/16 \u6BB5\uFF0C\u8F74\u5BF9\u9F50\u53EA\u652F\u6301 4 \u6BB5\u6574\u73AF");
    const { n, step, inner, outer, length: length3, levels, relief: relief2, error, square } = plan7, cubes = [];
    for (let i = 0; i < n; i++) {
      const a = radial(phase + i * step), b = cross4(w, a);
      const extent = square && i % 2 ? inner : length3;
      const cap = closed ? 0 : i === 0 ? Math.sign(step) : i === n - 1 ? -Math.sign(step) : 0;
      const p = add2(add2(origin, a, (outer + inner) / 2), b, cap * extent / 2);
      cubes.push(oriented(p, [(outer - inner) / 2, cap ? extent / 2 : extent, depth / 2 - levels[i] * relief2], [a, b, w], rotation2));
    }
    return { cubes, error, samples: closed ? 256 : 260, warnings: [], shape: { metric: "\u73AF\u58C1\u5F84\u5411\u4E0E\u7AEF\u9762\u5408\u6210\u504F\u5DEE", suggestion: "\u589E\u52A0\u58C1\u6BB5\u6570\u6216\u653E\u5BBD tolerance", step, inner, outer, relief: relief2 } };
  }
  function connected(a, b) {
    const directions2 = [...a.axes, ...b.axes, ...a.axes.flatMap((u) => b.axes.map((v) => cross4(u, v)))].filter((v) => Math.hypot(...v) > EPS3).map(unit2);
    const radius2 = (frame3, half, dir) => frame3.reduce((sum, axis2, i) => sum + Math.abs(dot3(dir, axis2)) * half[i], 0);
    return a.parts.some((p) => b.parts.some((q) => {
      const d = add2(p.center, q.center, -1);
      return directions2.every((dir) => Math.abs(dot3(d, dir)) <= radius2(a.axes, p.half, dir) + radius2(b.axes, q.half, dir) + EPS3);
    }));
  }
  function sweep(spec, sample2, rotation2) {
    const { outline, points: points2, interpolation: interpolation2, tolerance: tolerance2, maxCubes } = spec;
    if (!outline || !points2) throw Error("sweep \u9700\u8981 outline \u4E8C\u7EF4\u95ED\u5408\u622A\u9762\u548C points \u4E09\u7EF4\u4E2D\u5FC3\u7EBF");
    const path2 = { mode: "path", points: points2, interpolation: interpolation2, tolerance: tolerance2, maxCubes };
    const ring2 = profilePoints({ outline, tolerance: tolerance2 });
    if (sample2) return samplePath(path2);
    if (rotation2 !== "free") throw Error("sweep \u9700\u591A\u8F74\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F\uFF0C\u8F74\u5411\u76F4\u7EBF\u6324\u51FA\u53EF\u7528 profile");
    const lo = [0, 1].map((i) => Math.min(...ring2.map((p) => p[i]))), hi = [0, 1].map((i) => Math.max(...ring2.map((p) => p[i])));
    const mid = mix3(lo, hi, 0.5), [width, depth] = add2(hi, lo, -1);
    const profile = fitProfile({ outline, tolerance: tolerance2 / 2, maxCubes, depth: 1 }, { rotation: "none" });
    const sectionCount = profile.cubes.length, blockers = [];
    if (profile.metrics.islands !== 1 || profile.metrics.holes) blockers.push("sweep \u622A\u9762\u62DF\u5408\u65AD\u5F00\u6216\u6709\u5B54\uFF0C\u8C03\u6574 outline");
    path2.tolerance = Math.max(tolerance2 / 2, tolerance2 - profile.error);
    const track = fitPath({ ...path2, width, depth, maxCubes: Math.floor(maxCubes / sectionCount) }, { rotation: rotation2 });
    const cubes = [], segments = [];
    let inset = 0;
    for (const part of track.cubes) {
      const [x, y, z] = part.rotation.map((a) => a * RAD), [cx, cy, cz] = [x, y, z].map(Math.cos), [sx, sy, sz] = [x, y, z].map(Math.sin);
      const u = [cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx], v = [cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx];
      const segment2 = { axes: [cross4(u, v), u, v], parts: [] };
      const [length3, w, d] = add2(part.to, part.from, -1), du = (width - w) / 2, dv = (depth - d) / 2;
      inset = Math.max(inset, Math.hypot(du, dv));
      for (const r of profile.cubes) {
        const center = add2(add2(part.origin, u, r.origin[0] - mid[0] + du), v, r.origin[1] - mid[1] + dv);
        const [a, b, h] = add2(r.to, r.from, -1);
        const shorten2 = Math.min(1 - h, length3 * 0.1);
        inset = Math.max(inset, shorten2 / 2);
        const half = [(length3 - shorten2) / 2, a / 2, b / 2];
        cubes.push(box(center, half, part.rotation));
        segment2.parts.push({ center, half });
      }
      segments.push(segment2);
    }
    const closed = segments.length > 2 && Math.hypot(...add2(points2[0], points2.at(-1), -1)) <= EPS3;
    for (let i = closed ? 0 : 1; i < segments.length; i++) {
      if (connected(segments.at(i - 1), segments[i])) continue;
      blockers.push(`sweep \u7B2C ${i || segments.length}\u3001${i + 1} \u6BB5\u65AD\u5F00\uFF1B\u51CF\u5C0F\u5F2F\u6298\u89D2\u6216\u6539\u7528\u8F83\u5BBD\u7684\u622A\u9762`);
      break;
    }
    const warnings = [...track.warnings, ...profile.warnings, "\u8BEF\u5DEE\u6309\u4E2D\u5FC3\u7EBF\u4E0E\u622A\u9762\u62DF\u5408\u4F30\u8BA1\uFF1B\u8F6C\u89D2\u63A5\u7F1D\u548C\u81EA\u4EA4\u9700\u7528\u63A0\u89C6\u89D2\u590D\u67E5"];
    return {
      cubes,
      error: track.error + profile.error,
      samples: track.samples,
      warnings,
      blockers,
      shape: { metric: "\u4E2D\u5FC3\u7EBF\u4E0E\u622A\u9762\u5408\u8BA1\u504F\u5DEE", sectionCount, segments: track.cubes.length, inset, profileError: profile.error, pathError: track.error }
    };
  }
  function shape(spec, sample2, rotation2) {
    if (spec.mode === "loft") return loft(spec, sample2);
    if (spec.mode === "sweep") return sweep(spec, sample2, rotation2);
    if (["ellipsoid", "capsule", "rounded_box"].includes(spec.mode)) return rounded2(spec, sample2);
    if (["cylinder", "cone", "frustum"].includes(spec.mode)) return spindle(spec, sample2, rotation2);
    return ring(spec, sample2, rotation2);
  }
  var shapePoints = (spec) => shape(spec, true);
  var fitShape = (spec, { rotation: rotation2 }) => shape(spec, false, rotation2);

  // desktop/curve.js
  var label2 = { type: "string", minLength: 1, maxLength: 128 };
  var number = { type: "number", minimum: -65536, maximum: 65536 };
  var positive = { ...number, minimum: 1e-4 };
  var vec = (n) => ({ type: "array", items: number, minItems: n, maxItems: n });
  var points = (n) => ({ type: "array", items: vec(n), minItems: 2, maxItems: 64 });
  var common = {
    name: label2,
    group: label2,
    texture: label2,
    depth: positive,
    tolerance: positive,
    maxCubes: { type: "integer", minimum: 1, maximum: 128 },
    axisOnly: { type: "boolean", description: "true \u4EC5\u7528\u8F74\u5BF9\u9F50\u65B9\u76D2\u3002" }
  };
  var interpolation = { type: "string", enum: ["linear", "bezier", "catmull"] };
  var sizes = { width: positive, endWidth: { ...number, minimum: 0 } };
  var plane = { plane: { type: "string", enum: ["xy", "xz", "yz"] }, offset: number };
  var axis = { type: "string", enum: ["x", "y", "z"] };
  var dimensions = (n) => ({ ...vec(n), items: positive });
  var section = { type: "object", additionalProperties: false, required: ["center", "size"], properties: { center: vec(3), size: dimensions(2) } };
  var wall = { radius: positive, innerRadius: positive, phase: number };
  var spindle2 = { start: vec(3), end: vec(3), radius: positive, phase: number };
  var advanced = {
    loft: { sections: { type: "array", items: section, minItems: 2, maxItems: 64 }, axis },
    sweep: { points: points(3), outline: points(2), interpolation },
    ring: { ...wall, ...plane, center: vec(2), sides: { type: "integer", minimum: 4, maximum: 128 } },
    arc: { ...wall, ...plane, center: vec(2), angle: { ...number, minimum: -360, maximum: 360 } },
    tube: { ...wall, start: vec(3), end: vec(3), sides: { type: "integer", minimum: 4, maximum: 128 } },
    cylinder: spindle2,
    cone: spindle2,
    frustum: { ...spindle2, endRadius: positive },
    ellipsoid: { origin: vec(3), radii: dimensions(3) },
    capsule: { origin: vec(3), axis, radius: positive, height: positive },
    rounded_box: { origin: vec(3), size: dimensions(3), radius: positive }
  };
  var modes = {
    profile: { ...plane, outline: points(2), upper: points(2), lower: points(2), interpolation },
    disc: { ...plane, center: vec(2), radius: positive, sides: { type: "integer", minimum: 4, maximum: 256 }, phase: number },
    sphere: { origin: vec(3), radius: positive },
    path: { points: points(3), interpolation, ...sizes },
    helix: { start: vec(3), end: vec(3), radius: positive, turns: { ...number, minimum: -32, maximum: 32 }, phase: number, ...sizes },
    ...advanced
  };
  var curveHint = '\u5F27\u8FB9\u3001\u5706\u76D8\u3001\u5B9E\u5FC3\u7403\u3001\u6E10\u7F29\u8DEF\u5F84\u3001\u87BA\u65CB\u3001\u73AF\u5F27\u7BA1\u3001\u5706\u67F1\u5706\u9525\u3001\u692D\u7403\u3001\u5706\u89D2\u76D2\u3001\u80F6\u56CA\u3001\u653E\u6837\u548C\u626B\u63A0\u53EF\u7528\u7EAF\u65B9\u76D2\u62DF\u5408\uFF1A\u67E5 bb_catalog(name="curve")\uFF0C\u7528 op:"fit" \u53EA\u8BFB\u8BD5\u7B97\u3002';
  var curvesSchema = { type: "array", minItems: 1, maxItems: 8, description: `\u7EAF\u65B9\u76D2\u62DF\u5408\uFF1A${Object.keys(modes).join("\u3001")}\u3002\u53C2\u6570\u89C1 bb_catalog(name="curve")\u3002`, items: {
    type: "object",
    required: ["mode", "name"],
    additionalProperties: false,
    properties: { mode: { type: "string", enum: Object.keys(modes) }, ...common, ...Object.assign({}, ...Object.values(advanced)), ...modes.profile, ...modes.disc, ...modes.sphere, ...modes.path, ...modes.helix }
  } };
  var curveIndex = [
    ...Object.keys(modes),
    ...Object.keys(curvesSchema.items.properties),
    ...interpolation.enum,
    "fit sample \u7EAF\u65B9\u76D2 Cube \u66F2\u7EBF\u62DF\u5408 \u5E73\u9762\u8F6E\u5ED3 \u4E09\u7EF4\u8DEF\u5F84 \u5B9E\u5FC3\u5706\u76D8 \u5B9E\u5FC3\u7403 \u5706\u5FC3 \u7403\u5FC3 \u534A\u5F84 \u8FB9\u6570 \u63A7\u5236\u70B9 \u5BB9\u5DEE \u504F\u5DEE \u65CB\u8F6C"
  ].join(" ").toLowerCase();
  var curveTerms = /弧形|圆弧|弧边|弧线|弧刃|弯刀|曲面轮廓|曲线拟合|圆形|圆盘|正多边形|球体|球形|实心球|渐缩|弯曲|弯管|缠绕|螺旋|贝塞尔|贝兹|\b(?:arc|bezier|tapered|disc|disk|sphere|helix|spiral)\b/i;
  var matchesCurve = (query) => curveIndex.includes(query) || curveTerms.test(query) || /放样|扫掠|圆环|环形|管道|空心管|椭球|胶囊|圆角盒|圆角箱|圆柱|圆锥|锥台|圆台|\b(loft|sweep|ring|tube|ellipsoid|capsule|rounded[_ ]box|cylinder|cone|frustum)\b/i.test(query);
  var curveHelp = `\u7ED1\u5B9A\u5DE5\u7A0B\u540E\u7528 bb_call(name="curve",args:{op:"fit",...}) \u8BD5\u7B97\u65B9\u76D2\u3002fit\uFF08\u9ED8\u8BA4\uFF09\u548C sample \u53EA\u8BFB\uFF0Cpage \u4ECE 0 \u8D77\uFF0C\u6BCF\u9875 8 \u76D2\u6216 32 \u4E2A\u53C2\u8003\u70B9\u3002
fit \u8FD4\u56DE canCreate\u3001blockers\u3001\u504F\u5DEE error\u3001\u76D2\u6570 count\u3001\u63A5\u89E6 contacts \u548C\u672A\u5C55\u5F00 UV \u7684\u76D2\u6570 unwrapped\u3002\u8D85\u5DEE\u3001\u5B54\u6D1E\u3001\u65AD\u5F00\u6216\u672A\u8BC1\u5B9E\u5185\u85CF\u7684\u540C\u5411\u91CD\u9762\u4F1A\u963B\u6B62\u63D0\u4EA4\u3002
\u63D0\u4EA4\u4EFB\u9009\u4E00\u79CD\uFF1Aop:"create" \u914D\u6700\u65B0 revision\uFF1B\u6216\u53BB\u6389 op/page\uFF0C\u653E\u5165 bb_edit.curves \u6216 bb_create.plan.curves \u4E0E cubes \u4E00\u8D77\u63D0\u4EA4\u3002\u6BCF\u6279\u81F3\u591A 8 \u6761\u66F2\u7EBF\u3001256 \u4E2A\u62DF\u5408\u76D2\u3002
\u901A\u7528\uFF1Aname\uFF08\u63D0\u4EA4\u5FC5\u586B\uFF09\u3001group\u3001texture\u3001tolerance\uFF08\u9ED8\u8BA4 0.25\uFF09\u3001maxCubes\uFF081\u2013128\uFF0C\u9ED8\u8BA4 16\uFF0C\u7403\u4F53\u89C1\u4E0B\uFF09\u3002\u65CB\u8F6C\u53D7\u5DE5\u7A0B\u683C\u5F0F\u9650\u5236\uFF0CaxisOnly:true \u4EC5\u7528\u8F74\u5BF9\u9F50\u76D2\u3002
profile\u3001path \u6BCF\u7EC4 2\u201364 \u70B9\uFF1Binterpolation:linear\uFF08\u9ED8\u8BA4\uFF09/catmull/bezier\uFF083 \u70B9\u4E8C\u6B21\u30013n+1 \u70B9\u5206\u6BB5\u4E09\u6B21\uFF09\u3002
profile\uFF1A\u586B\u5145\u4E8C\u7EF4\u95ED\u5408\u8F6E\u5ED3 outline \u6216\u540C\u5411\u53CC\u8FB9 upper\u3001lower\u3002plane:xy\uFF08\u9ED8\u8BA4\uFF09/xz/yz\uFF0C\u539A\u5EA6\u4E2D\u5FC3 offset \u9ED8\u8BA4 0\uFF0Cdepth \u9ED8\u8BA4 1\u3002\u4F8B {"op":"fit","mode":"profile","name":"tip","outline":[[0,0],[8,0],[10,2],[8,4],[0,4]]}\u3002
disc\uFF1A\u5B9E\u5FC3\u5706\u76D8\uFF0Cplane\u3001offset\u3001depth \u540C profile\u3002center \u9ED8\u8BA4 [0,0]\uFF0C\u5916\u63A5\u534A\u5F84 radius\uFF0Csides \u4E3A 4\u2013256 \u5076\u6570\uFF0C\u9996\u8FB9\u5916\u6CD5\u7EBF\u89D2 phase \u9ED8\u8BA4 0\xB0\u3002\u7ECF\u5178 Java \u53EF\u7528 8\u300116 \u8FB9\uFF0C26 \u8FB9\u9700\u81EA\u7531\u65CB\u8F6C\u3002error \u4E3A\u5355\u9762\u539A\u5EA6\u8BA9\u5C42\uFF0Cmetrics.radialError \u4E3A\u76F8\u5BF9\u771F\u5706\u7684\u6700\u5927\u5185\u7F29\u3002\u4F8B {"op":"fit","mode":"disc","name":"dial","radius":8,"sides":26,"depth":2}\u3002
sphere\uFF1A\u5B9E\u5FC3\u7403\u9700\u591A\u8F74\u81EA\u7531\u65CB\u8F6C\u3002\u7403\u5FC3 origin \u9ED8\u8BA4 [0,0,0]\uFF0C\u534A\u5F84 radius\uFF0CmaxCubes 11\u2013128\uFF08\u9ED8\u8BA4 128\uFF09\uFF0Cerror \u4E3A\u534A\u5F84\u504F\u5DEE\u4E0A\u754C\u3002\u4F8B {"op":"fit","mode":"sphere","name":"globe","origin":[0,16,0],"radius":16}\u3002
path\uFF1A\u4E09\u7EF4\u4E2D\u5FC3\u7EBF points\uFF0C\u8D77\u5BBD width\uFF0C\u672B\u5BBD endWidth \u9ED8\u8BA4\u7B49\u4E8E width\uFF0C\u53EF\u4E3A 0\u3002\u7701\u7565 depth \u65F6\u539A\u5EA6\u968F\u5BBD\u5EA6\u53D8\u5316\u3002\u4F8B {"op":"fit","mode":"path","name":"taper","points":[[0,0,0],[3,6,1],[7,5,3]],"interpolation":"bezier","width":1,"endWidth":0.2}\u3002
helix\uFF1A\u4E09\u7EF4\u8F74\u7EBF start/end\uFF0C\u534A\u5F84 radius\uFF0C\u5708\u6570 0 < |turns| \u2264 32\uFF08\u6B63\u8D1F\u63A7\u5236\u65CB\u5411\uFF09\uFF0C\u521D\u76F8\u89D2 phase \u9ED8\u8BA4 0\xB0\uFF0C\u622A\u9762\u540C path\u3002\u6BCF\u5708\u81F3\u5C11 3 \u76D2\u3002\u4F8B {"op":"fit","mode":"helix","name":"coil","start":[0,0,0],"end":[0,12,0],"width":0.5,"radius":2,"turns":2}\u3002
${shapeHelp}
\u63D0\u4EA4\u540E\u7528 bb_audit \u68C0\u67E5\u9759\u6001\u63A5\u89E6\uFF0C\u7528 bb_render \u4ECE\u6B63\u53CD\u9762\u548C\u63A0\u89C6\u89D2\u590D\u6838\u642D\u63A5\u3001\u900F\u660E\u8D34\u56FE\u53CA\u52A8\u753B\u7A7F\u63D2\u3002`;
  function valid(value, schema) {
    if (schema.enum) return schema.enum.includes(value);
    if (schema.type === "object") return value !== null && typeof value === "object" && !Array.isArray(value) && schema.required.every((k) => Object.hasOwn(value, k)) && Object.keys(value).every((k) => Object.hasOwn(schema.properties, k) && valid(value[k], schema.properties[k]));
    if (schema.type === "array") return Array.isArray(value) && value.length >= schema.minItems && value.length <= schema.maxItems && value.every((v) => valid(v, schema.items));
    if (schema.type === "string") return typeof value === "string" && value.trim().length && value.length <= schema.maxLength;
    if (schema.type === "boolean") return typeof value === "boolean";
    return Number.isFinite(value) && (schema.type !== "integer" || Number.isInteger(value)) && value >= schema.minimum && value <= schema.maximum;
  }
  function expected(schema) {
    if (schema.enum) return schema.enum.join("\u3001");
    if (schema === section) return "{center:[x,y,z],size:[\u6B63\u5BBD,\u6B63\u9AD8]}\uFF0C\u6570\u503C\u8303\u56F4 \xB165536";
    if (schema.type === "string") return `\u975E\u7A7A\u5B57\u7B26\u4E32\uFF08\u6700\u591A ${schema.maxLength} \u5B57\u7B26\uFF09`;
    if (schema.type === "boolean") return "true \u6216 false";
    if (schema.type === "array") return ["array", "object"].includes(schema.items.type) ? `${schema.minItems}\u2013${schema.maxItems} \u4E2A ${expected(schema.items)}` : `${schema.minItems} \u7EF4\u70B9\uFF08\u5404\u5750\u6807\u4E3A ${expected(schema.items)}\uFF09`;
    return `[${schema.minimum},${schema.maximum}] \u5185\u7684${schema.type === "integer" ? "\u6574\u6570" : "\u6709\u9650\u6570\u503C"}`;
  }
  function normalize3(input, sample2 = false) {
    if (!input || typeof input.mode !== "string" || !Object.hasOwn(modes, input.mode)) throw Error(`curve.mode \u9700\u8981 ${Object.keys(modes).join("\u3001")}`);
    const fields10 = { ...common, ...modes[input.mode] };
    for (const [key, value] of Object.entries(input)) {
      if (key === "mode") continue;
      if (!Object.hasOwn(fields10, key)) throw Error(`mode:"${input.mode}" \u4E0D\u63A5\u53D7\u53C2\u6570 ${key}`);
      if (!valid(value, fields10[key])) throw Error(`curve.${key} \u5E94\u4E3A ${expected(fields10[key])}`);
    }
    const spec = { tolerance: 0.25, maxCubes: 16, ...input };
    if (Object.hasOwn(advanced, spec.mode)) {
      if (spec.depth !== void 0 && !["ring", "arc"].includes(spec.mode)) throw Error(`${spec.mode} \u4E0D\u63A5\u53D7 depth`);
      spec.maxCubes = input.maxCubes ?? 128;
    } else if (spec.mode === "sphere") {
      if (!spec.radius || spec.depth !== void 0) throw Error("sphere \u5FC5\u586B radius\uFF0C\u7701\u7565 depth");
      spec.origin ??= [0, 0, 0];
      spec.maxCubes = input.maxCubes ?? 128;
    } else if (spec.mode === "disc") {
      if (!spec.radius || !spec.sides || spec.sides % 2) throw Error("disc \u5FC5\u586B radius \u548C sides\uFF084\u2013256 \u7684\u5076\u6570\uFF09");
      spec.depth ??= 1;
      spec.center ??= [0, 0];
      spec.phase ??= 0;
    } else if (spec.mode === "profile") spec.depth ??= 1;
    else if (!sample2 && !spec.width) throw Error(`${spec.mode} \u62DF\u5408\u5FC5\u586B width\uFF08\u8D77\u59CB\u5BBD\u5EA6\uFF09`);
    return spec;
  }
  function curveSample(input) {
    const spec = normalize3(input, true);
    if (Object.hasOwn(advanced, spec.mode)) return shapePoints(spec);
    if (spec.mode === "sphere") return spherePoints(spec);
    if (spec.mode === "disc") return discPoints(spec);
    return spec.mode === "profile" ? profilePoints(spec) : samplePath(spec);
  }
  function solveCurve(input, format) {
    const spec = normalize3(input);
    if (!spec.name) throw Error("\u63D0\u4EA4\u66F2\u7EBF\u5FC5\u586B name");
    const java = ["java_block", "java_item"].includes(format.id);
    const rotation2 = spec.axisOnly || format.rotate_cubes === false ? "none" : java || format.rotation_limit === true ? "java" : "free";
    let result;
    try {
      const fit = { disc: fitDisc, sphere: fitSphere, profile: fitProfile, path: fitPath, helix: fitPath }[spec.mode] ?? fitShape;
      result = fit(spec, { rotation: rotation2 });
    } catch (error) {
      if (error.code !== "PATH_ANGLE" || spec.mode !== "path") throw error;
      result = planarPath(spec, { rotation: rotation2 });
      if (!result) throw error;
    }
    const { cubes, blockers = [], ...report } = result;
    const { name, mode, tolerance: tolerance2, maxCubes, group, texture } = spec;
    if (report.error > tolerance2 + 1e-7) {
      const metric = report.shape?.metric ?? (mode === "disc" ? "\u5355\u9762\u539A\u5EA6\u8BA9\u5C42" : mode === "sphere" ? "\u534A\u5F84\u504F\u5DEE\u4E0A\u754C" : "\u91C7\u6837\u504F\u5DEE");
      const fix = report.shape?.suggestion ?? (mode === "disc" ? "\u51CF\u5C0F sides" : mode === "sphere" ? "\u51CF\u5C0F radius" : mode === "helix" ? "\u51CF\u5C11\u5708\u6570 |turns|" : "\u8C03\u6574\u63A7\u5236\u70B9");
      blockers.push(`${metric} ${Number(report.error.toFixed(7))} \u8D85\u8FC7\u5BB9\u5DEE tolerance=${tolerance2}\uFF1B${fix}${mode !== "disc" && maxCubes < 128 ? " \u6216\u589E\u5927 maxCubes\uFF08\u4E0A\u9650 128\uFF09" : ""}`);
    }
    if (mode !== "sphere" && report.metrics && (report.metrics.holes || report.metrics.islands !== 1)) blockers.push(`\u8F6E\u5ED3\u9700\u8FDE\u6210\u4E00\u7247\u4E14\u65E0\u5B54\u6D1E\uFF0C\u5F53\u524D ${report.metrics.islands} \u7247\u3001${report.metrics.holes} \u5B54`);
    if (java && cubes.some((c) => [...c.from, ...c.to].some((x) => x < -16 - 1e-7 || x > 32 + 1e-7))) blockers.push("\u5E73\u79FB\u6216\u7F29\u653E\u65B9\u76D2\uFF0C\u4F7F Java \u7684 from/to \u5404\u5750\u6807\u843D\u5728 [-16,32]");
    if (cubes.some((c) => c.to.some((v, i) => Number(v.toFixed(5)) <= Number(c.from[i].toFixed(5))))) blockers.push("\u5BFC\u51FA\u4FDD\u7559 5 \u4F4D\u5C0F\u6570\u540E\u5B58\u5728\u96F6\u5C3A\u5BF8\u8F74\uFF1B\u589E\u5927\u5C3A\u5BF8\u4F7F\u5404\u8F74 to > from");
    if (format.integer_size && cubes.some((c) => c.to.some((v, i) => Math.abs(v - c.from[i] - Math.round(v - c.from[i])) > 1e-7))) blockers.push("\u5F53\u524D\u683C\u5F0F\u8981\u6C42\u5404\u8F74 to - from \u4E3A\u6574\u6570\uFF1B\u8C03\u6574\u5C3A\u5BF8\u6216\u6539\u7528\u652F\u6301\u5C0F\u6570\u7684\u683C\u5F0F");
    if (mode === "helix" && cubes.length < Math.abs(spec.turns) * 3) blockers.push(`turns=${spec.turns} \u9700 maxCubes \u2265 ${Math.ceil(Math.abs(spec.turns) * 3)}`);
    return { report: { name, mode, rotation: rotation2, count: cubes.length, maxCubes, tolerance: tolerance2, ...report, blockers }, cubes: cubes.map((c, i) => ({
      name: `${name}_${String(i + 1).padStart(2, "0")}`,
      ...c,
      ...group && { group },
      ...texture && { texture }
    })) };
  }

  // desktop/model.js
  var directions = ["north", "east", "south", "west", "up", "down"];
  var string = { type: "string", minLength: 1 };
  var vector5 = (length3) => ({ type: "array", items: { type: "number" }, minItems: length3, maxItems: length3 });
  var object = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
  var list3 = (items) => ({ type: "array", items });
  var size = { type: "integer", minimum: 1, maximum: 4096 };
  var color = { type: "string", pattern: "^#[a-fA-F0-9]{6}([a-fA-F0-9]{2})?$" };
  var face = object({ uv: vector5(4), texture: string, rotation: { type: "integer", enum: [0, 90, 180, 270] } }, ["uv"]);
  var faceMap = (item) => ({ ...object(Object.fromEntries(directions.map((key) => [key, item]))), minProperties: 1 });
  var transform = { from: vector5(3), to: vector5(3), origin: vector5(3), rotation: vector5(3) };
  var shape2 = {
    name: string,
    ...transform,
    texture: { ...string, description: "\u5DF2\u6709\u7EB9\u7406\u540D\u6216 UUID\u3002" },
    inflate: { type: "number", description: "\u6BCF\u9762\u5916\u6269\u91CF\uFF08\u6A21\u578B\u5355\u4F4D\uFF09\uFF0C\u8D1F\u503C\u5185\u6536\u3002" },
    uv: { anyOf: [vector5(2), vector5(4)], description: "\u5C55\u5F00\u8D77\u70B9 [u,v] \u6216\u516D\u9762\u5171\u7528\u77E9\u5F62 [u1,v1,u2,v2]\uFF0C\u4E0E faces \u4E92\u65A5\u3002" },
    faces: faceMap(face)
  };
  var editSchema = object({
    uvSize: { type: "array", items: size, minItems: 2, maxItems: 2, description: "\u5DE5\u7A0B\u903B\u8F91 UV [\u5BBD,\u9AD8]\uFF0C\u4EC5\u653E\u7F6E\u9996\u4E2A\u5143\u7D20\u524D\u53EF\u8BBE\u3002" },
    groups: list3(object({ name: string, origin: vector5(3), rotation: vector5(3), parent: string }, ["name"])),
    cubes: list3(object({ ...shape2, group: string }, ["name", "from", "to"])),
    curves: curvesSchema,
    modify: { ...list3(object({ ...shape2, uuid: string, faces: faceMap({ ...object(face.properties), minProperties: 1 }) })), description: "\u7528 uuid \u6216\u552F\u4E00 name \u5B9A\u4F4D\u65B9\u76D2\uFF0C\u53EA\u4F20\u6539\u52A8\u5B57\u6BB5\u3002" },
    texture: object({
      name: string,
      width: size,
      height: size,
      fill: color,
      rectangles: list3({ anyOf: [object({ uv: vector5(4), color }, ["uv", "color"]), ...["x y w h", "x y width height", "x1 y1 x2 y2"].map((fields10) => {
        const keys = fields10.split(" ");
        return object({ ...Object.fromEntries(keys.map((k) => [k, { type: "integer" }])), color }, [...keys, "color"]);
      })] })
    }, ["name", "width", "height"])
  });
  var editHelp = `bb_create.plan \u793A\u4F8B\uFF1A{"groups":[{"name":"body","origin":[0,2,0]}],"cubes":[{"name":"torso","group":"body","from":[-2,0,-1],"to":[2,4,1]}],"texture":{"name":"skin","width":16,"height":16,"fill":"#345678"}}
groups \u5148\u7236\u540E\u5B50\u3002from\u3001to\u3001origin \u7528\u6A21\u578B\u5750\u6807 [x,y,z]\uFF0Crotation \u7528\u5EA6\u3002modify \u6309 uuid \u6216\u552F\u4E00 name \u5B9A\u4F4D\uFF0C\u53EA\u6539\u6240\u4F20\u5B57\u6BB5\u3002\u65B9\u76D2\u6216\u9762\u7684 texture \u53EF\u7528\u7EB9\u7406\u540D\u6216 UUID\u3002
\u53EF\u52A8\u5B9E\u4F53\u548C\u673A\u6784\u7528 groups \u5EFA\u5173\u8282\u94FE\uFF0Corigin \u653E\u5728\u8F6C\u8F74\uFF0C\u65B9\u76D2\u7528 group \u6302\u5230\u5BF9\u5E94\u9AA8\u9ABC\u3002\u7070\u6A21\u9636\u6BB5\u5C31\u533A\u5206\u9A71\u52A8\u9AA8\u4E0E\u4ECE\u52A8\u9AA8\uFF0C\u6309\u7ED3\u6784\u914D\u7F6E\u6301\u7EED\u8054\u52A8\u548C\u9650\u4F4D\uFF0C\u67E5 bb_catalog(name="constraint")\u3002\u7528 bb_inspect(section="groups") \u548C bb_render(rig:true) \u6838\u5BF9\uFF0C\u518D\u6309\u63A5\u89E6\u5173\u7CFB\u914D\u7F6E IK\uFF0C\u89C1 bb_help(topic="motion")\u3002
${curveHint}
\u65B0\u76D2\u9ED8\u8BA4\u81EA\u52A8\u5C55\u5F00\u3002uv:[u,v] \u6307\u5B9A\u8D77\u70B9\uFF0C\u5C55\u5F00\u5BBD 2\xD7(X+Z)\u3001\u9AD8 Y+Z\u3002uv:[u1,v1,u2,v2] \u8BA9\u516D\u9762\u5171\u7528\u77E9\u5F62\u3002\u9010\u9762\u5E03\u5C40\u6539\u7528 faces\uFF0C\u65B0\u76D2\u7ED9\u9F50\u516D\u9762\uFF0C\u5982 north:{uv:[0,0,4,4],rotation:90}\u3002\u5DF2\u6709\u9010\u9762\u5E03\u5C40\u53EF\u53EA\u6539 faces:{north:{texture:"skin"}}\u3002
uvSize:[256,256] \u8BBE\u7F6E\u5DE5\u7A0B\u903B\u8F91\u5BBD\u9AD8\uFF0C\u4EC5\u9650\u672A\u653E\u7F6E\u5143\u7D20\u65F6\u3002texture.rectangles \u7528\u4F4D\u56FE\u50CF\u7D20\uFF0C\u5982 {uv:[\u5DE6,\u4E0A,\u53F3,\u4E0B],color:"#RRGGBB"}\u3002\u50CF\u7D20\u5750\u6807\uFF1DUV \u5750\u6807\xD7\u4F4D\u56FE\u5C3A\u5BF8\xF7\u903B\u8F91\u5C3A\u5BF8\u3002
bb_inspect({section:"uv"}) \u8BFB\u56DE\u5404\u9762\u5E03\u5C40\uFF0Cpaint \u6309\u5C9B\u7ED8\u5236\uFF0C\u7EAF\u8272\u9762\u4E5F\u4FDD\u7559\u72EC\u7ACB\u9762\u79EF\u3002\u6574\u56FE\u66FF\u6362\uFF1Abb_call({project,revision,name:"replace_texture",args:{id:"skin",path:"skin.png"}})\u3002`;
  function check2(ok, message) {
    if (!ok) throw new Error(message);
  }
  function numbers(value, length3, label5) {
    check2(Array.isArray(value) && value.length === length3 && value.every(Number.isFinite), `${label5} \u9700\u8981 ${length3} \u4E2A\u6709\u9650\u6570\u5B57`);
  }
  function resolve(items, id2, kind) {
    const exact = items.find((item) => item.uuid && item.uuid === id2);
    const found = exact ? [exact] : items.filter((item) => item.name === id2);
    check2(found.length, `\u627E\u4E0D\u5230${kind}\u201C${id2}\u201D`);
    check2(found.length === 1, `${kind}\u201C${id2}\u201D\u91CD\u540D\uFF0C\u7528 UUID\uFF1A${found.slice(0, 4).map((item) => item.uuid).join(" ")}`);
    check2(!found[0].locked, `${kind}\u201C${id2}\u201D\u5DF2\u9501\u5B9A`);
    return found[0];
  }
  function normalizeRect(rect, index2) {
    if (rect.uv !== void 0) return rect;
    const { x, y, w, h, width, height, x1, y1, x2, y2, color: color2 } = rect;
    if ([x1, y1, x2, y2].every(Number.isInteger)) return { uv: [x1, y1, x2, y2], color: color2 };
    const dx = w ?? width, dy = h ?? height;
    check2([x, y, dx, dy].every(Number.isInteger), `texture.rectangles[${index2}] \u9700\u6574\u6570\u5750\u6807\uFF1Auv:[\u5DE6,\u4E0A,\u53F3,\u4E0B]\u3001x/y/w/h\u3001x/y/width/height \u6216 x1/y1/x2/y2`);
    return { uv: [x, y, x + dx, y + dy], color: color2 };
  }
  function prepareTexture(spec) {
    if (!spec) return;
    check2(spec.name?.trim(), "texture.name \u4E0D\u80FD\u4E3A\u7A7A");
    check2(!Texture.all.some((t) => t.name === spec.name), `\u7EB9\u7406\u201C${spec.name}\u201D\u5DF2\u5B58\u5728`);
    check2([spec.width, spec.height].every((n) => Number.isInteger(n) && n > 0 && n <= size.maximum), "texture.width \u548C height \u987B\u4E3A 1\u20134096 \u7684\u6574\u6570\uFF08\u50CF\u7D20\uFF09");
    const valid2 = new RegExp(color.pattern);
    if (spec.fill !== void 0) check2(valid2.test(spec.fill), "texture.fill \u5E94\u4E3A #RRGGBB \u6216 #RRGGBBAA");
    for (const [index2, rect] of (spec.rectangles ?? []).entries()) {
      const label5 = `texture.rectangles[${index2}]`;
      numbers(rect.uv, 4, `${label5}.uv`);
      const [u, v, x, y] = rect.uv;
      check2(rect.uv.every(Number.isInteger), `${label5} \u5750\u6807\u987B\u4E3A\u6574\u6570\u50CF\u7D20`);
      check2(u >= 0 && v >= 0 && u < x && v < y && x <= spec.width && y <= spec.height, `${label5} \u9700\u6EE1\u8DB3 0 \u2264 \u5DE6 < \u53F3 \u2264 ${spec.width}\uFF0C0 \u2264 \u4E0A < \u4E0B \u2264 ${spec.height}`);
      check2(valid2.test(rect.color), `${label5}.color \u5E94\u4E3A #RRGGBB \u6216 #RRGGBBAA`);
    }
  }
  function unwrap([u, v], [x, y, z]) {
    const right = u + z + x;
    const back = right + z;
    const top = v + z;
    const bottom = top + y;
    return {
      east: { uv: [u, top, u + z, bottom] },
      west: { uv: [right, top, back, bottom] },
      up: { uv: [right, top, u + z, v] },
      down: { uv: [right + x, v, right, top] },
      north: { uv: [u + z, top, right, bottom] },
      south: { uv: [back, top, back + x, bottom] }
    };
  }
  function planEdit({ groups = [], cubes = [], curves: curves2 = [], modify = [], texture, uvSize }, review = false, fitted = false) {
    check2(Array.isArray(curves2) && curves2.length <= 8, "curves \u6BCF\u6279\u6700\u591A 8 \u6761");
    check2(groups.length || cubes.length || curves2.length || modify.length || texture || uvSize, "groups\u3001cubes\u3001curves\u3001modify\u3001texture\u3001uvSize \u81F3\u5C11\u4E00\u9879\u975E\u7A7A");
    if (uvSize !== void 0) {
      numbers(uvSize, 2, "uvSize");
      check2(uvSize.every((n) => Number.isInteger(n) && n >= size.minimum && n <= size.maximum), "uvSize \u9700\u8981 1\u20134096 \u7684\u6574\u6570");
      check2(!Outliner.elements.length, "\u5DE5\u7A0B\u5DF2\u6709\u5143\u7D20\uFF0C\u4E0D\u80FD\u66F4\u6539 uvSize");
    }
    if (texture?.rectangles) texture = { ...texture, rectangles: texture.rectangles.map(normalizeRect) };
    prepareTexture(texture);
    const bones = [...Group.all];
    const textures2 = [...Texture.all];
    if (texture) textures2.push(texture);
    const parents = /* @__PURE__ */ new Map();
    function bindParent(spec, id2) {
      if (id2 && !(id2 === "root" && !bones.some((b) => b.name === id2))) parents.set(spec, resolve(bones, id2, "\u5206\u7EC4"));
    }
    for (const [index2, group] of groups.entries()) {
      check2(group.name?.trim(), `groups[${index2}].name \u4E0D\u80FD\u4E3A\u7A7A`);
      check2(!bones.some((b) => b.name === group.name), `groups[${index2}].name \u4E0E\u5206\u7EC4\u201C${group.name}\u201D\u91CD\u540D`);
      if (group.origin) numbers(group.origin, 3, `groups[${index2}].origin`);
      if (group.rotation) numbers(group.rotation, 3, `groups[${index2}].rotation`);
      bindParent(group, group.parent);
      bones.push(group);
    }
    const existing = Outliner.elements.filter((e) => e.type === "cube");
    const used = [];
    function reserve2(faces2) {
      for (const f of Object.values(faces2)) {
        if (!f.uv || f.texture === null) continue;
        const [u, v, x, y] = f.uv;
        used.push([Math.min(u, x), Math.min(v, y), Math.max(u, x), Math.max(v, y)]);
      }
    }
    for (const cube3 of existing) reserve2(cube3.faces);
    function allocate([x, y, z], [width, height]) {
      const w = 2 * (x + z), h = y + z;
      const rows = [.../* @__PURE__ */ new Set([0, ...used.map((r) => Math.ceil(r[3]))])].sort((a, b) => a - b);
      for (const v of rows) {
        if (v + h > height) break;
        let u = 0;
        for (const [left, , right] of used.filter((r) => r[1] < v + h && r[3] > v).sort((a, b) => a[0] - b[0])) {
          if (left >= u + w) break;
          u = Math.max(u, Math.ceil(right));
        }
        if (u + w <= width) return [u, v];
      }
    }
    const targets = /* @__PURE__ */ new Set();
    function planCube(spec, label5, target, expected2) {
      if (target) {
        check2(!targets.has(target), `${label5} \u91CD\u590D\u4FEE\u6539\u65B9\u76D2\u201C${target.name}\u201D`);
        targets.add(target);
        check2(Object.keys(spec).some((key) => !["name", "uuid"].includes(key)), `${label5} \u7F3A\u5C11\u4FEE\u6539\u5B57\u6BB5`);
      } else {
        check2(spec.name?.trim(), `${label5}.name \u4E0D\u80FD\u4E3A\u7A7A`);
        bindParent(spec, spec.group);
      }
      const data = {};
      for (const key of Object.keys(transform)) {
        if (spec[key] === void 0) continue;
        numbers(spec[key], 3, `${label5}.${key}`);
        data[key] = [...spec[key]];
      }
      const from = data.from ?? target?.from;
      const to = data.to ?? target?.to;
      check2(from && to, `${label5} \u9700\u8981 from \u548C to`);
      check2(to.every((v, axis2) => v > from[axis2]), `${label5}.to [${to}] \u5FC5\u987B\u9010\u8F74\u5927\u4E8E from [${from}]`);
      if (spec.inflate !== void 0 || target?.inflate && (data.from || data.to)) {
        const inflate = spec.inflate ?? target.inflate;
        check2(Format.inflate !== false || !inflate, `${label5}.inflate \u5F53\u524D\u683C\u5F0F\u53EA\u652F\u6301 0`);
        check2(Number.isFinite(inflate), `${label5}.inflate \u9700\u4E3A\u6709\u9650\u6570\u503C`);
        check2(to.every((v, axis2) => v - from[axis2] + 2 * inflate > 0), `${label5}.inflate=${inflate} \u4F1A\u4F7F\u65B9\u76D2\u67D0\u8F74\u5C3A\u5BF8\u5C0F\u4E8E\u6216\u7B49\u4E8E\u96F6`);
        data.inflate = inflate;
      }
      check2(!(spec.uv && spec.faces), `${label5} \u7684 uv \u548C faces \u4E8C\u9009\u4E00`);
      if (Array.isArray(spec.uv) && spec.uv.length === 4) {
        check2(!Format.box_uv || Format.optional_box_uv, `${label5} \u5F53\u524D\u683C\u5F0F\u4EC5\u652F\u6301\u76D2\u5F0F UV\uFF1Auv:[u,v]`);
        spec.faces = Object.fromEntries(directions.map((k) => [k, { uv: [...spec.uv] }]));
        delete spec.uv;
      }
      const materials = {};
      const textureOf2 = (id2) => resolve(textures2, id2, "\u7EB9\u7406");
      const main = spec.texture ? textureOf2(spec.texture) : !target ? texture : null;
      function bounds5(material) {
        const local = Format.per_texture_uv_size && material;
        if (!local && uvSize) return uvSize;
        return ["width", "height"].map((axis2) => local ? material["uv_" + axis2] || material[axis2] : Project["texture_" + axis2] || material?.[axis2] || Infinity);
      }
      const size2 = to.map((v, axis2) => v - from[axis2]);
      const perFace = expected2 && (Format.optional_box_uv || !Format.box_uv) && (fitted || size2.some((v) => !Number.isInteger(v)));
      const dims = perFace ? size2.map(Math.ceil) : size2;
      const box2 = !perFace && (Format.optional_box_uv ? !!Project.box_uv : !!Format.box_uv);
      if (expected2 && box2) check2(size2.every((v) => v >= 1), `${label5} \u76D2\u5F0F UV \u62DF\u5408\u8981\u6C42\u5404\u8F74\u5C3A\u5BF8 \u2265 1\uFF0C\u5F53\u524D [${size2}]`);
      if (!target && !spec.uv && !spec.faces) {
        const [width, height] = bounds5(main);
        const offset = allocate(dims, [width, height]);
        if (offset) spec.uv = offset;
        else if (main) throw new Error(`${label5} \u81EA\u52A8\u5C55\u5F00\u7A7A\u95F4\u4E0D\u8DB3\uFF1A${Format.per_texture_uv_size ? "\u7EB9\u7406" : "\u5DE5\u7A0B"} UV ${width}\xD7${height}\uFF0C\u9700\u7A7A\u4F4D ${2 * (dims[0] + dims[2])}\xD7${dims[1] + dims[2]}`);
        else spec.blockout = true;
      }
      if (spec.uv) {
        numbers(spec.uv, 2, `${label5}.uv`);
        const [x, y, z] = dims;
        const [u, v] = spec.uv;
        const [width, height] = bounds5(main);
        check2(u >= 0 && v >= 0 && u + 2 * (x + z) <= width && v + y + z <= height, `${label5}.uv \u4ECE [${u},${v}] \u5C55\u5F00 ${2 * (x + z)}\xD7${y + z} \u8D85\u51FA ${width}\xD7${height}`);
        data.box_uv = box2;
        const layout3 = unwrap(spec.uv, dims);
        if (box2) {
          data.uv_offset = [...spec.uv];
          reserve2(layout3);
        } else spec.faces = layout3;
      }
      if (spec.faces) {
        const keys = Object.keys(spec.faces);
        check2(keys.length && keys.every((k) => directions.includes(k)), `${label5}.faces \u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u9762\uFF0C\u9762\u540D\u4E3A ${directions.join("/")}`);
        if (!target || keys.some((k) => spec.faces[k].uv !== void 0 || spec.faces[k].rotation !== void 0)) {
          check2(target && !target.box_uv || directions.every((k) => spec.faces[k]?.uv), `${label5}.faces \u9700\u8981\u516D\u9762 UV\uFF0C\u7F3A\u5C11 ${directions.filter((k) => !spec.faces[k]?.uv).join("/")}`);
          data.box_uv = false;
        }
      }
      if (data.box_uv !== void 0 && !Format.optional_box_uv) check2(data.box_uv === !!Format.box_uv, `${label5} \u683C\u5F0F\u8981\u6C42 ${Format.box_uv ? "uv:[u,v]" : "faces \u9010\u9762\u5E03\u5C40"}`);
      for (const key of directions) {
        const f = spec.faces?.[key];
        const material = f?.texture ? textureOf2(f.texture) : main;
        if (material) materials[key] = material;
        if (!f) continue;
        const field2 = `${label5}.faces.${key}`;
        check2(f.uv !== void 0 || f.texture || f.rotation !== void 0, `${field2} \u81F3\u5C11\u9700\u8981 uv\u3001texture \u6216 rotation \u4E4B\u4E00`);
        check2(f.rotation === void 0 || face.properties.rotation.enum.includes(f.rotation), `${field2}.rotation \u53EF\u9009 0\u300190\u3001180\u3001270\uFF08\u5EA6\uFF09`);
        if (f.uv === void 0) continue;
        numbers(f.uv, 4, `${field2}.uv`);
        const [width, height] = bounds5(material);
        check2(f.uv[0] !== f.uv[2] && f.uv[1] !== f.uv[3], `${field2}.uv \u5BBD\u9AD8\u4E0D\u80FD\u4E3A\u96F6`);
        check2(f.uv.every((v, i) => v >= 0 && v <= (i % 2 ? height : width)), `${field2}.uv \u8D85\u51FA ${width}\xD7${height}`);
      }
      if (spec.faces) reserve2(spec.faces);
      return { spec, data, materials, target, expected: expected2 };
    }
    const plans2 = cubes.map((c, i) => planCube({ ...c }, `cubes[${i}]`, void 0, fitted ? c : void 0));
    modify.forEach((c, i) => plans2.push(planCube({ ...c }, `modify[${i}]`, resolve(existing, c.uuid || c.name, "\u65B9\u76D2"))));
    let fit, reviewContacts;
    if (curves2.length || review) {
      const results = curves2.map((spec) => solveCurve(spec, Format));
      const generated = results.flatMap((result) => result.cubes);
      check2(generated.length <= 256, "\u6BCF\u6279\u6700\u591A\u751F\u6210 256 \u4E2A\u66F2\u7EBF\u65B9\u76D2");
      const first = plans2.length;
      generated.forEach((c) => plans2.push(planCube({ ...c }, c.name, void 0, c)));
      const nodes2 = /* @__PURE__ */ new Map();
      const parentOf2 = (spec) => nodes2.get(parents.get(spec)) ?? parents.get(spec) ?? "root";
      for (const group of groups) nodes2.set(group, { ...group, type: "group", parent: parentOf2(group) });
      const elements = existing.filter((c) => !targets.has(c));
      const firstGenerated = elements.length + first;
      for (const { spec, data, materials, target } of plans2) {
        const faces2 = Object.fromEntries(directions.map((key) => {
          const material = materials[key];
          const face2 = target?.faces[key];
          if (material) return [key, { ...face2, texture: material.uuid ?? material.name, getTexture: () => material }];
          const implicit = Format.single_texture && textures2.length;
          return [key, face2 ?? { texture: implicit ? "unresolved" : false }];
        }));
        elements.push({ ...target, type: "cube", name: target?.name ?? spec.name, ...data, faces: faces2, parent: target?.parent ?? parentOf2(spec) });
      }
      if (review) reviewContacts = inspectContacts(elements, 0.01, elements.length - plans2.length);
      if (curves2.length) {
        const contacts = review && !first ? reviewContacts : inspectContacts(elements, 0.01, firstGenerated);
        const reports = results.map((r) => r.report);
        const blockers = reports.flatMap((r) => r.blockers.map((reason) => `${r.name}\uFF1A${reason}`));
        if (contacts.coplanar) blockers.push(`\u540C\u5411\u91CD\u9762 ${contacts.coplanar} \u5904\u672A\u786E\u8BA4\u5185\u85CF\uFF1A${contacts.examples[0]}`);
        fit = { reports, contacts, blockers, generated, unwrapped: plans2.slice(first).filter((p) => p.spec.blockout).length };
      }
    }
    const aspects = { elements: [...targets], outliner: !!(groups.length || plans2.length > targets.size) };
    if (groups.length) aspects.groups = [];
    if (uvSize) aspects.uv_mode = true;
    if (texture) Object.assign(aspects, { textures: [], bitmap: true });
    return { plans: plans2, parents, groups, texture, targets, fit, aspects, uvSize, reviewContacts };
  }
  function curve({ op = "fit", page: page2 = 0, ...spec }) {
    check2(Number.isInteger(page2) && page2 >= 0, "page \u5E94\u4E3A\u975E\u8D1F\u6574\u6570");
    if (op === "create") {
      check2(!page2, "create \u4E0D\u63A5\u53D7\u5206\u9875");
      return edit({ curves: [spec] });
    }
    check2(op === "sample" || op === "fit", "curve.op \u5E94\u4E3A sample\u3001fit \u6216 create");
    const fit = op === "fit" ? planEdit({ curves: [{ name: "curve", ...spec }] }).fit : null;
    const items = fit ? fit.generated : curveSample(spec);
    const limit = fit ? 8 : 32, start = page2 * limit;
    check2(start < items.length, `page \u8D85\u51FA\u8303\u56F4 0\u2013${Math.ceil(items.length / limit) - 1}`);
    const summary2 = fit ? { ...fit.reports[0], contacts: fit.contacts, unwrapped: fit.unwrapped, blockers: fit.blockers, canCreate: !fit.blockers.length } : {};
    const output = { ...summary2, total: items.length, page: page2, pages: Math.ceil(items.length / limit), [fit ? "cubes" : "points"]: items.slice(start, start + limit) };
    return info(output);
  }
  function edit(args = {}) {
    check2(globalThis.Project && globalThis.Format, "\u6CA1\u6709\u6253\u5F00\u7684\u5DE5\u7A0B\u6216\u7F3A\u5C11\u5DE5\u7A0B\u683C\u5F0F");
    check2(!Undo.current_save, "\u7F16\u8F91\u5668\u6709\u672A\u5B8C\u6210\u7684\u4FEE\u6539");
    const plan7 = planEdit(args);
    if (plan7.fit?.blockers.length) throw Error(`\u66F2\u7EBF\u672A\u63D0\u4EA4\uFF1A${plan7.fit.blockers.join("\uFF1B")}`);
    Undo.initEdit(plan7.aspects);
    try {
      const result = writeEdit(plan7);
      Undo.finishEdit("Blockbench-new: \u7F16\u8F91\u6A21\u578B");
      return result;
    } catch (error) {
      try {
        Undo.cancelEdit(true);
      } catch (rollback) {
        throw new Error(`${error.message}\uFF0C\u56DE\u6EDA\u5931\u8D25\uFF1A${rollback.message}`);
      }
      throw error;
    }
  }
  function writeEdit(args) {
    const { plans: plans2, parents, groups, texture, targets, fit, aspects } = args;
    const changes = [];
    let changeCount = 0;
    const compare3 = (target, field2, before, after) => {
      if (JSON.stringify(before) === JSON.stringify(after)) return;
      changeCount++;
      if (changes.length < 4) changes.push({ name: target.name, uuid: target.uuid, field: field2, before, after });
    };
    const created = /* @__PURE__ */ new Map();
    function mount(item, spec, list4) {
      list4.push(item);
      const parent = parents.get(spec);
      if (parent) item.addTo(created.get(parent) ?? parent);
      item.init();
      created.set(spec, item);
    }
    {
      if (args.uvSize) [Project.texture_width, Project.texture_height] = args.uvSize;
      if (texture) {
        const t = new Texture({ name: texture.name });
        t.internal = true;
        t.width = t.canvas.width = texture.width;
        t.height = t.canvas.height = texture.height;
        if (Format.per_texture_uv_size) {
          t.uv_width = t.width;
          t.uv_height = t.height;
        }
        aspects.textures.push(t);
        t.add(false);
        created.set(texture, t);
      }
      for (const g of groups) mount(new Group({ name: g.name, origin: g.origin, rotation: g.rotation }), g, aspects.groups);
      for (const { spec, data, materials, target, expected: expected2 } of plans2) {
        const cube3 = target ?? new Cube({ name: spec.name, ...data, autouv: 0 });
        if (target) {
          for (const [key, value] of Object.entries(data)) compare3(cube3, key, cube3[key], value);
          Object.assign(cube3, data);
        }
        for (const key of directions) {
          const f = spec.faces?.[key];
          if (target && f) for (const field2 of ["uv", "rotation"]) {
            if (f[field2] !== void 0) compare3(cube3, `${key}.${field2}`, cube3.faces[key][field2], f[field2]);
          }
          if (f) {
            if (f.uv !== void 0) cube3.faces[key].uv = [...f.uv];
            if (f.rotation !== void 0) cube3.faces[key].rotation = f.rotation;
          }
          const material = materials[key];
          if (material) {
            const id2 = (created.get(material) ?? material).uuid;
            if (target) compare3(cube3, `${key}.texture`, cube3.faces[key].texture, id2);
            cube3.faces[key].texture = id2;
          }
        }
        if (!target) mount(cube3, spec, aspects.elements);
        if (expected2) for (const key of ["from", "to", "origin", "rotation"]) {
          check2(expected2[key].every((v, i) => Math.abs(v - cube3[key]?.[i]) < 1e-6), `${spec.name} \u7684 ${key} \u88AB\u5F53\u524D\u683C\u5F0F\u8C03\u6574\uFF0C\u65E0\u6CD5\u4FDD\u7559\u62DF\u5408\u7ED3\u679C`);
        }
      }
      if (texture) {
        const t = created.get(texture);
        if (texture.fill) {
          t.ctx.fillStyle = texture.fill;
          t.ctx.fillRect(0, 0, t.width, t.height);
        }
        for (const { uv: [x, y, u, v], color: color2 } of texture.rectangles ?? []) {
          t.ctx.fillStyle = color2;
          t.ctx.fillRect(x, y, u - x, v - y);
        }
        t.updateChangesAfterEdit();
      }
      globalThis.Canvas?.updateView({ elements: aspects.elements, element_aspects: { transform: true, geometry: true, uv: true, faces: true }, outliner: aspects.outliner });
      const unwrapped = plans2.filter((p) => p.spec.blockout).length;
      const added = { groups: groups.length, cubes: plans2.length - targets.size, textures: texture ? 1 : 0 };
      const createdLabels = [added.groups && `${added.groups} \u4E2A\u5206\u7EC4`, added.cubes && `${added.cubes} \u4E2A\u65B9\u76D2`, texture && `1 \u5F20\u7EB9\u7406 ${cell(texture.name)}`].filter(Boolean);
      let text2 = [createdLabels.length && `\u65B0\u589E ${createdLabels.join("\u3001")}`, targets.size && `\u4FEE\u6539 ${targets.size} \u4E2A\u65B9\u76D2`, args.uvSize && `UV ${args.uvSize.join("\xD7")}`].filter(Boolean).join("\uFF0C") + "\u3002";
      if (unwrapped) text2 += `UV \u7A7A\u95F4\u4E0D\u8DB3\uFF0C${unwrapped} \u4E2A\u767D\u6A21\u672A\u5C55\u5F00\u3002`;
      for (const c of changes) text2 += `
${cell(c.name)} ${c.field}: ${cell(c.before)} \u2192 ${cell(c.after)}`;
      if (changeCount > changes.length) text2 += `
\u53E6 ${changeCount - changes.length} \u5904\u53D8\u5316\uFF0Cbb_inspect \u67E5 elements \u6216 uv\u3002`;
      if (fit) {
        for (const r of fit.reports) {
          text2 += `
${r.name} \xB7 ${r.count}/${r.maxCubes} \u76D2\uFF0C`;
          if (r.mode === "disc") text2 += `\u6B63 ${r.samples} \u8FB9\uFF0C\u8F83\u771F\u5706\u6700\u5927\u5185\u7F29 ${r.metrics.radialError.toFixed(4)}\uFF0C\u5355\u9762\u539A\u5EA6\u8BA9\u5C42 ${r.error.toFixed(4)}\u3002`;
          else if (r.mode === "sphere") text2 += `\u534A\u7403\u5206\u6BB5 ${r.metrics.sectors.join("/")}\uFF0C\u534A\u5F84\u504F\u5DEE\u4E0A\u754C ${r.error.toFixed(4)}\u3002`;
          else text2 += `${r.samples} \u91C7\u6837\uFF0C\u504F\u5DEE\u7EA6 ${r.error.toFixed(4)}${r.metrics ? `\uFF0C\u8D8A\u754C/\u7F3A\u5931\u9762\u79EF ${r.metrics.extraArea.toFixed(4)}/${r.metrics.missingArea.toFixed(4)}` : ""}\u3002${r.warnings.join("\uFF1B")}`;
        }
        const c = fit.contacts;
        text2 += `
\u9759\u6001\u7B5B\u67E5\uFF1A\u5185\u85CF\u540C\u5411\u9762 ${c.hidden}\uFF0C\u5F85\u6838\u91CD\u9762 ${c.coplanar}\u3001\u8FD1\u9762 ${c.near}\u3001\u76F8\u4EA4\u5019\u9009 ${c.intersections} \u5BF9\uFF08\u542B\u642D\u63A5\uFF09\u3002${c.examples.join("\uFF0C")}`;
      }
      return { text: text2, data: { added, modified: targets.size, unwrapped, uvSize: args.uvSize, changeCount, changes } };
    }
  }

  // desktop/motion.js
  var channels = ["position", "rotation", "scale"];
  var interpolations = ["linear", "catmullrom", "bezier", "step"];
  var easings = ["linear", ...["Sine", "Quad", "Cubic"].flatMap((shape3) => ["easeIn", "easeOut", "easeInOut"].map((prefix) => prefix + shape3))];
  var curves = { interpolation: { type: "string", enum: interpolations, description: "linear\u3001catmullrom\u3001bezier\u3001step\u3002" }, easing: { type: "string", enum: easings, description: "\u4EC5 GeckoLib\uFF0C\u4F5C\u7528\u4E8E\u5230\u8FBE\u8BE5\u952E\u7684\u6BB5\u3002" } };
  var pair2 = { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2 };
  var loops = ["once", "loop", "hold"];
  var motionSchema = {
    type: "object",
    additionalProperties: false,
    properties: {
      animation_id: { type: "string", minLength: 1, description: "\u5DF2\u6709\u52A8\u753B\u7684 UUID \u6216\u552F\u4E00\u540D\u79F0\u3002" },
      name: { type: "string", minLength: 1, description: "\u65B0\u52A8\u753B\u540D\uFF0C\u81EA\u52A8\u52A0 animation. \u524D\u7F00\u3002GeckoLib \u6620\u5C04\uFF1Aaim \u5171\u7528\uFF0Caim.fp \u4EC5\u7B2C\u4E00\u4EBA\u79F0\uFF0Caim.tp \u4EC5\u7B2C\u4E09\u4EBA\u79F0\u3002\u4E0E animation_id \u4E8C\u9009\u4E00\u3002" },
      length: { type: "number", minimum: 0, maximum: 1e4, description: "\u79D2\uFF0C\u7701\u7565\u65F6\u53D6\u539F\u65F6\u957F\u4E0E\u672C\u6B21\u672B\u952E\u65F6\u95F4\u7684\u8F83\u5927\u503C\u3002\u663E\u5F0F\u503C\u4E0D\u53EF\u77ED\u4E8E\u8BE5\u503C\u3002" },
      loop: { type: "string", enum: loops },
      replace: { type: "boolean", description: "true \u65F6\u66FF\u6362\u540C\u9AA8\u9ABC\u3001\u901A\u9053\u548C\u65F6\u95F4\u7684\u5355\u503C\u952E\u3002" },
      tracks: {
        type: "array",
        minItems: 1,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["channel", "keyframes"],
          oneOf: [
            { required: ["bone"], properties: { bone: { type: "string" }, controller: { type: "null" } } },
            { required: ["controller"], properties: { bone: { type: "null" }, controller: { type: "string" }, channel: { const: "position" } } }
          ],
          properties: {
            bone: { type: "string", minLength: 1, description: "\u9AA8\u9ABC\u7EC4\u6216 IK \u63A7\u5236\u5668\u7684\u540D\u79F0\u6216 UUID\u3002\u4E0E controller \u4E8C\u9009\u4E00\u3002" },
            controller: { type: "string", minLength: 1, description: "IK \u63A7\u5236\u5668\u6216\u6781\u70B9\u7A7A\u7269\u4F53\u7684\u540D\u79F0\u6216 UUID\u3002\u4EC5 position\uFF0C\u503C\u4E3A\u76F8\u5BF9\u521D\u59CB\u4F4D\u7F6E\u7684\u504F\u79FB\u3002" },
            channel: { type: "string", enum: channels },
            ...curves,
            keyframes: {
              type: "array",
              minItems: 1,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["time", "value"],
                properties: {
                  time: { type: "number", minimum: 0, maximum: 1e4, description: "\u65F6\u95F4\uFF08\u79D2\uFF09\uFF0C0\u201310000\uFF0C\u4E25\u683C\u9012\u589E\u4E14\u95F4\u9694\u81F3\u5C11 0.001 \u79D2\u3002" },
                  value: { anyOf: [{ type: "number" }, { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 }], description: "\u6807\u91CF\u6216 [x,y,z]\uFF0Crotation \u5355\u4F4D\u4E3A\u5EA6\u3002" },
                  ...curves,
                  handles: {
                    type: "object",
                    additionalProperties: false,
                    required: ["outgoing", "incoming"],
                    description: "Bezier \u63A7\u5236\u70B9 [\u65F6\u95F4\u6BD4\u4F8B,\u503C\u6BD4\u4F8B]\uFF0C\u4E24\u9879\u6709\u9650\u6570\uFF0C\u65F6\u95F4\u6BD4\u4F8B 0\u20131\u3002\u4E24\u952E\u5747\u8BBE bezier\u3002",
                    properties: { outgoing: pair2, incoming: pair2 }
                  }
                }
              }
            }
          }
        }
      }
    },
    required: ["tracks"]
  };
  var motionHelp = `tracks \u6309\u9AA8\u9ABC\u7EC4\u540D\u6216 UUID \u6307\u5B9A position\u3001rotation\u3001scale\u3002\u5173\u952E\u5E27\u65F6\u95F4\u4E3A\u79D2\uFF0C\u6309\u5347\u5E8F\u6392\u5217\uFF0C\u95F4\u9694\u81F3\u5C11 0.001 \u79D2\u3002value \u4E3A\u6807\u91CF\u6216 XYZ\uFF0Crotation \u7528\u5EA6\u3002interpolation \u53EF\u9009 linear\u3001catmullrom\u3001bezier\u3001step\u3002\u65B0\u5EFA\u4F20 name\uFF0C\u4FEE\u6539\u4F20 animation_id\uFF0C\u4E8C\u9009\u4E00\u3002
\u793A\u4F8B\uFF1A{"revision":"1","name":"turn","length":1.2,"tracks":[{"bone":"head","channel":"rotation","interpolation":"linear","keyframes":[{"time":0,"value":0},{"time":0.25,"value":[0,25,0]},{"time":1.2,"value":0}]}]}
GeckoLib \u6620\u5C04\u5171\u7528\u540C\u4E00\u5BF9\u81C2\u9AA8\uFF1Aname:"aim" \u4E24\u89C6\u89D2\u5171\u7528\uFF0C"aim.fp" \u4EC5\u7B2C\u4E00\u4EBA\u79F0\uFF0C"aim.tp" \u4EC5\u7B2C\u4E09\u4EBA\u79F0\u3002\u5404\u89C6\u89D2\u5148\u9009\u81EA\u5DF1\u7684\u4E13\u7528\u7247\u6BB5\uFF0C\u518D\u9009\u65E0\u540E\u7F00\u5171\u7528\u7247\u6BB5\uFF0C\u5426\u5219\u9759\u6001\u3002\u7B2C\u4E09\u4EBA\u79F0\u4EC5\u6839\u8F68\u6DF7\u5408\uFF0C\u6309\u5B9E\u9645\u73A9\u5BB6\u5C42\u914D\u7F6E driver \u540E\u7528 bb_render(firstPerson:true,thirdPerson:true) \u540C\u6B65\u5BF9\u7167\u3002
\u6BCF\u8F68\u7528 bone \u6216 controller \u4E8C\u9009\u4E00\u3002controller \u6309\u540D\u79F0\u6216 UUID \u6307\u5B9A\u63A7\u5236\u5668\u6216\u6781\u70B9\u7A7A\u7269\u4F53\uFF0C\u53EA\u5199 position\uFF0C\u76F8\u5BF9\u521D\u59CB\u4F4D\u7F6E\u504F\u79FB\u3002bone \u4E5F\u53EF\u6307\u5B9A\u63A7\u5236\u5668\uFF0C\u540C\u540D\u65F6\u4F18\u5148\u9AA8\u9ABC\u7EC4\u3002IK \u9700\u5728\u5F53\u524D\u52A8\u753B\u7ED9\u63A7\u5236\u5668\u81F3\u5C11\u4E00\u4E2A\u4F4D\u7F6E\u952E\uFF0C\u56FA\u5B9A\u76EE\u6807\u53EF\u5728 0 \u79D2\u5199\u96F6\u504F\u79FB\u3002
\u591A\u9AA8\u52A8\u753B\u5148\u67E5 bb_catalog(name="constraint")\uFF0C\u7528 bb_call(name="constraint",args:{}) \u56DE\u8BFB\u5E76\u590D\u7528\u3002\u8DE8\u94FE\u8DDF\u968F\u7528 copy_position\uFF0C\u6BD4\u4F8B\u6216\u53CD\u5411\u4F20\u52A8\u7528 copy_rotation\uFF0C\u5173\u8282\u6D3B\u52A8\u8303\u56F4\u548C\u6ED1\u8F68\u884C\u7A0B\u7528 limit_rotation / limit_position\u3002\u590D\u5236\u8F74\u53EA\u7ED9\u9A71\u52A8\u7AEF\u6253\u952E\uFF1B\u9650\u4F4D\u8F74\u4ECD\u9700\u52A8\u4F5C\u8F93\u5165\u3002\u7EA6\u675F\u4F5C\u7528\u4E8E\u6574\u4E2A\u5DE5\u7A0B\uFF0C\u4E34\u65F6\u63A5\u89E6\u4E0D\u8981\u7ED1\u6C38\u4E45\u8DDF\u968F\u3002
\u843D\u811A\u652F\u6491\u3001\u6293\u63E1\u3001\u51FB\u6253\u7B49\u6709\u660E\u786E\u672B\u7AEF\u76EE\u6807\u65F6\u7528 IK\uFF1B\u63A7\u5236\u5668\u653E\u5728\u53D7\u63A7\u94FE\u5916\uFF0C\u6309\u9700\u7528 pole \u6307\u5B9A\u8098\u819D\u5F2F\u66F2\u65B9\u5411\u3002\u81EA\u7531\u6446\u52A8\u53EF\u7528 FK\u3002\u5DF2\u6709 upper \u2192 forearm \u2192 hand \u4E09\u7EA7\u7EC4\uFF0Chand \u521D\u59CB\u8F74\u5FC3\u4E3A [4,0,0] \u65F6\uFF1A
\u5148 bb_call\uFF1A{"revision":"1","name":"rig","args":{"items":[{"type":"ik","name":"grip","source":"upper","target":"hand","position":[4,0,0]}]}}
\u518D bb_motion\uFF08\u7528\u6700\u65B0 revision\uFF09\uFF1A{"revision":"2","name":"reach","tracks":[{"controller":"grip","channel":"position","keyframes":[{"time":0,"value":0},{"time":0.5,"value":[0,2,-1]}]}]}
\u7528 bb_render(rig:true) \u68C0\u67E5\u4E2D\u95F4\u5E27\u548C\u63A5\u89E6\u70B9\uFF0C\u786E\u8BA4\u5F53\u524D\u7247\u6BB5\u7684\u76EE\u6807\u6709\u4F4D\u7F6E\u952E\uFF1B\u6781\u70B9\u952E\u4E0D\u80FD\u6FC0\u6D3B\u76EE\u6807\u3002\u4FDD\u7559\u63A7\u5236\u5668\uFF0C\u5BFC\u51FA\u52A8\u753B\u65F6\u518D\u70D8\u7119\u3002
\u539F\u751F Bezier \u7684 handles \u653E\u5728\u8D77\u70B9\u952E\uFF0C\u5305\u542B outgoing \u548C incoming \u63A7\u5236\u70B9\u3002\u8BE5\u952E\u4E0E\u4E0B\u4E00\u952E\u5747\u8BBE bezier\u3002GeckoLib \u7528 linear \u63D2\u503C\u548C\u7EC8\u70B9\u952E easing\uFF0C\u5982 easeInOutSine\u3002\u66FF\u6362\u540C\u4E00\u65F6\u95F4\u7684\u5355\u503C\u952E\u9700 replace:true\u3002\u7701\u7565 length \u65F6\u53D6\u539F\u65F6\u957F\u4E0E\u672C\u6B21\u672B\u952E\u65F6\u95F4\u7684\u8F83\u5927\u503C\uFF0C\u663E\u5F0F\u503C\u4E0D\u53EF\u77ED\u4E8E\u8BE5\u503C\u3002\u5FAA\u73AF\u68C0\u67E5\u9996\u5C3E\u59FF\u6001\uFF0C\u5B8C\u6574\u8F6C\u5708\u53EF\u7528 360\xB0\u3002`;
  function resolve2(items, id2, kind) {
    const exact = items.find((item) => item.uuid === id2);
    if (exact) return exact;
    const matches = items.filter((item) => item.name === id2);
    if (!matches.length) throw new Error(`\u627E\u4E0D\u5230${kind}\u201C${id2}\u201D\u3002`);
    if (matches.length > 1) throw new Error(`${kind}\u201C${id2}\u201D\u91CD\u540D\uFF0C\u7528 UUID\uFF1A${matches.slice(0, 4).map((item) => item.uuid).join("\u3001")}\u3002`);
    return matches[0];
  }
  var axes4 = ["x", "y", "z"];
  function planTracks(args, animation, gecko, groups = Group.all) {
    if (!Array.isArray(args.tracks) || !args.tracks.length) throw new Error("tracks \u81F3\u5C11\u9700\u8981 1 \u6761\u8F68\u9053\u3002");
    const seen = /* @__PURE__ */ new Set();
    const controllers2 = globalThis.NullObject?.all ?? [];
    return args.tracks.map((track, index2) => {
      if (track.bone !== void 0 === (track.controller !== void 0)) throw new Error(`tracks[${index2}] \u9700\u6307\u5B9A bone \u6216 controller\uFF0C\u4E8C\u9009\u4E00\u3002`);
      const idOrName = track.controller ?? track.bone;
      const control = track.controller !== void 0 || controllers2.some((o) => o.uuid === idOrName) || !groups.some((o) => o.uuid === idOrName || o.name === idOrName) && controllers2.some((o) => o.name === idOrName);
      const group = control ? resolve2(controllers2, idOrName, "\u63A7\u5236\u5668") : resolve2(groups, idOrName, "\u9AA8\u9ABC");
      const { channel, keyframes } = track;
      const label5 = `${group.name}.${channel}`;
      if (control && channel !== "position") throw new Error(`\u63A7\u5236\u5668 ${label5} \u4EC5\u652F\u6301 position \u901A\u9053\u3002`);
      if (control && group.locked) throw new Error(`\u63A7\u5236\u5668 ${group.name} \u5DF2\u9501\u5B9A\u3002`);
      if (!channels.includes(channel)) throw new Error(`${label5} \u4E0D\u652F\u6301\u901A\u9053\u201C${channel}\u201D\uFF0C\u53EF\u9009 ${channels.join("\u3001")}\u3002`);
      if (!Array.isArray(keyframes) || !keyframes.length) throw new Error(`${label5}.keyframes \u81F3\u5C11\u9700\u8981 1 \u4E2A\u5173\u952E\u5E27\u3002`);
      const id2 = `${group.uuid}.${channel}`;
      if (seen.has(id2)) throw new Error(`${label5} \u91CD\u590D\u3002`);
      seen.add(id2);
      const old = animation?.animators[group.uuid]?.[channel] ?? [];
      const keys = keyframes.map(({ time, value, handles, ...options5 }, index3) => {
        if (!Number.isFinite(time) || time < 0 || index3 && time - keyframes[index3 - 1].time < 1e-3) throw new Error(`${label5}.keyframes[${index3}].time=${time}\uFF0C\u9700\u975E\u8D1F\u4E14\u6BD4\u4E0A\u4E00\u952E\u81F3\u5C11\u5927 0.001 \u79D2\u3002`);
        const xyz4 = Array.isArray(value) ? value : [value, value, value];
        if (xyz4.length !== 3 || !xyz4.every(Number.isFinite)) throw new Error(`${label5} ${time}s \u7684 value \u9700\u4E3A\u6709\u9650\u6807\u91CF\u6216 3 \u4E2A\u6709\u9650 XYZ \u6570\u503C\u3002`);
        const matches = old.filter((key) => Math.abs(key.time - time) < 1e-3);
        const existing = matches[0];
        if (matches.length > 1) throw new Error(`${label5} ${time}s \u9644\u8FD1\u6709 ${matches.length} \u4E2A\u5173\u952E\u5E27\uFF0C\u9700\u5148\u5C06\u5B83\u4EEC\u9519\u5F00\u81F3\u5C11 0.001 \u79D2\u3002`);
        if (existing && Math.abs(existing.time - time) > 1e-7) throw new Error(`${label5} ${time}s \u4E0E\u5DF2\u6709\u5173\u952E\u5E27 ${existing.time}s \u95F4\u9694\u4E0D\u8DB3 0.001 \u79D2\u3002`);
        if (existing && !args.replace) throw new Error(`${label5} \u5DF2\u6709 ${time}s \u5173\u952E\u5E27\uFF0C\u66FF\u6362\u9700\u8BBE replace:true\u3002`);
        if (existing && (existing.data_points.length !== 1 || axes4.some((axis2) => !Number.isFinite(Number(existing.get(axis2)))))) throw new Error(`${label5} ${time}s \u542B\u591A\u503C\u6216\u8868\u8FBE\u5F0F\uFF0Creplace \u4EC5\u652F\u6301\u5355\u503C\u6570\u503C\u952E\u3002`);
        const interpolation2 = options5.interpolation ?? track.interpolation ?? existing?.interpolation ?? "linear";
        const easing = options5.easing ?? track.easing;
        if (!interpolations.includes(interpolation2)) throw new Error(`\u672A\u77E5 interpolation \u201C${interpolation2}\u201D\uFF0C\u53EF\u9009 ${interpolations.join("\u3001")}\u3002`);
        if (gecko && ["bezier", "step"].includes(interpolation2)) throw new Error(`GeckoLib \u4E0D\u652F\u6301 interpolation \u201C${interpolation2}\u201D\uFF0C\u6539\u7528 linear \u548C easing\u3002`);
        if (easing !== void 0 && (!gecko || !easings.includes(easing) || interpolation2 !== "linear")) throw new Error(`easing \u201C${easing}\u201D \u65E0\u6548\uFF0C\u4EC5 GeckoLib \u7684 linear \u63D2\u503C\u652F\u6301 ${easings.join("\u3001")}\u3002`);
        if (handles) {
          const points2 = [handles.outgoing, handles.incoming];
          if (points2.some((p) => !Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite) || p[0] < 0 || p[0] > 1)) throw new Error(`${label5} Bezier handles \u9700\u4E3A [\u65F6\u95F4\u6BD4\u4F8B,\u503C\u6BD4\u4F8B]\uFF0C\u4E24\u9879\u6709\u9650\u6570\u4E14\u65F6\u95F4\u6BD4\u4F8B\u5728 0\u20131\u3002`);
        }
        return { time, xyz: xyz4, interpolation: interpolation2, easing, existing, handles };
      });
      keys.forEach((key, i) => {
        if (!key.handles) return;
        const next = keys[i + 1];
        if (key.interpolation !== "bezier" || next?.interpolation !== "bezier" || old.some((frame3) => frame3.time > key.time && frame3.time < next.time)) throw new Error(`${label5} ${key.time}s \u7684 handles \u5E94\u653E\u5728\u8D77\u70B9\u952E\uFF0C\u9700\u540C\u65F6\u4F20\u5165\u76F8\u90BB\u7684\u7EC8\u70B9\u952E\uFF0C\u4E24\u952E\u5747\u8BBE bezier\u3002`);
        const { outgoing, incoming } = key.handles;
        const duration = next.time - key.time;
        const delta = next.xyz.map((v, j) => v - key.xyz[j]);
        key.right = delta.map((d) => outgoing[1] * d);
        next.left = delta.map((d) => (incoming[1] - 1) * d);
        if (![...key.right, ...next.left].every(Number.isFinite)) throw new Error(`${label5} Bezier \u63A7\u5236\u67C4\u6570\u503C\u6EA2\u51FA\u3002`);
        key.rightTime = duration * outgoing[0];
        next.leftTime = duration * (incoming[0] - 1);
      });
      return { group, channel, keys, label: label5 };
    });
  }
  function writeTrack(animation, { group, channel, keys, label: label5 }, gecko) {
    const animator = animation.getBoneAnimator(group);
    if (!animator) throw new Error(`${label5} \u6CA1\u6709\u53EF\u7528\u7684\u9AA8\u9ABC\u52A8\u753B\u5668\u3002`);
    const quaternion2 = Format.per_animator_rotation_interpolation ? animator.quaternion_interpolation : Format.quaternion_interpolation;
    if (channel === "rotation" && quaternion2 && keys.some((key) => ["bezier", "catmullrom"].includes(key.interpolation))) throw new Error(`${label5} \u4F7F\u7528\u56DB\u5143\u6570\u65CB\u8F6C\uFF0C${keys.find((key) => ["bezier", "catmullrom"].includes(key.interpolation)).interpolation} \u63D2\u503C\u65E0\u6548\u3002`);
    for (const key of keys) {
      const { time, interpolation: interpolation2, xyz: xyz4, easing } = key;
      const frame3 = key.existing ?? animator.addKeyframe({ time, channel, interpolation: interpolation2, data_points: [{}] });
      if (!frame3 || !animator[channel].includes(frame3)) throw new Error(`${label5} ${time}s \u5173\u952E\u5E27\u672A\u5199\u5165\u3002`);
      frame3.interpolation = interpolation2;
      if (frame3.uniform && new Set(xyz4).size > 1) frame3.uniform = false;
      axes4.forEach((axis2, index2) => frame3.set(axis2, xyz4[index2]));
      if (gecko && (easing !== void 0 || interpolation2 !== "linear")) {
        frame3.easing = easing;
        frame3.easingArgs = void 0;
      }
      for (const side of ["left", "right"]) {
        if (!key[side]) continue;
        frame3.bezier_linked = false;
        frame3[`bezier_${side}_time`] = Array(3).fill(key[side + "Time"]);
        frame3[`bezier_${side}_value`] = key[side];
      }
    }
    if (animation.loop !== "loop") return;
    const ordered = [...animator[channel]].sort((a, b) => a.time - b.time);
    const start = ordered[0], end = ordered.at(-1);
    if ([start, end].some((key) => key.data_points.length !== 1)) return `${label5} \u9996\u5C3E\u542B\u591A\u503C\uFF0C\u9700\u6838\u5BF9\u5FAA\u73AF\u63A5\u7F1D`;
    for (const axis2 of axes4) {
      const diff = Number(end.get(axis2)) - Number(start.get(axis2));
      if (!Number.isFinite(diff)) return `${label5} \u9996\u5C3E\u542B\u8868\u8FBE\u5F0F\uFF0C\u9700\u6838\u5BF9\u5FAA\u73AF\u63A5\u7F1D`;
      const gap2 = channel === "rotation" ? diff - 360 * Math.round(diff / 360) : diff;
      if (Math.abs(gap2) > 1e-6) return `${label5} \u9996\u5C3E ${channel} \u4E0D\u4E00\u81F4\uFF0C\u5FAA\u73AF\u53EF\u80FD\u8DF3\u53D8`;
    }
  }
  function planMotion(args, groups = globalThis.Group?.all ?? []) {
    if (!globalThis.Project || !globalThis.Format?.animation_mode) throw new Error("\u5F53\u524D\u5DE5\u7A0B\u683C\u5F0F\u4E0D\u652F\u6301\u52A8\u753B\u3002");
    if (Boolean(args.name) === Boolean(args.animation_id)) throw new Error("name \u4E0E animation_id \u4E8C\u9009\u4E00\uFF1A\u65B0\u5EFA\u7528 name\uFF0C\u4FEE\u6539\u7528 animation_id\u3002");
    if (args.loop !== void 0 && !loops.includes(args.loop)) throw new Error(`loop \u201C${args.loop}\u201D \u65E0\u6548\uFF0C\u53EF\u9009 ${loops.join("\u3001")}\u3002`);
    const creating = !args.animation_id;
    const name = creating ? args.name.trim().replace(/^(?!animation\.)/, "animation.") : void 0;
    if (creating && (name === "animation." || Animation.all.some((item) => item.name === name))) throw new Error(name === "animation." ? "name \u4E0D\u80FD\u4E3A\u7A7A\u3002" : `\u52A8\u753B\u201C${name}\u201D\u5DF2\u5B58\u5728\uFF0C\u4FEE\u6539\u8BF7\u7528 animation_id\u3002`);
    const target = creating ? null : resolve2(Animation.all, args.animation_id, "\u52A8\u753B");
    const gecko = Format.id === "geckolib_model";
    const tracks = planTracks(args, target, gecko, groups);
    const latest = tracks.reduce((max, track) => Math.max(max, track.keys.at(-1).time), target?.length ?? 0);
    const length3 = args.length ?? latest;
    if (!Number.isFinite(length3) || length3 < latest || length3 > 1e4) throw new Error(`length=${length3} \u79D2\uFF0C\u53EF\u7528\u8303\u56F4 ${latest}\u201310000 \u79D2\uFF08\u6309\u539F\u65F6\u957F\u548C\u672B\u952E\u65F6\u95F4\u8BA1\u7B97\uFF09\u3002`);
    return { target, name, tracks, length: length3, creating, gecko, loop: args.loop };
  }
  function writeMotion(plan7, animations) {
    const { creating, name, tracks, length: length3, gecko, loop } = plan7;
    let { target } = plan7;
    const warnings = [];
    if (creating) {
      target = new Animation({ name, loop: loop ?? "once", length: length3 });
      animations.push(target);
      target.add(false);
    }
    target.length = length3;
    if (loop) target.loop = loop;
    for (const track of tracks) {
      const warning = writeTrack(target, track, gecko);
      if (warning) warnings.push(warning);
    }
    if (creating) target.calculateSnappingFromKeyframes?.();
    const fps = target.snapping;
    if (fps && tracks.some((track) => track.keys.some(({ time }) => Math.abs(time * fps - Math.round(time * fps)) > 0.01))) warnings.push(`\u90E8\u5206\u5173\u952E\u5E27\u4E0D\u5728 ${fps} fps \u7F51\u683C\uFF0C\u5BFC\u51FA\u53EF\u80FD\u53D6\u6574`);
    return { target, warnings };
  }
  function animationRollback(animations) {
    const prior = new Map(animations.map((target) => [target, { length: target.length, loop: target.loop, ids: new Set(Object.keys(target.animators)) }]));
    return () => {
      for (const target of animations) {
        if (!Animation.all.includes(target)) continue;
        const previous = prior.get(target);
        if (!previous) {
          target.remove(false);
          continue;
        }
        target.length = previous.length;
        target.loop = previous.loop;
        for (const id2 of Object.keys(target.animators)) if (!previous.ids.has(id2)) target.removeAnimator(id2);
      }
    };
  }
  function motion(args) {
    const plan7 = planMotion(args);
    const { creating, tracks, length: length3, gecko } = plan7;
    let { target } = plan7, warnings;
    if (Undo.current_save) throw new Error("\u7F16\u8F91\u5668\u6709\u672A\u5B8C\u6210\u7684\u4FEE\u6539\u3002");
    const animations = creating ? [] : [target];
    const rollbackAnimations = animationRollback(animations);
    Undo.initEdit({ animations });
    try {
      ({ target, warnings } = writeMotion(plan7, animations));
      Undo.finishEdit(`\u52A8\u753B ${target.name}`, { animations });
    } catch (error) {
      try {
        Undo.cancelEdit(true);
        rollbackAnimations();
      } catch (rollback) {
        throw new Error(`${error.message}\uFF0C\u64A4\u9500\u5931\u8D25\uFF1A${rollback.message}`);
      }
      throw error;
    }
    const count = tracks.reduce((sum, track) => sum + track.keys.length, 0);
    const data = { created: creating, name: target.name, animation_id: target.uuid, length: length3, loop: target.loop, tracks: tracks.length, keys: count, warnings };
    const result = { data, text: `\u5DF2${creating ? "\u521B\u5EFA" : "\u66F4\u65B0"}\u52A8\u753B ${cell(target.name)} ${target.uuid} \xB7 ${length3}s ${target.loop} \xB7 ${tracks.length}\u8F68 ${count}\u952E${warnings.length ? "\u3002" + warnings.slice(0, 4).join("\u3002") : ""}` };
    if (warnings.length > 4) result.text += `\u3002\u53E6 ${warnings.length - 4} \u6761\u63D0\u793A\uFF0Cbb_inspect(section="animations") \u6838\u5BF9\u8F68\u9053\u3002`;
    const mapped = gecko && Project[mappingKey];
    const report = Format.bone_rig && rigReport(Project, target);
    if (report?.preview || report?.advisory) result.text += `
${report.text}`;
    if (mapped || report?.preview) {
      const keys = [...new Set(tracks.flatMap((t) => t.keys.map((k) => k.time)))].sort((a, b) => a - b);
      const times = keys.length <= 3 ? keys : [keys[0], keys[Math.floor(keys.length / 2)], keys.at(-1)];
      if (mapped) {
        autoPreview(result, { scanAim: true, animation_id: target.uuid, times, width: 512, height: 288 });
        result.text += `
${result.firstPersonPreview.thirdPerson ? "\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0"}\u4E3B\u526F\u624B\u5BF9\u7167 \xB7 ${times.join("\u3001")} \u79D2\u3002\u526F\u624B\u52A8\u4F5C\u53EF\u7528 bb_render \u52A0 hand:"off" \u52A0\u5BC6\u68C0\u67E5\u51C6\u661F\u548C\u6301\u63E1\u3002`;
      } else {
        if (times.length === 2) times.splice(1, 0, (times[0] + times[1]) / 2);
        result.rigPreview = { rig: true, animation_id: target.uuid, times, columns: times.length, views: { iso: [0.65, 0.35, -1] } };
      }
    }
    return result;
  }

  // desktop/crosshair.js
  function drawCrosshair(ctx, x, y, width, height) {
    const size2 = Math.min(width, height);
    const unit5 = Math.max(1, Math.round(size2 / 330));
    const radius2 = Math.max(7, Math.round(size2 / 40));
    const gap2 = Math.max(2, unit5 * 2);
    const cx = x + width / 2, cy = y + height / 2;
    const weight = Math.max(2, unit5);
    const previous = ctx.fillStyle;
    for (const edge of [1, 0]) {
      ctx.fillStyle = edge ? "#10141ded" : "#ffffff";
      const w = weight + 2 * edge, h = radius2 - gap2 + 2 * edge;
      for (const start of [-radius2, gap2]) {
        ctx.fillRect(cx - w / 2, cy + start - edge, w, h);
        ctx.fillRect(cx + start - edge, cy - w / 2, h, w);
      }
    }
    ctx.fillStyle = previous;
  }
  function aimCoverage(ctx, x, y, width, height) {
    const half = Math.max(2, Math.round(Math.min(width, height) * 0.04));
    const cx = x + width / 2, cy = y + height / 2;
    const w = 2 * half + width % 2, h = 2 * half + height % 2;
    const { data } = ctx.getImageData(Math.floor(cx) - half, Math.floor(cy) - half, w, h);
    let count = 0, center = 0;
    for (let i = 0; i < w * h; i++) {
      if (!(data[4 * i + 3] >= 128)) continue;
      count++;
      if (Math.abs(2 * (i % w) + 1 - w) <= 1 && Math.abs(2 * Math.floor(i / w) + 1 - h) <= 1) center++;
    }
    return { blocked: center > 0, percent: Math.round(100 * count / (w * h)) };
  }
  function scanTimes(times, length3) {
    const start = Math.max(0, times[0] - 0.05);
    const end = Math.min(length3, times.at(-1) + 0.05);
    const steps = Math.max(1, Math.min(16, Math.ceil((end - start) * 20 - 1e-8)));
    const result = [];
    for (let i = 0; i <= steps; i++) {
      const t = start + (end - start) * i / steps;
      if (!times.some((key) => Math.abs(key - t) < 1e-3)) result.push(t);
    }
    return result;
  }

  // desktop/rig-overlay.js
  var ink = "#142434";
  var slack = "#51e5bd";
  var taut = "#ffb644";
  var over = "#ff6972";
  var follow = "#ac9aff";
  function tension(control, points2) {
    const n = control.node;
    if (!n.ik_target) return;
    const chain = n.constructor.animator?.getIKChain?.(n);
    if (!chain || chain.bones.length < 2) return;
    const joints = chain.bones.map((b) => points2.get(b.uuid));
    if (joints.some((p) => !p)) return;
    const root = joints[0], tip = joints.at(-1);
    let length3 = 0;
    for (let i = 1; i < joints.length; i++) length3 += joints[i - 1].model.distanceTo(joints[i].model);
    if (length3 < 1e-4) return;
    const demand = root.model.distanceTo(control.model) / length3;
    const stretch = Math.round(root.model.distanceTo(tip.model) / length3 * 100);
    const gap2 = tip.model.distanceTo(control.model);
    const beyond = demand > 1 + 1e-5;
    return {
      root,
      tip,
      control,
      joints,
      gap: gap2,
      stretch,
      beyond,
      color: beyond ? over : demand >= 0.9 ? taut : slack,
      selected: n.selected || joints.some((p) => p.node.selected) || points2.get(n.ik_pole)?.node.selected
    };
  }
  function limitReached(node, rule) {
    const rotation2 = rule.type === "limit_rotation";
    const key = rotation2 ? "rotation" : "position";
    const rest2 = node.mesh["fix_" + key];
    if (!rest2) return false;
    return [...rule.axes].some((axis2) => {
      const i = "xyz".indexOf(axis2);
      const value = (node.mesh[key][axis2] - rest2[axis2]) * (rotation2 ? 180 / Math.PI : 1);
      return value <= (rule.min?.[i] ?? -Infinity) + 1e-5 || value >= (rule.max?.[i] ?? Infinity) - 1e-5;
    });
  }
  function drawBones(preview, layer2) {
    const { clientWidth: w, clientHeight: h, offsetLeft, offsetTop } = preview.canvas;
    if (!w || !h) return;
    const scale2 = preview.offscreen ? 1 : window.devicePixelRatio || 1;
    if (layer2.width !== Math.round(w * scale2) || layer2.height !== Math.round(h * scale2)) {
      layer2.width = Math.round(w * scale2);
      layer2.height = Math.round(h * scale2);
      layer2.style.width = w + "px";
      layer2.style.height = h + "px";
    }
    layer2.style.left = offsetLeft + "px";
    layer2.style.top = offsetTop + "px";
    const ctx = layer2.getContext("2d");
    ctx.setTransform(scale2, 0, 0, scale2, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = ctx.lineJoin = "round";
    const points2 = /* @__PURE__ */ new Map(), chains = [];
    const inverse2 = Project.model_3d?.matrixWorld.clone().invert();
    const controls2 = new Set(NullObject.all);
    for (const n of Project.elements ?? []) if (n instanceof NullObject) controls2.add(n);
    for (const node of [...Group.all, ...Locator.all, ...globalThis.ArmatureBone?.all ?? [], ...controls2]) {
      if (node.visibility === false || !node.mesh) continue;
      const model = new THREE.Vector3().setFromMatrixPosition(node.mesh.matrixWorld);
      const p = model.clone().project(preview.camera);
      if (!(p.z >= -1 && p.z <= 1) || !Number.isFinite(p.x + p.y)) continue;
      if (inverse2) model.applyMatrix4(inverse2);
      points2.set(node.uuid, { x: (1 + p.x) * w / 2, y: (1 - p.y) * h / 2, node, model });
    }
    function stroke(color2, width = 2) {
      ctx.lineWidth = width + 2;
      ctx.strokeStyle = "#132435ba";
      ctx.stroke();
      ctx.lineWidth = width;
      ctx.strokeStyle = color2;
      ctx.stroke();
    }
    function line(a, b, color2, dash = [], width) {
      if (!a || !b) return;
      ctx.beginPath();
      ctx.setLineDash(dash);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      stroke(color2, width);
      ctx.setLineDash([]);
    }
    function arrow(a, b, color2, width, offset = 0) {
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
      if (len < 18) return;
      const ux = dx / len, uy = dy / len;
      const x = b.x - ux * 10 - uy * offset, y = b.y - uy * 10 + ux * offset;
      line({ x: a.x - uy * offset, y: a.y + ux * offset }, { x, y }, color2, [5, 5], width);
      ctx.beginPath();
      ctx.moveTo(x - 6 * ux + 4 * uy, y - 6 * uy - 4 * ux);
      ctx.lineTo(x, y);
      ctx.lineTo(x - 6 * ux - 4 * uy, y - 6 * uy + 4 * ux);
      stroke(color2, width + 0.5);
    }
    for (const control of controls2) {
      const p = points2.get(control.uuid);
      if (!p) continue;
      if (preview.clip && control.ik_target && !preview.clip.animators[control.uuid]?.position?.length) continue;
      const chain = tension(p, points2);
      if (chain) {
        chains.push(chain);
        for (const joint of chain.joints.slice(1)) joint.color = chain.color;
        p.color = chain.color;
      } else line(p, points2.get(control.ik_target), taut, [5, 4]);
      line(p, points2.get(control.ik_pole), "#e796ff", [5, 4]);
    }
    for (const p of points2.values()) {
      if (!controls2.has(p.node)) line(p, points2.get(p.node.parent?.uuid), p.color ?? (p.node.selected ? "#fff08c" : "#58dcff"));
    }
    let label5;
    for (const { root, tip, control, gap: gap2, stretch, beyond, selected, color: color2 } of chains) {
      if (gap2 >= 5e-3) line(tip, control, beyond ? over : taut, [2, 4], 3);
      arrow(root, control, color2, selected ? 2.5 : 1.5, stretch >= 98 ? 7 : 0);
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 9, 0, Math.PI * 2);
      stroke(color2);
      const priority = control.node.selected ? 4 : selected ? 3 : beyond ? 2 : 1;
      if ((selected || preview.offscreen) && (!label5 || priority > label5.priority)) {
        const miss = gap2 >= 5e-3 ? ` \xB7 ${beyond ? "\u8D85\u8DDD" : "\u5DEE"} ${+gap2.toFixed(2)}` : "";
        label5 = { p: control, color: color2, text: `\u4F38\u5C55 ${stretch}%${miss}`, priority };
      }
    }
    const rules = Project[constraintKey];
    if (Array.isArray(rules)) for (const rule of rules) {
      const p = points2.get(rule?.bone);
      if (!p || typeof rule.axes !== "string" || typeof rule.type !== "string") continue;
      const source = points2.get(rule.source);
      const rotation2 = rule.type.endsWith("rotation");
      if (rule.source) {
        if (!source) continue;
        arrow(source, p, follow, 1.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, -Math.PI * 0.8, Math.PI * 0.8);
        stroke(follow, 1.5);
        if (!label5 && (p.node.selected || source.node.selected)) label5 = { p, color: follow, text: `${rotation2 ? "\u590D\u5236\u65CB\u8F6C" : "\u4F4D\u7F6E\u8DDF\u968F"} ${rule.axes.toUpperCase()}` };
      } else {
        const hit = limitReached(p.node, rule), color2 = hit ? taut : "#a8bfd3";
        ctx.beginPath();
        for (const side of [-1, 1]) {
          ctx.moveTo(p.x + 8 * side, p.y - 6);
          ctx.lineTo(p.x + 12 * side, p.y - 6);
          ctx.lineTo(p.x + 12 * side, p.y + 6);
          ctx.lineTo(p.x + 8 * side, p.y + 6);
        }
        stroke(color2, hit ? 2.5 : 1.5);
        if (!label5 && p.node.selected) label5 = { p, color: color2, text: `${rotation2 ? "\u65CB\u8F6C" : "\u4F4D\u79FB"}\u9650\u4F4D ${rule.axes.toUpperCase()}${hit ? " \xB7 \u5230\u9650" : ""}` };
      }
    }
    ctx.lineWidth = 2;
    for (const { node, x, y, color: color2 } of points2.values()) {
      ctx.beginPath();
      if (controls2.has(node)) ctx.rect(x - 5, y - 5, 10, 10);
      else ctx.arc(x, y, node.selected ? 5 : 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = ink;
      ctx.fillStyle = node.selected ? "#fff08c" : color2 ?? (controls2.has(node) ? "#ffc658" : "#92edff");
      ctx.fill();
      ctx.stroke();
    }
    if (label5 && w > 60 && h > 30) {
      const { p, color: color2, text: text2 } = label5;
      ctx.font = "600 12px sans-serif";
      ctx.textBaseline = "middle";
      const width = Math.min(w - 8, Math.ceil(ctx.measureText(text2).width) + 18);
      const x = Math.max(4, Math.min(w - width - 4, p.x + 12));
      const y = Math.max(4, Math.min(h - 26, p.y < 36 ? p.y + 12 : p.y - 34));
      ctx.fillStyle = "#101d2bf0";
      ctx.fillRect(x, y, width, 22);
      ctx.fillStyle = color2;
      ctx.fillRect(x, y, 3, 22);
      ctx.fillText(text2, x + 10, y + 11, width - 16);
    }
  }

  // desktop/visual.js
  var ids = (maxItems) => ({ type: "array", minItems: 1, maxItems, items: { type: "string", minLength: 1 } });
  var vector6 = (n) => ({ type: "array", minItems: n, maxItems: n, items: { type: "number" } });
  var modes2 = ["textured", "silhouette", "clay", "wireframe"];
  var visualSchema = {
    type: "object",
    additionalProperties: false,
    description: '\u666E\u901A PNG \u5C40\u90E8\u5BA1\u67E5\uFF1Afocus \u7EC4\u6216\u5143\u7D20\u540D/UUID \u6570\u7EC4\uFF0Cisolate \u9694\u79BB\uFF0Clabels \u6807\u65B9\u76D2\u7F16\u53F7\uFF0Cmode \u6750\u8D28\uFF0Ctrail \u8F68\u8FF9\uFF0Conion \u6D0B\u8471\u76AE\uFF0Ccompare \u5BF9\u7167\u7247\u6BB5\uFF0Cframe \u9501\u5B9A\u53D6\u666F\u3002\u793A\u4F8B\u89C1 bb_help(topic="render")\u3002',
    properties: {
      focus: ids(64),
      isolate: { type: "boolean" },
      labels: { type: "boolean" },
      mode: { type: "string", enum: modes2 },
      compare: { type: "string", minLength: 1 },
      frame: vector6(3),
      trail: { type: "object", additionalProperties: false, required: ["nodes"], properties: {
        nodes: ids(8),
        range: vector6(2),
        samples: { type: "integer", minimum: 2, maximum: 128 }
      } },
      onion: { type: "object", additionalProperties: false, properties: {
        step: { type: "number", exclusiveMinimum: 0 },
        count: { type: "integer", minimum: 1, maximum: 4 }
      } }
    }
  };
  var visualHelp = `\u666E\u901A PNG \u7684 visual\uFF08\u4E0D\u53EF\u7528\u4E8E GIF \u6216\u6620\u5C04\u89C6\u89D2\uFF09\uFF1A
\u5C40\u90E8\uFF1A{"visual":{"focus":["wing"],"isolate":true,"labels":true,"mode":"silhouette"}}\u3002focus \u6309\u552F\u4E00\u540D\u79F0\u6216 UUID \u9009\u5143\u7D20\u6216\u6574\u7EC4\uFF0C\u9ED8\u8BA4\u4FDD\u7559\u5468\u56F4\u7ED3\u6784\uFF1Bisolate \u8981\u6C42 focus \u4E14\u4E0D\u80FD\u4E0E rig \u540C\u7528\u3002labels \u6700\u591A\u6807 32 \u4E2A\u65B9\u76D2\uFF0C\u56DE\u6267\u5217\u7F16\u53F7\u3001\u540D\u79F0\u548C UUID\u3002mode \u53EF\u9009 textured\uFF08\u9ED8\u8BA4\uFF09\u3001silhouette\u3001clay\u3001wireframe\u3002\u590D\u7528\u56DE\u6267\u7684 visual.frame:[\u6A2A\u4E2D\u5FC3,\u7EB5\u4E2D\u5FC3,\u89C6\u5BBD]\uFF0C\u4FDD\u6301\u540C\u4E00\u5355\u89C6\u89D2\u548C\u5BBD\u9AD8\u6BD4\uFF0C\u8DE8\u4FEE\u6539\u9501\u5B9A\u6784\u56FE\u3002
\u52A8\u4F5C\uFF1A{"animation_id":"animation.swing","times":[0.3],"visual":{"trail":{"nodes":["tip"],"range":[0,0.6],"samples":25},"onion":{"step":0.05,"count":2},"compare":"@rest"}}\u3002trail \u8DDF\u8E2A\u65B9\u76D2\u4E2D\u5FC3\u6216\u9AA8\u9ABC\u3001\u5B9A\u4F4D\u5668\u7B49\u539F\u70B9\uFF0C\u9ED8\u8BA4\u5168\u7247 25 \u70B9\uFF082\u2013128\uFF09\uFF1Bonion \u6BCF\u4FA7\u9ED8\u8BA4 2 \u5E27\uFF081\u20134\uFF09\uFF0C\u6B65\u957F\u9ED8\u8BA4 0.05 \u79D2\uFF0C\u524D\u84DD\u540E\u6A59\u3002compare \u7528\u53E6\u4E00\u52A8\u753B\u540D\u3001UUID \u6216 @rest \u7ED1\u5B9A\u59FF\u6001\uFF0C\u540C\u89C6\u89D2\u540C\u523B\u5BF9\u7167\u3002\u4EE5\u4E0A\u4E09\u9879\u9700\u52A8\u753B\uFF1B\u5BF9\u7167\u7247\u6BB5\u987B\u8986\u76D6\u8BF7\u6C42\u65F6\u95F4\u3002`;
  function fields4(value, schema, name) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw Error(`${name} \u9700\u8981\u5BF9\u8C61`);
    for (const key of Object.keys(value)) if (!Object.hasOwn(schema.properties, key)) throw Error(`\u672A\u77E5\u53C2\u6570 ${name}.${key}`);
  }
  function lookup(nodes2, id2, label5) {
    if (typeof id2 !== "string" || !id2.trim()) throw Error(`${label5} \u9700\u975E\u7A7A\u540D\u79F0\u6216 UUID`);
    const exact = nodes2.find((n) => n.uuid === id2);
    if (exact) return exact;
    const matches = nodes2.filter((n) => n.name === id2);
    if (matches.length !== 1) throw Error(`${label5}\u201C${id2}\u201D${matches.length ? "\u91CD\u540D\uFF0C\u8BF7\u7528 UUID" : "\u4E0D\u5B58\u5728"}`);
    return matches[0];
  }
  function visible2(node) {
    for (let mesh = node.mesh; mesh; mesh = mesh.parent) if (mesh.visible === false) return false;
    return !!node.mesh?.geometry && !node.constructor.behavior?.hide_in_screenshot && node.type !== "null_object";
  }
  function resolveNodes(list4, max, label5) {
    if (!Array.isArray(list4) || !list4.length || list4.length > max) throw Error(`${label5} \u9700\u542B 1\u2013${max} \u4E2A\u540D\u79F0\u6216 UUID`);
    const nodes2 = [...Project.groups ?? globalThis.Group?.all ?? [], ...Project.elements];
    return new Set(list4.map((id2) => lookup(nodes2, id2, label5)));
  }
  function inFocus(node, focus) {
    for (let n = node; n && n !== "root"; n = n.parent) if (focus.has(n)) return true;
    return false;
  }
  function onionTimes(time, duration, step, count) {
    const ghosts = [];
    for (let i = count; i > 0; i--) for (const sign of [-1, 1]) {
      const at2 = time + step * i * sign;
      if (at2 >= -1e-9 && at2 <= duration + 1e-9) ghosts.push({ time: Math.max(0, Math.min(duration, at2)), color: sign < 0 ? "#2898ff" : "#ff812b", alpha: 0.46 / i });
    }
    return ghosts;
  }
  function planVisual(args, options5, clip) {
    const v = args.visual;
    if (v === void 0) return;
    fields4(v, visualSchema, "visual");
    for (const key of ["labels", "isolate"]) if (v[key] !== void 0 && typeof v[key] !== "boolean") throw Error(`visual.${key} \u9700\u4E3A\u5E03\u5C14\u503C`);
    if (v.isolate && (!v.focus || args.rig)) throw Error("visual.isolate \u9700\u8981 focus\uFF0C\u4E14\u4E0D\u80FD\u540C\u65F6\u5F00\u542F rig");
    if (v.mode !== void 0 && !modes2.includes(v.mode)) throw Error(`visual.mode \u53EF\u9009 ${modes2.join("\u3001")}`);
    if (v.frame !== void 0 && (options5.views.length !== 1 || !Array.isArray(v.frame) || v.frame.length !== 3 || !v.frame.every(Number.isFinite) || v.frame[2] <= 0)) throw Error("visual.frame \u4EC5\u9650\u5355\u89C6\u89D2\uFF0C\u9700 [\u6A2A\u4E2D\u5FC3,\u7EB5\u4E2D\u5FC3,\u6B63\u89C6\u5BBD]");
    if ([v.compare, v.trail, v.onion].some((x) => x !== void 0) && !clip) throw Error("visual.compare\u3001trail\u3001onion \u9700\u6307\u5B9A animation_id \u6216\u7528 times \u91C7\u6837\u5F53\u524D\u52A8\u753B");
    const clips = [clip];
    if (v.compare !== void 0) clips.push(v.compare === "@rest" ? null : lookup(Animation.all, v.compare, "visual.compare"));
    if (v.onion !== void 0) fields4(v.onion, visualSchema.properties.onion, "visual.onion");
    const { step = 0.05, count = 2 } = v.onion ?? {};
    if (!Number.isFinite(step) || step <= 0 || !Number.isInteger(count) || count < 1 || count > 4) throw Error("onion.step \u9700\u4E3A\u6B63\u79D2\u6570\uFF0Ccount \u9700 1\u20134 \u7684\u6574\u6570");
    const focus = v.focus === void 0 ? null : resolveNodes(v.focus, 64, "visual.focus");
    const targets = Project.elements.filter((n) => visible2(n) && (!focus || inFocus(n, focus)));
    if (!targets.length) throw Error("visual \u8303\u56F4\u5185\u6CA1\u6709\u53EF\u89C1\u7684\u51E0\u4F55\u4F53\uFF0C\u8BF7\u68C0\u67E5 focus \u548C\u53EF\u89C1\u6027");
    const selected = new Set(targets);
    const hidden = v.isolate ? Project.elements.filter((n) => n.mesh && !selected.has(n)) : [];
    const cubes = v.labels ? Project.elements.filter((n) => n.type === "cube") : [];
    const tags = cubes.map((node, i) => ({ node, id: `C${i + 1}` })).filter((t) => selected.has(t.node));
    const notes = [];
    if (v.labels && !tags.length) notes.push("\u9009\u62E9\u8303\u56F4\u5185\u6CA1\u6709\u53EF\u7F16\u53F7\u7684\u65B9\u76D2\u3002");
    if (tags.length > 32) notes.push(`\u65B9\u76D2 ${tags.length} \u4E2A\uFF0C\u4EC5\u6807\u524D 32 \u4E2A\u3002\u8BF7\u7528 focus \u7F29\u5C0F\u8303\u56F4\u3002`);
    const labels = tags.slice(0, 32);
    const tracks = [];
    if (v.trail !== void 0) {
      fields4(v.trail, visualSchema.properties.trail, "visual.trail");
      for (const node of resolveNodes(v.trail.nodes, 8, "trail.nodes")) {
        if (!node.mesh) throw Error(`\u8F68\u8FF9\u76EE\u6807\u201C${node.name}\u201D\u6CA1\u6709\u53EF\u6C42\u503C\u7684\u7A7A\u95F4\u8282\u70B9`);
        tracks.push(node);
      }
    }
    const passes = clips.map((sample2, index2) => {
      const rest2 = index2 === 1 && !sample2;
      const duration = sample2?.length;
      if (sample2 && (v.compare || v.trail || v.onion) && (!Number.isFinite(duration) || duration <= 0 || options5.times.some((t) => t > duration))) throw Error(`\u52A8\u753B\u201C${sample2.name}\u201D\u9700\u6B63\u65F6\u957F\u4E14\u8986\u76D6 times\uFF08\u5F53\u524D ${duration}s\uFF09`);
      const ghosts = /* @__PURE__ */ new Map(), times = new Set(options5.times);
      if (!rest2 && v.onion) for (const time of options5.times) {
        const layers = onionTimes(time, duration, step, count);
        ghosts.set(time, layers);
        for (const layer2 of layers) times.add(layer2.time);
      }
      const trailTimes = [], paths = [];
      if (!rest2 && v.trail) {
        const { samples = 25, range = [0, duration] } = v.trail;
        if (!Array.isArray(range) || range.length !== 2 || !range.every(Number.isFinite) || range[0] < 0 || range[0] >= range[1] || range[1] > duration) throw Error(`trail.range \u9700\u5728\u52A8\u753B\u201C${sample2.name}\u201D0\u2013${duration}s \u5185\u9012\u589E`);
        if (!Number.isInteger(samples) || samples < 2 || samples > 128) throw Error("trail.samples \u9700\u4E3A 2\u2013128 \u7684\u6574\u6570");
        for (let i = 0; i < samples; i++) trailTimes.push(i === samples - 1 ? range[1] : range[0] + (range[1] - range[0]) * i / (samples - 1));
        for (const node of tracks) paths.push({ node, points: [] });
      }
      return { clip: sample2, rest: rest2, times, ghosts, trailTimes, paths };
    });
    const draws = options5.views.length * passes.reduce((sum, p) => sum + options5.times.reduce((s, t) => s + 1 + (p.ghosts.get(t)?.length ?? 0), 0), 0);
    if (v.onion && (draws > 256 || draws * options5.width * options5.height > 64e6)) throw Error("\u6D0B\u8471\u76AE\u8D85\u8FC7 256 \u6B21\u7ED8\u5236\u6216 6400 \u4E07\u50CF\u7D20\uFF0C\u8BF7\u51CF\u5C11 count\u3001times\u3001views \u6216\u964D\u4F4E\u5C3A\u5BF8");
    if (tracks.length) notes.push(`\u7B49\u65F6\u8F68\u8FF9\uFF08\u6162\u84DD\u5FEB\u7EA2\uFF0C\u767D\u70B9\u4E3A\u5F53\u524D\u65F6\u523B\uFF09\uFF1A${tracks.map((n, i) => `T${i + 1}=${n.name}`).join("\uFF1B")}`);
    if (v.onion) notes.push(`\u6D0B\u8471\u76AE\uFF1A\u524D\u84DD\u540E\u6A59\uFF0C\u6BCF\u4FA7\u6700\u591A ${count} \u5E27\uFF0C\u95F4\u9694 ${step}s\uFF0C\u8D85\u51FA\u7247\u6BB5\u8DF3\u8FC7\u3002`);
    if (v.compare) notes.push(`\u540C\u673A\u4F4D\uFF1AA=${clip.name}\uFF1BB=${clips[1]?.name ?? "\u7ED1\u5B9A\u59FF\u6001"}`);
    return { clips, passes, selected, hidden, labels, notes, mode: v.mode, frame: v.frame, focus, frames: {} };
  }
  function point3(node) {
    const p = new THREE.Vector3();
    if (node.type === "cube" && node.mesh.geometry) {
      node.mesh.geometry.computeBoundingBox();
      node.mesh.geometry.boundingBox.getCenter(p);
    }
    return p.applyMatrix4(node.mesh.matrixWorld);
  }
  function sampleTrails(pass, views, seek) {
    for (const time of pass.trailTimes) {
      seek(time, pass.clip);
      for (const path2 of pass.paths) {
        const p = point3(path2.node);
        if (!p.toArray().every(Number.isFinite)) throw Error(`\u8F68\u8FF9\u76EE\u6807\u201C${path2.node.name}\u201D\u5728 ${time}s \u7684\u5750\u6807\u65E0\u6548`);
        path2.points.push(p);
        for (const { camera: camera2, bounds: bounds5 } of views) bounds5.expandByPoint(p.clone().applyMatrix4(camera2.matrixWorldInverse));
      }
    }
    for (const path2 of pass.paths) {
      path2.distances = path2.points.slice(1).map((p, i) => p.distanceTo(path2.points[i]));
      path2.max = Math.max(...path2.distances, 1e-9);
    }
  }
  function drawScene(visual, renderer, camera2) {
    const scene2 = Canvas.scene;
    if (!visual) return renderer.render(scene2, camera2);
    const { mode, hidden } = visual;
    const previous = scene2.overrideMaterial;
    const visibility = hidden.map((n) => [n.mesh, n.mesh.visible]);
    try {
      for (const [mesh] of visibility) mesh.visible = false;
      if (mode === "clay" || mode === "wireframe") {
        visual.material ??= mode === "clay" ? new THREE.MeshMatcapMaterial({ color: 13225427, side: THREE.DoubleSide }) : new THREE.MeshBasicMaterial({ color: 2241613, wireframe: true });
        scene2.overrideMaterial = visual.material;
      }
      renderer.render(scene2, camera2);
    } finally {
      scene2.overrideMaterial = previous;
      for (const [mesh, value] of visibility) mesh.visible = value;
    }
  }
  function composeVisual(visual, pass, ctx, camera2, time, left, top, w, h, capture3) {
    function tint(image, color2, alpha) {
      const mask = visual.mask ??= document.createElement("canvas");
      if (mask.width !== w || mask.height !== h) {
        mask.width = w;
        mask.height = h;
      }
      const c = mask.getContext("2d");
      c.globalCompositeOperation = "copy";
      c.drawImage(image, 0, 0, w, h);
      c.globalCompositeOperation = "source-in";
      c.fillStyle = color2;
      c.fillRect(0, 0, w, h);
      ctx.globalAlpha = alpha;
      ctx.drawImage(mask, 0, 0);
      ctx.globalAlpha = 1;
    }
    ctx.save();
    try {
      ctx.translate(left, top);
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.clip();
      for (const layer2 of pass.ghosts.get(time) ?? []) tint(capture3(layer2.time), layer2.color, layer2.alpha);
      const current = capture3(time);
      if (visual.mode === "silhouette") tint(current, "#000", 1);
      else ctx.drawImage(current, 0, 0, w, h);
      annotate(ctx, pass, visual.labels, camera2, w, h);
    } finally {
      ctx.restore();
    }
  }
  function annotate(ctx, pass, labels, camera2, w, h) {
    const project3 = (p) => {
      const q = p.clone().project(camera2);
      return [(1 + q.x) * w / 2, (1 - q.y) * h / 2];
    };
    const occupied = [];
    ctx.font = "bold 11px sans-serif";
    ctx.lineCap = "round";
    function line([a, b], [x, y], color2, width) {
      ctx.strokeStyle = color2;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    function dot4([x, y], radius2, color2) {
      ctx.fillStyle = color2;
      ctx.beginPath();
      ctx.arc(x, y, radius2, 0, Math.PI * 2);
      ctx.fill();
    }
    function badge(id2, [x, y], background) {
      if (!(x >= 0 && x <= w && y >= 0 && y <= h)) return;
      const size2 = ctx.measureText(id2).width + 8;
      for (let i = 0; i <= Math.ceil(h / 16); i++) for (const sign of [1, -1]) {
        const top = Math.round(y - 7 + i * 16 * sign), left = Math.round(Math.max(1, Math.min(w - size2 - 1, x - size2 / 2)));
        if (top < 0 || top + 15 > h || occupied.some((b) => left < b.right && left + size2 > b.left && Math.abs(top - b.top) < 16)) continue;
        occupied.push({ left, top, right: left + size2 });
        if (i) line([x, y], [left + size2 / 2, top + 7], background, 1.5);
        ctx.fillStyle = background;
        ctx.fillRect(left, top, size2, 15);
        ctx.fillStyle = "#fff";
        ctx.fillText(id2, left + 4, top + 11);
        return true;
      }
    }
    for (const [i, path2] of pass.paths.entries()) {
      const points2 = path2.points.map(project3);
      for (let j = 1; j < points2.length; j++) {
        const speed = path2.distances[j - 1] / path2.max;
        line(points2[j - 1], points2[j], "#122035", 4);
        line(points2[j - 1], points2[j], `hsl(${215 * (1 - speed)},95%,62%)`, 2);
      }
      for (const p2 of points2) dot4(p2, 1.6, "#113248");
      const p = project3(point3(path2.node));
      dot4(p, 4, "#113248");
      dot4(p, 2.5, "#fff");
      badge(`T${i + 1}`, [p[0], p[1] > 19 ? p[1] - 14 : p[1] + 14], "#086069");
    }
    for (const tag of labels) {
      if (badge(tag.id, project3(point3(tag.node)), "#182941")) tag.shown = true;
    }
  }
  function visualReport(visual) {
    const labels = visual.labels.filter((t) => t.shown).map(({ node, id: id2 }) => ({ id: id2, name: node.name, uuid: node.uuid }));
    const notes = [...visual.notes];
    for (const [name, frame3] of Object.entries(visual.frames)) notes.push(`${name} \u53D6\u666F visual.frame=${JSON.stringify(frame3)}`);
    if (visual.labels.length > labels.length) notes.push(`\u753B\u5916\u6216\u8FC7\u5BC6\u672A\u6807 ${visual.labels.length - labels.length} \u4E2A\u65B9\u76D2\uFF0C\u53EF\u7F29\u5C0F focus \u6216\u589E\u5927\u753B\u5E45\u3002`);
    if (labels.length) notes.push("\u7F16\u53F7\u6309\u65B9\u76D2\u4E2D\u5FC3\u6295\u5F71\uFF08\u4E0D\u5224\u65AD\u906E\u6321\uFF09\uFF1A", ...labels.map((l) => `${l.id} ${l.name} ${l.uuid}`));
    return { text: notes.join("\n"), data: { frames: visual.frames, labels } };
  }

  // desktop/render.js
  var renderSchema = {
    type: "object",
    properties: {
      fps: { type: "integer", minimum: 3, maximum: 24, description: "\u9ED8\u8BA4 20\u3002GIF \u4F20 .gif \u8DEF\u5F84\u548C animation_id\uFF0C\u5355\u89C6\u89D2\uFF0C\u53EF\u8BBE times:[\u8D77\u79D2,\u6B62\u79D2]\u3002" },
      animation_id: { type: "string", minLength: 1, description: "\u52A8\u753B\u540D\u79F0\u6216 UUID\u3002" },
      times: { type: "array", items: { type: "number", minimum: 0 }, minItems: 1, maxItems: 64, description: "\u91C7\u6837\u79D2\u6570\uFF0C\u9ED8\u8BA4\u5F53\u524D\u5E27\u6216\u6307\u5B9A\u52A8\u753B\u7684 0 \u79D2\u3002" },
      width: { type: "integer", minimum: 128, maximum: 2560, description: "\u5355\u5E27\u50CF\u7D20\u5BBD\u9AD8\uFF1APNG \u5404 128\u20131024\uFF0C\u9ED8\u8BA4 384\xD7384\uFF0C\u7B2C\u4E00\u4EBA\u79F0 640\xD7360\u3002GIF \u9ED8\u8BA4\u4E0A\u9650 1280\xD7720\uFF08\u53EF\u8F6C\u7F6E\uFF09\u3002" },
      height: { type: "integer", minimum: 128, maximum: 2560, description: "\u50CF\u7D20\u9AD8\uFF0C\u8303\u56F4\u548C\u9ED8\u8BA4\u503C\u89C1 width\u3002" },
      columns: { type: "integer", minimum: 1, maximum: 8, default: 3, description: "\u62FC\u56FE\u5217\u6570\u3002" },
      firstPerson: { type: "boolean", description: "\u6620\u5C04\u81C2\u7684\u56FA\u5B9A\u900F\u89C6\u4E0E\u51C6\u661F\u906E\u6321\u91C7\u6837\uFF0C\u4E0E views \u4E92\u65A5\u3002" },
      thirdPerson: { type: "boolean", description: "\u7AD9\u59FF\u6839\u8F68\u6DF7\u5408\uFF0C\u652F\u6301 views\uFF1B\u4E0E firstPerson \u540C\u5F00\u65F6\u540C\u79D2\u5BF9\u7167\u3002\u5148\u67E5 third_person \u7684 show\u3002" },
      hand: { type: "string", enum: ["main", "off", "both"], description: "\u6620\u5C04\u9884\u89C8\uFF1A\u4E3B\u624B\u3001\u526F\u624B\u6216\u540C\u523B\u5BF9\u7167\uFF08\u4EC5 PNG\uFF09\u3002\u7701\u7565\u6CBF\u7528\u7ED1\u5B9A\u4FA7\u3002" },
      mainArm: { type: "string", enum: ["right", "left"], description: "\u73A9\u5BB6\u60EF\u7528\u624B\uFF0C\u9ED8\u8BA4\u53F3\u3002\u526F\u624B\u53D6\u53E6\u4E00\u4FA7\u3002" },
      views: { type: "object", minProperties: 1, maxProperties: 4, description: "\u952E\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED [A-Za-z0-9_-]\uFF1B\u503C\u4E3A\u4ECE\u6A21\u578B\u4E2D\u5FC3\u6307\u5411\u76F8\u673A\u7684\u975E\u96F6 [x,y,z]\u3002", additionalProperties: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 } },
      background: { type: "string", description: "\u62FC\u56FE\u80CC\u666F\u989C\u8272\uFF0C\u5982 #20242a\u3002\u7701\u7565\u65F6\u81EA\u52A8\u9009\u62E9\u3002" },
      visual: visualSchema,
      rig: { type: "boolean", description: "\u9AA8\u67B6\u3001IK \u65B9\u5411\u4E0E\u4F38\u5C55\u53E0\u5C42\u3002\u4E0E firstPerson:true\u3001thirdPerson:true \u4E92\u65A5\u3002" }
    },
    required: []
  };
  var renderHelp = `\u8FD4\u56DE\u5F53\u524D\u5DE5\u7A0B\u7684 PNG \u62FC\u56FE\u3002\u6BCF\u5E27\u5BBD\u9AD8 128\u20131024 \u50CF\u7D20\uFF0Ctimes \u4E3A 1\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF0Cviews \u4E3A 1\u20134 \u4E2A\u975E\u96F6\u65B9\u5411 [x,y,z]\u3002\u6BCF\u4E2A\u89C6\u89D2\u72EC\u7ACB\u53D6\u666F\uFF0C\u540C\u4E00\u89C6\u89D2\u5171\u7528\u5404\u5E27\u8303\u56F4\u3002\u8BBE\u7F6E rig:true \u53EF\u67E5\u770B\u9AA8\u9ABC\u548C IK \u4F38\u5C55\u53E0\u5C42\u3002
\u793A\u4F8B\uFF1A{"animation_id":"animation.idle","times":[0,0.4,0.8],"columns":3,"views":{"front":[0,0,-1],"side":[1,0,0]}}
\u4EC5\u4F20 animation_id \u4ECE 0 \u79D2\u91C7\u6837\u3002\u7701\u7565 animation_id \u548C times \u65F6\u622A\u5F53\u524D\u753B\u9762\u3002
${visualHelp}
\u6620\u5C04\u89C6\u89D2\u4F18\u5148\u53D6\u540C\u540D .fp\uFF08\u7B2C\u4E00\u4EBA\u79F0\uFF09\u6216 .tp\uFF08\u7B2C\u4E09\u4EBA\u79F0\uFF09\uFF0C\u5176\u6B21\u53D6\u65E0\u540E\u7F00\u5171\u4EAB\u52A8\u753B\u3002\u7F3A\u4FA7\u65F6 PNG \u663E\u793A\u7ED1\u5B9A\u9759\u6001\u59FF\u6001\uFF1B\u8BE5\u4FA7\u65E0\u6CD5\u5F55\u5236 GIF\u3002
\u7B2C\u4E09\u4EBA\u79F0\u53EA\u7528\u6839\u8F68\u6DF7\u5408\u3002\u5148\u67E5 third_person \u7684 show\uFF1B\u672A\u914D\u7F6E\u65F6\u6309\u5B9E\u9645\u73A9\u5BB6\u5C42\u8BBE\u7F6E driver\uFF0C\u7F3A\u5C11\u4F9D\u636E\u65F6\u4E0D\u8981\u731C\u53C2\u6570\u3002
\u5F55\u5236\uFF1A{"animation_id":"animation.idle","path":"idle.gif","fps":20}\u30023\u201324 fps\uFF0C\u9ED8\u8BA4 20\uFF1B\u5355\u89C6\u89D2\uFF0C\u4E0D\u4F20 columns\u3002\u9ED8\u8BA4\u6574\u6BB5\uFF0Ctimes:[\u8D77\u79D2,\u6B62\u79D2] \u5DE6\u95ED\u53F3\u5F00\u3002\u8D85\u8FC7 240 \u5E27\u6216 6400 \u4E07\u603B\u50CF\u7D20\u5206\u6BB5\u5F55\u5236\u3002
GIF \u81EA\u9009 360p\u2013480p\uFF0C\u9ED8\u8BA4\u4E0A\u9650 1280\xD7720\uFF08\u53EF\u8F6C\u7F6E\uFF09\u3002\u7528\u6237\u53EF\u5728 Blockbench MCP \u9875\u9762\u9009\u62E9 360p\u3001480p\u3001720p\u30011080p \u6216 2K\uFF1B\u63D0\u9AD8\u4E0A\u9650\u4E0D\u4F1A\u63D0\u9AD8\u9ED8\u8BA4\u5C3A\u5BF8\u3002
rig:true \u4E0E firstPerson:true\u3001thirdPerson:true \u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u4FDD\u7559\u76F8\u540C animation_id\u3001times\uFF0C\u53BB\u6389\u4E24\u4E2A\u6620\u5C04\u6807\u8BB0\u540E\u5355\u72EC\u8C03\u7528 bb_render(rig:true)\u3002
\u6362\u624B\u5BF9\u7167\uFF1A{"firstPerson":true,"thirdPerson":true,"hand":"both","mainArm":"right"}\u3002hand:"off" \u5355\u770B\u526F\u624B\uFF0C"main" \u5355\u770B\u4E3B\u624B\uFF1BGIF \u53EA\u9009\u4E00\u624B\u3002mainArm:"left" \u65F6\u526F\u624B\u5728\u53F3\u3002\u7701\u7565 hand \u6CBF\u7528\u7ED1\u5B9A\u7269\u7406\u4FA7\u3002\u955C\u50CF\u4EC5\u4F9B\u9884\u89C8\uFF0C\u4E0D\u6539\u53D8\u5BFC\u51FA\u3002
GeckoLib \u6620\u5C04\u81C2\u5148\u67E5 bb_catalog(name="first_person") \u6216 bb_catalog(name="third_person")\u3002firstPerson:true \u56FA\u5B9A\u955C\u5934\u5E76\u68C0\u67E5\u51C6\u661F\uFF1BthirdPerson:true \u7528\u7AD9\u59FF\u73A9\u5BB6\u5E76\u652F\u6301 views\uFF1B\u540C\u65F6\u4F20\u4E24\u4E2A true \u53EF\u540C\u523B\u5BF9\u7167\u4E24\u89C6\u89D2\uFF0C\u4E0D\u80FD\u4F20 views\u3002\u7528 third_person \u7684 show \u5BF9\u7167\u5F53\u524D\u7AD9\u59FF\u77E9\u9635\uFF0Ccode \u53D6\u73A9\u5BB6\u5C42\u63A5\u5165\u4EE3\u7801\u3002`;
  var DEFAULT_VIEWS = { front: [0, 0, -1] };
  var DEFAULT_SIZE = 384;
  var MAX_PIXELS = 16777216;
  function checkRenderSize(options5) {
    const width = options5.width ?? (options5.firstPerson ? 640 : DEFAULT_SIZE);
    const height = options5.height ?? (options5.firstPerson ? 360 : DEFAULT_SIZE);
    const gif = /\.gif$/i.test(options5.path);
    const short = [360, 480, 1080, 1440].includes(options5.gifMaxP) ? options5.gifMaxP : 720;
    const long = Math.ceil(short * 16 / 9);
    const limit = gif ? `GIF \u4E0A\u9650 ${long}\xD7${short}\uFF08\u53EF\u8F6C\u7F6E\uFF09\uFF0C\u5EFA\u8BAE 360p\u2013480p\uFF0C\u6700\u5C0F\u8FB9\u957F 128` : "PNG \u5E27\u5BBD\u9AD8\u9700\u4E3A 128\u20131024";
    if (![width, height].every((n) => Number.isInteger(n) && n >= 128) || Math.max(width, height) > (gif ? long : 1024) || gif && Math.min(width, height) > short) {
      throw Error(`bb_render.width=${width}\u3001height=${height}\uFF0C${limit} \u50CF\u7D20\u6574\u6570\u3002`);
    }
    return { width, height };
  }
  function validate2(args) {
    const options5 = args ?? {};
    if (options5.visual !== void 0 && (options5.firstPerson || options5.thirdPerson || /\.gif$/i.test(options5.path))) throw Error("visual \u4EC5\u7528\u4E8E\u666E\u901A PNG\uFF0C\u4E0D\u652F\u6301 GIF \u6216\u6620\u5C04\u89C6\u89D2");
    if (options5.firstPerson !== void 0 && typeof options5.firstPerson !== "boolean") throw Error("firstPerson \u9700\u4E3A\u5E03\u5C14\u503C");
    if (options5.thirdPerson !== void 0 && typeof options5.thirdPerson !== "boolean") throw Error("thirdPerson \u9700\u4E3A\u5E03\u5C14\u503C");
    if ((options5.hand !== void 0 || options5.mainArm !== void 0) && !options5.firstPerson && !options5.thirdPerson) throw Error("hand\u3001mainArm \u4EC5\u7528\u4E8E firstPerson:true \u6216 thirdPerson:true");
    if (options5.armPose !== void 0) throw Error("\u5DF2\u79FB\u9664 armPose\uFF0C\u7B2C\u4E09\u4EBA\u79F0\u53EA\u7528\u5DE5\u7A0B\u7684\u6839\u8F68\u6DF7\u5408");
    for (const key of ["hand", "mainArm"]) {
      const values = renderSchema.properties[key].enum;
      if (options5[key] !== void 0 && !values.includes(options5[key])) throw Error(`${key} \u53EF\u9009 ${values.join("\u3001")}`);
    }
    if (options5.rig !== void 0 && typeof options5.rig !== "boolean") throw Error("rig \u9700\u4E3A\u5E03\u5C14\u503C");
    if (options5.rig && (options5.firstPerson || options5.thirdPerson)) throw Error("rig:true \u4E0E\u6620\u5C04\u89C6\u89D2\u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u4FDD\u7559\u76F8\u540C animation_id\u3001times\uFF0C\u4E0D\u4F20 firstPerson\u3001thirdPerson\uFF0C\u5355\u72EC\u8C03\u7528 bb_render(rig:true)\u3002");
    if (options5.firstPerson && (options5.views !== void 0 || options5.fitHeight)) throw Error("firstPerson \u4E0E views\u3001fitHeight \u4E92\u65A5");
    const { width, height } = checkRenderSize(options5);
    const views = options5.views ?? (options5.thirdPerson ? { player: thirdView } : DEFAULT_VIEWS);
    const times = options5.times ?? [options5.animation_id !== void 0 ? 0 : Timeline.time];
    const paired = options5.firstPerson && options5.thirdPerson;
    const compare3 = options5.hand === "both" || options5.visual?.compare !== void 0;
    const requestedColumns = options5.columns ?? 3;
    if (!Number.isInteger(requestedColumns) || requestedColumns < 1 || requestedColumns > 8) throw new Error(`columns=${requestedColumns}\uFF0C\u62FC\u56FE\u5217\u6570\u9700\u4E3A 1\u20138\u3002`);
    if (!Array.isArray(times) || times.length < 1 || times.length > 64 || times.some((time) => !Number.isFinite(time) || time < 0)) {
      throw new Error(`times \u9700\u542B 1\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF0C\u6536\u5230 ${Array.isArray(times) ? times.length : typeof times} \u9879\u3002`);
    }
    const entries = Object.entries(views);
    const { minProperties, maxProperties } = renderSchema.properties.views;
    if (entries.length < minProperties || entries.length > maxProperties) throw new Error(`views \u6709 ${entries.length} \u9879\uFF0C\u9700\u4E3A 1\u20134 \u4E2A\u76F8\u673A\u65B9\u5411\u3002`);
    for (const [name, direction2] of entries) {
      if (!/^[a-z][a-z0-9_-]*$/i.test(name)) throw new Error(`views \u952E\u201C${name}\u201D\u9700\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001_ \u6216 -\u3002`);
      if (!Array.isArray(direction2) || direction2.length !== 3 || !direction2.every(Number.isFinite)) throw new Error(`views.${name} \u9700\u4E3A 3 \u4E2A\u6709\u9650\u6570 [x,y,z]\u3002`);
      if (Math.hypot(...direction2) === 0) throw new Error(`views.${name} \u65B9\u5411\u4E0D\u80FD\u4E3A [0,0,0]\u3002`);
    }
    if (/\.gif$/i.test(options5.path)) {
      if (compare3) throw Error('GIF \u6BCF\u6B21\u53EA\u80FD\u5F55\u4E00\u624B\uFF0C\u8BF7\u6307\u5B9A hand:"main" \u6216 hand:"off"');
      if (!options5.animation_id || paired || entries.length !== 1 || options5.columns !== void 0) throw Error("GIF \u9700 animation_id \u548C\u5355\u4E00\u89C6\u89D2\uFF0C\u4E0D\u4F20 columns\u3002");
      const fps = options5.fps ?? 20;
      if (!Number.isInteger(fps) || fps < 3 || fps > 24) throw Error("GIF fps \u9700\u4E3A 3\u201324 \u7684\u6574\u6570");
      return { width, height, columns: 1, rows: 1, views: entries, times, background: options5.background, rig: options5.rig, fps };
    }
    if (options5.fps !== void 0) throw Error("fps \u4EC5\u7528\u4E8E .gif \u8DEF\u5F84");
    const cells = times.length * (entries.length + (paired ? 1 : 0)) * (compare3 ? 2 : 1);
    const groupSize = compare3 && times.length === 1 ? 2 : compare3 || paired ? times.length : cells;
    const columns2 = Math.min(groupSize, requestedColumns);
    const groupRows = Math.ceil(groupSize / columns2);
    const rows = cells / groupSize * groupRows;
    const sheetHeight = (height + 24) * rows;
    if (sheetHeight > 16384) throw new Error(`\u62FC\u56FE\u9AD8\u5EA6 ${sheetHeight} \u8D85\u8FC7 16384 \u50CF\u7D20\uFF0C\u589E\u5927 columns \u6216\u51CF\u5C11\u91C7\u6837\u5E27\u6570\u3002`);
    if (width * columns2 * sheetHeight > MAX_PIXELS) throw new Error(`\u62FC\u56FE ${columns2 * width}\xD7${sheetHeight} \u8D85\u8FC7 ${MAX_PIXELS} \u50CF\u7D20\uFF0C\u51CF\u5C0F width\u3001height \u6216\u5206\u6279\u4F20 times\u3002`);
    return { width, height, columns: columns2, rows, groupSize, groupPadding: groupRows * columns2 - groupSize, views: entries, times, background: options5.background, rig: options5.rig === true };
  }
  function lightPixels(context, width, height) {
    const { data } = context.getImageData(0, 0, width, height);
    let brightness = 0;
    let opacity = 0;
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (!alpha) continue;
      brightness += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) * alpha;
      opacity += alpha;
    }
    return brightness >= 128 * opacity;
  }
  async function render(args = {}) {
    if (typeof Project === "undefined" || !Project) throw new Error("\u6CA1\u6709\u6253\u5F00\u7684 Blockbench \u5DE5\u7A0B\u3002");
    if (typeof THREE === "undefined" || typeof THREE.WebGLRenderer !== "function" || typeof Canvas === "undefined" || !Canvas.scene || !Canvas.withoutGizmos) {
      throw new Error("\u5F53\u524D Blockbench \u6784\u5EFA\u7F3A\u5C11\u79BB\u5C4F\u6E32\u67D3\u6240\u9700\u7684 WebGLRenderer \u6216 Canvas API\u3002");
    }
    const options5 = validate2(args);
    const { fps } = options5;
    const module = fps && await Promise.resolve().then(() => __toESM(require_gifenc(), 1));
    const codec = module?.GIFEncoder ? module : module?.default;
    const gif = fps && codec.GIFEncoder();
    let backdrop = options5.background;
    let clip = args.times ? Animation.selected : null;
    if (args.animation_id !== void 0) {
      const id2 = args.animation_id;
      if (typeof id2 !== "string" || !id2.trim()) throw new Error("animation_id \u9700\u4E3A\u975E\u7A7A\u52A8\u753B\u540D\u79F0\u6216 UUID\u3002");
      clip = Animation.all.find((animation) => animation.uuid === id2);
      if (!clip) {
        const matches = Animation.all.filter((animation) => animation.name === id2);
        if (matches.length > 1) throw new Error(`\u52A8\u753B\u201C${id2}\u201D\u91CD\u540D\uFF0C\u7528 UUID\u3002`);
        if (!matches.length) throw new Error(`\u627E\u4E0D\u5230\u52A8\u753B\u201C${id2}\u201D\u3002`);
        clip = matches[0];
      }
    }
    if (!clip && args.times) throw new Error("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u52A8\u753B\uFF0C\u91C7\u6837 times \u9700\u6307\u5B9A animation_id\u3002");
    const mapped = args.firstPerson || args.thirdPerson;
    const current = !clip && mapped && globalThis.Modes?.animate && Animation.selected;
    const source = clip || current || null;
    const fp = args.firstPerson && source ? resolveViewAnimation(Animation.all, source, "fp") : void 0;
    const tp = args.thirdPerson && source ? resolveViewAnimation(Animation.all, source, "tp") : void 0;
    const primary = mapped ? fp ?? tp : clip;
    if (gif && !primary) {
      const side = args.firstPerson ? "\u7B2C\u4E00\u4EBA\u79F0" : "\u7B2C\u4E09\u4EBA\u79F0";
      const base = source.name.replace(/\.(fp|tp)$/, "");
      throw Error(`\u65E0\u6CD5\u5F55\u5236${side} GIF\uFF1A\u7F3A\u5C11\u52A8\u753B\u201C${base}.${args.firstPerson ? "fp" : "tp"}\u201D\u6216\u5171\u4EAB\u52A8\u753B\u201C${base}\u201D\u3002\u53EF\u6539\u7528 PNG \u67E5\u770B\u7ED1\u5B9A\u9759\u6001\u59FF\u6001\u3002`);
    }
    const paired = fp && tp && fp !== tp;
    const duration = paired ? Math.max(fp.length, tp.length) : primary?.length;
    if (!current && duration > 0 && options5.times.some((time) => time > duration)) {
      const time = options5.times.find((value) => value > duration);
      throw new Error(`times \u4E2D\u7684 ${time}s \u8D85\u51FA\u52A8\u753B\u201C${primary.name}\u201D\u8303\u56F4 0\u2013${duration}s\u3002`);
    }
    if (gif) {
      const [start, end] = args.times ?? [0, duration];
      if (args.times && args.times.length !== 2 || !Number.isFinite(end) || end <= start || end > duration) throw Error("GIF \u9700\u6B63\u65F6\u957F\u52A8\u753B\u6216\u8303\u56F4\u5185 times:[\u8D77\u79D2,\u6B62\u79D2]");
      const count = Math.max(1, Math.ceil((end - start) * fps - 1e-8));
      if (count > 240 || count * options5.width * options5.height > 64e6) throw Error("GIF \u8D85\u8FC7 240 \u5E27\u6216 6400 \u4E07\u603B\u50CF\u7D20\uFF0C\u8BF7\u7528 times \u5206\u6BB5\u6216\u964D\u4F4E\u5C3A\u5BF8\u3002");
      options5.times = Array.from({ length: count }, (_, i) => start + i / fps);
    }
    const live = current && !Animation.all.some((item) => item !== current && item.playing);
    const resample = clip || current && (!live || [fp, tp].some((sample2) => sample2 !== void 0 && sample2 !== current));
    const visual = planVisual(args, options5, clip);
    const restorePose = resample && preservePose(source, fp, tp, visual?.clips[1]);
    const originalBackground = Canvas.scene.background;
    const sheet = document.createElement("canvas");
    const context = sheet.getContext("2d");
    const labels = [];
    const coverage2 = [];
    const gaps = [];
    const raises = [];
    const matrices = [];
    const aimScans = [];
    let failure;
    const firstFrames = [], thirdFrames = [];
    const hands = args.hand === "both" ? ["main", "off"] : [args.hand];
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    try {
      for (const hand of hands) {
        if (args.firstPerson) firstFrames.push(createMappedScene(Project, false, args.firstAdjust, hand, args.mainArm));
        if (args.thirdPerson) thirdFrames.push(createMappedScene(Project, true, args.thirdAdjust, hand, args.mainArm));
      }
      if (!args.firstPerson && !args.thirdPerson) Canvas.scene.background = null;
      const seek = (time, sample2) => {
        if (restorePose) {
          if (live && sample2 === current) restorePose();
          else evaluatePose(sample2, mapped && sample2 ? Math.min(time, sample2.length) : time);
          Animator.displayMeshDeformation();
        }
        Canvas.scene.updateMatrixWorld(true);
      };
      const views = args.firstPerson && !args.thirdPerson ? [] : options5.views.map(([name, direction2]) => {
        const camera2 = new THREE.OrthographicCamera();
        camera2.position.fromArray(direction2).normalize();
        if (!direction2[0] && !direction2[2]) camera2.up.set(0, 0, -1);
        camera2.lookAt(0, 0, 0);
        camera2.updateMatrixWorld(true);
        const title = args.thirdPerson ? `\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u6839\u8F68\u6DF7\u5408${args.views ? " \xB7 " + name : ""}` : name;
        return { name: title, camera: camera2, bounds: new THREE.Box3() };
      });
      const transform3 = new THREE.Matrix4();
      const box2 = new THREE.Box3();
      if (views.length) for (const pass of visual?.passes ?? [{ clip: args.thirdPerson ? tp : clip, times: options5.times }]) for (const time of pass.times) {
        seek(time, pass.clip);
        const include = (mesh, contextOnly = false) => {
          if (!mesh?.geometry || mesh.visible === false) return;
          mesh.geometry.computeBoundingBox();
          for (const { camera: camera2, bounds: bounds5 } of views) {
            transform3.multiplyMatrices(camera2.matrixWorldInverse, mesh.matrixWorld);
            box2.copy(mesh.geometry.boundingBox).applyMatrix4(transform3);
            if (contextOnly === true) {
              bounds5.min.z = Math.min(bounds5.min.z, box2.min.z);
              bounds5.max.z = Math.max(bounds5.max.z, box2.max.z);
            } else bounds5.union(box2);
          }
        };
        const includePoint = (mesh) => {
          if (!options5.rig || !mesh) return;
          for (const { camera: camera2, bounds: bounds5 } of views) {
            const point4 = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld).applyMatrix4(camera2.matrixWorldInverse);
            bounds5.expandByPoint(point4);
          }
        };
        if (args.thirdPerson) for (const third2 of thirdFrames) {
          const gap2 = third2.sync();
          if (third2 === thirdFrames[0]) {
            const angle = third2.raiseDeg();
            if (angle !== null) raises.push(angle);
          }
          if (args.matrices) matrices.push({ time: clip ? time : "\u5F53\u524D", ...source && { animation: tp?.name ?? null }, ...third2.reference(gap2) });
          if (gap2 !== void 0) gaps.push(`${third2.holding.label} ${Number(time.toFixed(3))}s ${gap2.toFixed(2)}`);
          third2.scene.updateMatrixWorld(true);
          third2.scene.traverseVisible(include);
        }
        else for (const node of Project.elements ?? Cube.all) {
          if (!node.constructor.behavior?.hide_in_screenshot && node.type !== "null_object") include(node.mesh, !!visual && !visual.selected.has(node));
        }
        if (options5.rig && !visual?.focus) {
          const controls2 = new Set(NullObject.all);
          for (const node of Project.elements ?? []) if (node instanceof NullObject) controls2.add(node);
          const nodes2 = [...Group.all, ...Locator.all, ...controls2];
          const byId = new Map(nodes2.map((node) => [node.uuid, node]));
          const resolve6 = (ref2) => typeof ref2 === "string" ? byId.get(ref2) : ref2;
          for (const control of controls2) {
            includePoint(control.mesh);
            let chain;
            try {
              chain = control.constructor.animator?.getIKChain(control);
            } catch {
            }
            for (const joint of chain?.bones ?? []) includePoint(joint.mesh);
            for (const ref2 of [control.ik_target, control.ik_pole]) includePoint(resolve6(ref2)?.mesh);
          }
        }
      }
      if (views[0]?.bounds.isEmpty()) throw new Error("\u5F53\u524D\u5DE5\u7A0B\u6CA1\u6709\u53EF\u6E32\u67D3\u7684\u51E0\u4F55\u4F53\u3002");
      if (visual) for (const pass of visual.passes) sampleTrails(pass, views, seek);
      const shots = firstFrames.map((frame3) => ({ name: `\u7B2C\u4E00\u4EBA\u79F0 \xB7 ${frame3.camera.fov}\xB0`, camera: frame3.camera, frame: frame3, eyes: true }));
      for (const view of views) {
        if (args.thirdPerson) for (const frame3 of thirdFrames) shots.push({ ...view, camera: view.camera.clone(), frame: frame3 });
        else if (visual) for (const pass of visual.passes) shots.push({ ...view, camera: view.camera.clone(), pass });
        else shots.push(view);
      }
      const { width, columns: columns2 } = options5;
      let height = options5.height;
      if (args.fitHeight) {
        const heights = views.map(({ bounds: bounds5 }) => {
          const size2 = bounds5.getSize(new THREE.Vector3());
          return Math.ceil(width * size2.y / Math.max(size2.x, 1e-6));
        });
        height = Math.min(height, Math.max(128, ...heights));
      }
      sheet.width = columns2 * width;
      sheet.height = gif ? height : options5.rows * (height + 24);
      for (const { name, camera: camera2, bounds: bounds5, frame: frame3, eyes, pass } of shots) {
        const sample2 = eyes ? fp : args.thirdPerson ? tp : pass ? pass.clip : clip;
        const handLabel = frame3 ? `${frame3.holding.label} \xB7 ` : "";
        const frameWidth = eyes ? Math.round(Math.min(width, height * camera2.aspect)) : width;
        const frameHeight = eyes ? Math.round(Math.min(height, width / camera2.aspect)) : height;
        renderer.setSize(frameWidth, frameHeight, false);
        if (eyes && args.scanAim === true && clip && fp?.length > 0) {
          const extra = scanTimes(options5.times, fp.length);
          const sample3 = document.createElement("canvas");
          sample3.width = frameWidth;
          sample3.height = frameHeight;
          const ctx = sample3.getContext("2d", { willReadFrequently: true });
          ctx.globalCompositeOperation = "copy";
          const hits = [];
          for (const time of extra) {
            seek(time, fp);
            frame3.sync();
            renderer.render(frame3.scene, camera2);
            ctx.drawImage(renderer.domElement, 0, 0);
            const aim = aimCoverage(ctx, 0, 0, frameWidth, frameHeight);
            if (aim.blocked) hits.push(`${Number(time.toFixed(3))}s ${aim.percent}%`);
          }
          if (extra.length) aimScans.push(`${handLabel}\u989D\u5916\u62BD\u67E5 ${extra.length} \u5E27\uFF1A${hits.length ? "\u538B\u51C6\u661F " + hits.join("\uFF1B") : "\u672A\u547D\u4E2D\u4E2D\u5FC3"}`);
        }
        if (!eyes) {
          const center = bounds5.getCenter(new THREE.Vector3());
          const size2 = bounds5.getSize(new THREE.Vector3());
          let scale2 = Math.max(size2.x / width, size2.y / height, 1e-8) / 0.92;
          if (visual?.frame) {
            center.x = visual.frame[0];
            center.y = visual.frame[1];
            scale2 = visual.frame[2] / width;
          }
          if (visual) visual.frames[name] = [center.x, center.y, scale2 * width];
          camera2.left = center.x - width * scale2 / 2;
          camera2.right = center.x + width * scale2 / 2;
          camera2.top = center.y + height * scale2 / 2;
          camera2.bottom = center.y - height * scale2 / 2;
          camera2.translateZ(bounds5.max.z + 1);
          camera2.near = 0.01;
          camera2.far = size2.z + 2;
          camera2.updateProjectionMatrix();
        }
        const capture3 = (time) => {
          seek(time, sample2);
          let renderError;
          let rendered = false;
          if (frame3) {
            frame3.sync();
            renderer.render(frame3.scene, camera2);
            rendered = true;
          } else Canvas.withoutGizmos(() => {
            try {
              drawScene(visual, renderer, camera2);
              rendered = true;
            } catch (error) {
              renderError = error;
            }
          });
          if (renderError) throw renderError;
          if (!rendered || renderer.getContext().isContextLost()) throw new Error("Blockbench \u79BB\u5C4F\u6E32\u67D3\u5668\u5931\u8D25\u6216 WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\u3002");
          return renderer.domElement;
        };
        for (const time of options5.times) {
          const stamp2 = `${Number(time.toFixed(3))}s`;
          const cell2 = gif ? labels.length : labels.length + Math.floor(labels.length / options5.groupSize) * options5.groupPadding;
          const x = cell2 % columns2 * width;
          const y = gif ? -24 : Math.floor(cell2 / columns2) * (height + 24);
          const left = x + Math.floor((width - frameWidth) / 2), top = y + 24 + Math.floor((height - frameHeight) / 2);
          if (visual) composeVisual(visual, pass, context, camera2, time, left, top, width, height, capture3);
          else context.drawImage(capture3(time), left, top, frameWidth, frameHeight);
          if (options5.rig && !frame3) {
            const overlay = document.createElement("canvas");
            drawBones({ camera: camera2, clip: sample2, offscreen: true, canvas: { clientWidth: frameWidth, clientHeight: frameHeight, offsetLeft: 0, offsetTop: 0 } }, overlay);
            context.drawImage(overlay, left, top, frameWidth, frameHeight);
          }
          let text2 = clip ? `${name} \xB7 ${stamp2}` : name;
          if (visual?.passes.length === 2) text2 = `${pass === visual.passes[0] ? "A" : "B"} \xB7 ${pass.rest ? name + " \xB7 \u7ED1\u5B9A\u59FF\u6001" : text2}`;
          if (eyes) {
            const { blocked, percent } = aimCoverage(context, left, top, frameWidth, frameHeight);
            coverage2.push(`${handLabel}${stamp2} ${blocked ? "\u538B\u51C6\u661F" : "\u4E2D\u5FC3\u7A7A"} ${percent}%`);
            if (blocked) text2 = `\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u538B\u51C6\u661F \xB7 ${clip ? stamp2 : "\u5F53\u524D"} \xB7 ${percent}%`;
            drawCrosshair(context, left, top, frameWidth, frameHeight);
          }
          if (gif) {
            backdrop ??= lightPixels(context, width, height) ? "#151b24" : "#e6ecf2";
            context.globalCompositeOperation = "destination-over";
            context.fillStyle = backdrop;
            context.fillRect(0, 0, width, height);
            context.globalCompositeOperation = "source-over";
            const { data } = context.getImageData(0, 0, width, height);
            const palette = codec.quantize(data, 256, { format: "rgb565" });
            const tick = (i) => Math.round(i * 100 / fps);
            const delay = 10 * (tick(cell2 + 1) - tick(cell2));
            gif.writeFrame(codec.applyPalette(data, palette, "rgb565"), width, height, { palette, delay, repeat: 0 });
            context.clearRect(0, 0, width, height);
          }
          if (frame3 && sample2 === null) text2 += " \xB7 \u65E0\u5BF9\u5E94\u52A8\u753B \xB7 \u9759\u6001";
          labels.push({ x, y, text: handLabel + text2 });
        }
      }
      options5.viewCount = visual ? views.length : shots.length;
    } catch (error) {
      failure = error;
    } finally {
      Canvas.scene.background = originalBackground;
      try {
        if (restorePose) {
          restorePose();
          Animator.displayMeshDeformation();
        }
        Canvas.scene.updateMatrixWorld(true);
      } catch (restoreError) {
        failure ??= new Error(`\u6062\u590D Blockbench \u65F6\u95F4\u8F74\u72B6\u6001\u5931\u8D25\uFF1A${restoreError.message}`);
      }
      for (const frame3 of [...firstFrames, ...thirdFrames]) frame3.dispose();
      visual?.material?.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    }
    if (failure) throw failure;
    const first = firstFrames[0], third = thirdFrames[0];
    const holdings = (first ? firstFrames : thirdFrames).map((frame3) => frame3.holding);
    const handSummary = holdings.map((h) => h.label).join(" / ");
    const range = raises.length && [.../* @__PURE__ */ new Set([Math.min(...raises), Math.max(...raises)])].join("\u2013");
    const poseNote = third && `\u6839\u8F68\u6DF7\u5408\uFF1A\u6309\u5F53\u524D\u5DE5\u7A0B\u9A71\u52A8\u9010\u5E27\u89E3\u80A9\u3001\u7ED5\u638C\u8F6C\u7269\u54C1\uFF0C\u6301\u7269\u81C2\u62AC\u8D77 ${range}\xB0\u3002\u7AD9\u7ACB\u5E73\u89C6\uFF0C\u4E0D\u542B\u6B65\u6001\u548C\u547C\u5438\uFF1B\u5355\u72EC\u6536\u624B\u6309\u5B8C\u6574\u6301\u7A33\u8D77\u70B9\u3002`;
    const mirrorNote = holdings.some((h) => h.mirrored) && "\u955C\u50CF\u4EC5\u4F9B\u6362\u624B\u9884\u89C8\uFF1B\u751F\u6210\u7684 Java \u4ECD\u6309\u7ED1\u5B9A\u7269\u7406\u4FA7\u63A5\u7BA1\u3002";
    const viewClips = [
      fp !== void 0 && `\u7B2C\u4E00\u4EBA\u79F0\u52A8\u753B\uFF1A${fp?.name ?? "\u65E0\u5BF9\u5E94\u52A8\u753B\uFF0C\u663E\u793A\u7ED1\u5B9A\u9759\u6001\u59FF\u6001"}`,
      tp !== void 0 && `\u7B2C\u4E09\u4EBA\u79F0\u52A8\u753B\uFF1A${tp?.name ?? "\u65E0\u5BF9\u5E94\u52A8\u753B\uFF0C\u663E\u793A\u7ED1\u5B9A\u9759\u6001\u59FF\u6001"}`
    ].filter(Boolean).join("\n");
    if (gif) {
      gif.finish();
      const bytes = gif.bytesView();
      let binary = "";
      for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
      return { text: `GIF \xB7 ${fps} fps \xB7 ${labels.length} \u5E27 \xB7 ${sheet.width}\xD7${sheet.height} \xB7 ${viewClips || primary.name}${handSummary ? " \xB7 " + handSummary : ""}${mirrorNote ? "\n" + mirrorNote : ""}${poseNote ? "\n" + poseNote : ""}`, mimeType: "image/gif", image: btoa(binary) };
    }
    context.globalCompositeOperation = "destination-over";
    context.fillStyle = options5.background ?? (lightPixels(context, sheet.width, sheet.height) ? "#151b24" : "#e6ecf2");
    context.fillRect(0, 0, sheet.width, sheet.height);
    context.globalCompositeOperation = "source-over";
    context.fillStyle = lightPixels(context, 1, 1) ? "#151b24" : "#fff";
    const fontSize = hands.length === 2 ? Math.min(20, Math.max(14, Math.round(options5.width / 30))) : 14;
    context.font = `${fontSize}px sans-serif`;
    for (const { text: text2, x, y } of labels) {
      if (hands.length === 2) {
        context.globalAlpha = 0.4;
        if (x) context.fillRect(x - 1, y, 2, options5.height + 24);
        if (y) context.fillRect(x, y, options5.width, 1);
        context.globalAlpha = 1;
      }
      context.fillText(text2, x + 8, y + 10 + Math.round(fontSize / 2), options5.width - 16);
    }
    const png = sheet.toDataURL("image/png");
    if (!png.startsWith("data:image/png;base64,")) throw new Error("\u753B\u5E03\u672A\u8FD4\u56DE PNG base64 \u6570\u636E\u3002");
    const describe3 = args.compact ? fields : JSON.stringify;
    const report = visual && visualReport(visual);
    const diagnostics = [
      handSummary,
      poseNote,
      mirrorNote,
      options5.rig && rigReport(Project, clip).text,
      viewClips,
      report?.text,
      paired && fp.length !== tp.length && "\u4E24\u89C6\u89D2\u65F6\u957F\u4E0D\u540C\uFF0C\u8F83\u77ED\u52A8\u753B\u4FDD\u6301\u672B\u5E27\u3002",
      coverage2.length && `\u51C6\u661F\u68C0\u67E5\uFF08\u77ED\u8FB9 8% \u65B9\u533A\u8986\u76D6\u7387\uFF09\uFF1A${coverage2.join("\uFF1B")}`,
      ...aimScans,
      gaps.length && `\u7B2C\u4E09\u4EBA\u79F0\u8F85\u52A9\u638C\u5230\u76EE\u6807\u8DDD\u79BB\uFF08\u6A21\u578B\u5355\u4F4D\uFF0C\u677E\u624B\u65F6\u53EF\u5FFD\u7565\uFF09\uFF1A${gaps.join("\uFF1B")}`,
      first && args.firstAdjust !== void 0 && `\u7B2C\u4E00\u4EBA\u79F0\u53EA\u8BFB\u8BD5\u6446\uFF0C\u672A\u5199\u5165\u5DE5\u7A0B\uFF1A${describe3(args.firstAdjust)}`,
      third && args.thirdAdjust !== void 0 && `\u7B2C\u4E09\u4EBA\u79F0\u53EA\u8BFB\u8BD5\u6446\uFF0C\u672A\u5199\u5165\u5DE5\u7A0B\uFF1A${describe3(args.thirdAdjust)}`,
      matrices.length && `\u7B2C\u4E09\u4EBA\u79F0\u77E9\u9635\uFF1A${args.compact ? "\n" + matrices.map((m) => fields(m)).join("\n") : JSON.stringify(matrices)}`
    ].filter(Boolean).join("\n");
    return {
      text: `${first ? `\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u5782\u76F4 ${first.camera.fov}\xB0 \xB7 \u5BBD\u9AD8\u6BD4 ${first.camera.aspect} \xB7 ` : ""}${third ? "\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u7AD9\u59FF \xB7 " : ""}\u5DF2\u6E32\u67D3 ${options5.times.length} \u4E2A\u65F6\u95F4\u70B9 \xD7 ${options5.viewCount} \u4E2A\u79BB\u5C4F\u89C6\u89D2\uFF0C\u5171 ${labels.length} \u5E27\uFF0C\u65F6\u95F4\u8F74\u548C\u7528\u6237\u89C6\u53E3\u5DF2\u6062\u590D\u3002${diagnostics ? "\n" + diagnostics : ""}`,
      diagnostics,
      ...matrices.length && { data: { matrices } },
      ...report && { data: { visual: report.data } },
      image: png.slice("data:image/png;base64,".length)
    };
  }

  // desktop/first-person-view.js
  function syncViewFrame(frame3, third, layer2) {
    return withViewPose(third ? "tp" : "fp", (clip) => {
      if (layer2) {
        const name = clip === null ? "\u65E0\u5BF9\u5E94\u52A8\u753B \xB7 \u9759\u6001" : clip?.name || "\u5F53\u524D\u59FF\u6001";
        const caption = `${third ? "\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u6839\u8F68\u6DF7\u5408" : "\u7B2C\u4E00\u4EBA\u79F0"} \xB7 ${name}`;
        if (layer2.dataset.clip !== caption) layer2.dataset.clip = layer2.title = caption;
      }
      return frame3.sync();
    });
  }
  function orbit(layer2) {
    const view = new THREE.Spherical().setFromVector3(new THREE.Vector3(...thirdView));
    view.radius = 128;
    const defaultSpan = 44;
    let span = defaultSpan;
    layer2.style.cursor = "grab";
    layer2.onpointerdown = (event) => {
      if (event.button !== 0) return;
      layer2.setPointerCapture(event.pointerId);
      layer2.style.cursor = "grabbing";
    };
    layer2.onpointermove = (event) => {
      if (!layer2.hasPointerCapture(event.pointerId)) return;
      view.theta -= event.movementX * 0.01;
      view.phi = Math.max(0.01, Math.min(Math.PI - 0.01, view.phi - event.movementY * 0.01));
    };
    layer2.onlostpointercapture = () => {
      layer2.style.cursor = "grab";
    };
    layer2.onwheel = (event) => {
      event.preventDefault();
      event.stopPropagation();
      span = Math.max(6, Math.min(200, span * Math.exp(event.deltaY * 1e-3)));
    };
    return (camera2, w, h, baseline) => {
      const scale2 = span / Math.min(w, h) / 2;
      camera2.left = -w * scale2;
      camera2.right = w * scale2;
      camera2.bottom = -h * scale2;
      camera2.top = h * scale2;
      camera2.position.setFromSpherical(view).add(new THREE.Vector3(0, 18, -4));
      camera2.lookAt(0, 18, -4);
      if (baseline != null) {
        camera2.updateMatrixWorld(true);
        const m = camera2.matrixWorldInverse.elements;
        const sole = m[13] - 4 * Math.abs(m[1]) - 2 * Math.abs(m[9]);
        const shift2 = sole + (h / 2 - baseline) * defaultSpan / Math.min(w, h);
        camera2.top += shift2;
        camera2.bottom += shift2;
      }
      camera2.updateProjectionMatrix();
    };
  }
  function installFirstPerson() {
    if (typeof Property === "undefined" || typeof ModelProject === "undefined" || typeof Blockbench.on !== "function") return;
    const property = new Property(ModelProject, "object", mappingKey, {
      exposed: false,
      default: () => void 0,
      condition: (project3) => project3?.format?.id === "geckolib_model"
    });
    const handles = [property];
    const buttons = /* @__PURE__ */ new Map();
    let active;
    const on = (event, callback) => handles.push(Blockbench.on(event, callback));
    on("create_undo_save", ({ save: save2, aspects }) => {
      if (aspects?.[mappingKey]) save2[mappingKey] = structuredClone(Project[mappingKey] ?? null);
    });
    on("load_undo_save", ({ save: save2 }) => {
      if (!Object.hasOwn(save2, mappingKey)) return;
      if (save2[mappingKey] == null) delete Project[mappingKey];
      else Project[mappingKey] = structuredClone(save2[mappingKey]);
    });
    const modes4 = {
      both: { label: "\u53CC\u89C6\u89D2", tip: "\u540C\u6B65\u5BF9\u7167\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0\uFF0C\u62D6\u52A8\u7B2C\u4E09\u4EBA\u79F0\u53EF\u65CB\u8F6C", views: [false, true] },
      first: { label: "\u7B2C\u4E00\u4EBA\u79F0", tip: "\u9884\u89C8\u5F53\u524D\u65F6\u95F4\u8F74\u59FF\u6001\u548C\u51C6\u661F\uFF0C\u53EF\u6362\u624B", views: [false] },
      third: { label: "\u7B2C\u4E09\u4EBA\u79F0", tip: "\u67E5\u770B\u73A9\u5BB6\u6301\u63E1\uFF0C\u53EF\u6362\u624B\u3001\u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E", views: [true] }
    };
    function stop() {
      if (!active) return;
      const { layer: layer2, button, panes, renderer, mode, swap } = active;
      active = void 0;
      layer2.remove?.();
      swap.hidden = true;
      button.textContent = mode.label;
      button.title = mode.tip;
      button.setAttribute("aria-pressed", "false");
      for (const pane of panes) pane.frame.dispose();
      renderer?.dispose();
      renderer?.forceContextLoss?.();
    }
    function reset() {
      stop();
      for (const button of buttons.values()) button.remove();
      buttons.clear();
    }
    function draw() {
      if (!active) return;
      try {
        const { project: project3, binding, renderer, layer: layer2, panes } = active;
        if (Project !== project3 || binding !== project3[mappingKey] || !layer2.isConnected) return stop();
        if (active.driver !== projectDriver(project3)) {
          refreshFrame();
          if (!active) return;
        }
        const w = layer2.clientWidth, h = layer2.clientHeight;
        if (!w || !h) return;
        const canvas = renderer.domElement;
        if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false);
        const layout3 = panes.length === 1 ? "single" : w < h ? "stack" : "split";
        if (layer2.dataset.layout !== layout3) layer2.dataset.layout = layout3;
        const baseline = layout3 === "split" ? Math.min(56, Math.round(h / 10)) : null;
        if (baseline != null) layer2.style.setProperty?.("--eye-bottom", `${baseline}px`);
        renderer.setScissorTest(false);
        renderer.clear();
        renderer.setScissorTest(true);
        for (const { node, frame: frame3, third, orbit: orbit2, crosshair } of panes) {
          const pw = node.clientWidth, ph = node.clientHeight;
          if (!pw || !ph) continue;
          const aspect = third ? pw / ph : frame3.camera.aspect;
          const scale2 = Math.min(pw / aspect, third ? ph : ph - (baseline ?? 0));
          const width = Math.max(1, Math.round(scale2 * aspect)), height = Math.max(1, Math.round(scale2));
          const x = node.offsetLeft + Math.floor((pw - width) / 2);
          const top = !third && baseline != null ? ph - height - baseline : Math.floor((ph - height) / 2);
          const y = h - node.offsetTop - top - height;
          renderer.setViewport(x, y, width, height);
          renderer.setScissor(x, y, width, height);
          orbit2?.(frame3.camera, width, height, baseline);
          if (crosshair) {
            crosshair.style.top = `${top}px`;
            crosshair.style.left = `${x - node.offsetLeft}px`;
          }
          if (crosshair && (crosshair.width !== width || crosshair.height !== height)) {
            crosshair.width = width;
            crosshair.height = height;
            drawCrosshair(crosshair.getContext("2d"), 0, 0, width, height);
          }
          syncViewFrame(frame3, third, node);
          renderer.render(frame3.scene, frame3.camera);
        }
        if (renderer.getContext().isContextLost()) throw Error("WebGL \u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931");
      } catch (error) {
        stop();
        Blockbench.showQuickMessage(`\u6620\u5C04\u9884\u89C8\u5931\u8D25\uFF1A${error.message}`);
      }
    }
    function showHand() {
      const { swap, panes } = active;
      const { holding } = panes[0].frame;
      swap.hidden = false;
      swap.textContent = `${holding.label} \xB7 \u6362\u624B`;
      swap.title = `\u5207\u6362\u5230${holding.hand === "main" ? "\u526F\u624B" : "\u4E3B\u624B"}\uFF08\u60EF\u7528\u53F3\u624B\uFF0C\u4EC5\u9884\u89C8\uFF09`;
      active.driver = projectDriver(active.project);
    }
    function makeFrame(third, hand) {
      const frame3 = createMappedScene(Project, third, void 0, hand);
      frame3.scene.background = new THREE.Color(2107187);
      return frame3;
    }
    function toggle(preview, button, mode, swap) {
      const closing = active?.button === button;
      const hand = active?.panes[0].frame.holding.hand;
      stop();
      if (closing) return;
      try {
        const layer2 = document.createElement("div");
        active = { project: Project, binding: Project[mappingKey], layer: layer2, button, mode, swap, panes: [] };
        const renderer = active.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        layer2.className = "bb-new-eyes";
        layer2.append(renderer.domElement);
        layer2.onmousedown = (event) => event.stopPropagation();
        for (const third of mode.views) {
          const node = document.createElement("div");
          node.className = "bb-new-eye";
          layer2.append(node);
          const pane = { node, third, frame: makeFrame(third, hand) };
          active.panes.push(pane);
          if (third) pane.orbit = orbit(node);
          else {
            pane.crosshair = document.createElement("canvas");
            pane.crosshair.width = 0;
            node.append(pane.crosshair);
          }
        }
        showHand();
        preview.node.append(layer2);
        button.textContent = "\u8FD4\u56DE\u6A21\u578B";
        button.setAttribute("aria-pressed", "true");
        button.title = `${mode.label} \xB7 \u8FD4\u56DE\u7F16\u8F91\u89C6\u89D2`;
        draw();
      } catch (error) {
        stop();
        Blockbench.showQuickMessage(`\u6620\u5C04\u9884\u89C8\u5931\u8D25\uFF1A${error.message}`);
      }
    }
    function update() {
      if (!Project?.[mappingKey] || Project.format.id !== "geckolib_model") {
        if (buttons.size) reset();
        return;
      }
      for (const [preview, button] of buttons) {
        if (button.isConnected && preview.canvas.isConnected) continue;
        if (active?.button.parentNode === button) stop();
        button.remove();
        buttons.delete(preview);
      }
      for (const preview of Preview.all) {
        if (preview.offscreen || !preview.canvas?.isConnected || buttons.has(preview)) continue;
        const bar = document.createElement("div");
        bar.className = "bb-new-eyes-toggle";
        const swap = document.createElement("button");
        swap.type = "button";
        swap.hidden = true;
        swap.onclick = (event) => {
          event.stopPropagation();
          if (active?.swap !== swap) return;
          refreshFrame(active.panes[0].frame.holding.hand === "main" ? "off" : "main");
          draw();
        };
        for (const mode of Object.values(modes4)) {
          const button = document.createElement("button");
          button.textContent = mode.label;
          button.title = mode.tip;
          button.type = "button";
          button.setAttribute("aria-pressed", "false");
          button.onclick = (event) => {
            event.stopPropagation();
            toggle(preview, button, mode, swap);
          };
          bar.append(button);
        }
        bar.append(swap);
        preview.node.append(bar);
        buttons.set(preview, bar);
      }
      draw();
    }
    handles.push(Blockbench.addCSS(`
    .preview .bb-new-eyes-toggle { position:absolute; z-index:6; bottom:12px; right:12px; display:flex; gap:4px; max-width:calc(100% - 24px); flex-wrap:wrap; justify-content:flex-end; }
    .preview .bb-new-eyes-toggle button { width:auto; padding:0 12px; background:var(--color-button); color:var(--color-text); }
    .preview .bb-new-eyes-toggle button[hidden] { display:none; }
    .preview .bb-new-eyes-toggle button:hover,.preview .bb-new-eyes-toggle button[aria-pressed=true] { background:var(--color-accent); color:var(--color-accent_text); }
    .preview .bb-new-eyes { position:absolute; inset:0; z-index:5; display:grid; grid-template:100% / 100%; gap:2px; background:var(--color-back); overflow:hidden; }
    .preview .bb-new-eyes[data-layout=split] { grid-template-columns:repeat(2,minmax(0,1fr)); }
    .preview .bb-new-eyes[data-layout=stack] { grid-template-rows:repeat(2,minmax(0,1fr)); }
    .preview .bb-new-eyes > canvas { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
    .preview .bb-new-eye { position:relative; min-width:0; min-height:0; display:grid; grid-template:100% / 100%; place-items:center; overflow:hidden; }
    .preview .bb-new-eye canvas { position:absolute; width:auto; height:auto; pointer-events:none; box-shadow:inset 0 -1px 0 #b7cee6a6; }
    .preview .bb-new-eyes[data-layout=split] .bb-new-eye canvas { box-shadow:none; }
    .preview .bb-new-eyes[data-layout=split]::after { content:''; position:absolute; left:0; right:0; bottom:var(--eye-bottom); height:1px; background:#b7cee6a6; pointer-events:none; }
    .preview .bb-new-eye::after { content:attr(data-clip); position:absolute; top:12px; left:12px; max-width:calc(100% - 24px); overflow:hidden; white-space:nowrap; text-overflow:ellipsis; padding:4px 8px; border-radius:4px; background:#101620cc; color:#edf4ff; pointer-events:none; }
  `));
    on("render_frame", update);
    on("unselect_project", reset);
    on("select_no_project", reset);
    function refreshFrame(hand = active?.panes[0].frame.holding.hand) {
      if (!active || active.project !== Project || !Project?.[mappingKey]) return stop();
      try {
        for (const pane of active.panes) {
          const frame3 = makeFrame(pane.third, hand);
          pane.frame.dispose();
          pane.frame = frame3;
        }
        active.binding = Project[mappingKey];
        showHand();
      } catch (error) {
        stop();
        Blockbench.showQuickMessage(error.message);
      }
    }
    for (const event of ["finished_edit", "undo", "redo"]) on(event, () => refreshFrame());
    return () => {
      reset();
      for (const handle of handles) handle?.delete();
    };
  }

  // desktop/rig.js
  var rigHelp = `GeckoLib/\u57FA\u5CA9\u65B9\u76D2\u5B9E\u4F53\u7528 bb_edit.groups \u5EFA\u9AA8\u9ABC\uFF0Cbb_inspect(section="groups") \u67E5\u5C42\u7EA7\u4E0E\u8F74\u5FC3\u3002\u6B64\u5904\u7A7A\u67E5\u4E0D\u542B\u666E\u901A\u7EC4\uFF0C\u67E5\u65E0\u8BB0\u5F55\u65F6\u4ECD\u53EF\u80FD\u6709\u7EC4\u9AA8\u9ABC\u3002
\u9AA8\u67B6 items\uFF1Atype\uFF08armature/bone/locator/ik\uFF09\u3001name\u3001parent\u3001origin \u6216 position\uFF1Bid \u6309\u540D\u79F0\u6216 UUID \u4FEE\u6539\uFF0C\u7236\u8282\u70B9\u5728\u524D\u3002bind:[{mesh,armature}]\u3002
IK \u7528 type:ik\uFF0Cposition \u4E3A\u521D\u59CB\u4F4D\u7F6E\u3002target \u4E3A\u672B\u7AEF\u7EC4\u3001\u9AA8\u9ABC\u6216\u5B9A\u4F4D\u5668\uFF0Csource \u4E3A\u53C2\u4E0E\u6C42\u89E3\u7684\u8D77\u59CB\u7956\u5148\u9AA8\u9ABC\u7EC4\u6216\u9AA8\u9ABC\uFF1B\u7701\u7565 source \u4ECE\u63A7\u5236\u5668\u7236\u7EA7\u4EE5\u4E0B\u5F00\u59CB\u3002pole \u6307\u5B9A\u7EC4\u3001\u5B9A\u4F4D\u5668\u6216\u53E6\u4E00\u7A7A\u7269\u4F53\u63A7\u5236\u5F2F\u66F2\u65B9\u5411\uFF1Block_ik_target_rotation \u9501\u5B9A\u672B\u7AEF\u671D\u5411\u3002parent\u3001target\u3001source\u3001pole \u7528\u7A7A\u4E32\u89E3\u9664\u3002\u65E0 target \u7684 ik \u53EF\u4F5C\u6781\u70B9\u3002
\u7528 bb_motion \u7684 controller \u540D\u79F0\u6216 UUID \u5199 position \u504F\u79FB\uFF0C\u81F3\u5C11\u4E00\u4E2A\u4F4D\u7F6E\u952E\u624D\u542F\u52A8 IK\u3002\u7A7A\u53C2\u6570\u8FD4\u56DE [\u7C7B\u578B,\u540D\u79F0,UUID,\u7236UUID,\u539F\u70B9,\u4F4D\u7F6E,IK\u8BBE\u7F6E?]\uFF0CIK \u8BBE\u7F6E\u7684\u5F15\u7528\u4E3A UUID\u3002`;
  var types2 = { armature: () => Armature, bone: () => ArmatureBone, locator: () => Locator, ik: () => NullObject };
  var allowed = {
    target: ["group", "armature_bone", "locator"],
    source: ["group", "armature_bone"],
    pole: ["group", "locator", "null_object"]
  };
  function lookup2(id2, field2) {
    if (typeof id2 !== "string" || !id2.trim()) throw Error(`${field2} \u9700\u4E3A\u540D\u79F0\u6216 UUID`);
    const nodes2 = [...Group.all, ...Outliner.elements];
    const exact = nodes2.find((node) => node.uuid === id2);
    if (exact) return exact;
    const matches = nodes2.filter((node) => node.name === id2);
    if (!matches.length) throw Error(`${field2}=${id2} \u672A\u5339\u914D\u5230\u5BF9\u8C61\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216 UUID`);
    if (matches.length > 1) throw Error(`${field2}=${id2} \u5339\u914D\u591A\u4E2A\u5BF9\u8C61\uFF0C\u8BF7\u6539\u7528 UUID`);
    return matches[0];
  }
  function describe2(node) {
    const row = [node.type, node.name, node.uuid, node.parent?.uuid, node.origin, node.position];
    if (node.type === "null_object") row.push({
      target: node.ik_target || "",
      source: node.ik_source || "",
      pole: node.ik_pole || "",
      lock_ik_target_rotation: !!node.lock_ik_target_rotation
    });
    return row;
  }
  function attributes(item, label5) {
    const data = {};
    if (item.name !== void 0) {
      if (typeof item.name !== "string" || !item.name.trim()) throw Error(`${label5}.name \u4E0D\u80FD\u4E3A\u7A7A`);
      data.name = item.name;
    }
    for (const key of ["origin", "position", "rotation"]) {
      const value = item[key];
      if (value === void 0) continue;
      if (!Array.isArray(value) || value.length !== 3 || !value.every(Number.isFinite)) throw Error(`${label5}.${key} \u9700\u8981\u4E09\u4E2A\u6709\u9650\u6570\u503C`);
      data[key] = value;
    }
    if (item.type === "ik" || item.type === "locator") {
      if (data.origin && !data.position) data.position = data.origin;
      delete data.origin;
    }
    if (item.type === "bone" && data.position && !data.origin) data.origin = data.position;
    for (const key of ["length", "width", "connected", "lock_ik_target_rotation"]) {
      if (item[key] === void 0) continue;
      if (["length", "width"].includes(key) ? !Number.isFinite(item[key]) : typeof item[key] !== "boolean") throw Error(`${label5}.${key} \u7C7B\u578B\u65E0\u6548`);
      data[key] = item[key];
    }
    return data;
  }
  function setParent(node, id2, label5) {
    const parent = id2 === "" || id2 === null ? "root" : lookup2(id2, label5);
    if (parent !== "root") {
      if (!Array.isArray(parent.children)) throw Error(`${label5} \u9700\u8981\u80FD\u5BB9\u7EB3\u5B50\u8282\u70B9\u7684\u7236\u7EA7`);
      if (parent.locked) throw Error(`${label5}\u300C${parent.name}\u300D\u5DF2\u9501\u5B9A`);
      for (let p = parent; p && p !== "root"; p = p.parent) {
        if (p === node) throw Error(`${label5} \u4E0D\u80FD\u4EA7\u751F\u5FAA\u73AF\u7236\u7EA7`);
      }
    }
    if (parent !== node.parent) node.addTo(parent);
    if (node.parent !== parent) throw Error(`${label5} \u4E0D\u662F\u6709\u6548\u7236\u7EA7`);
  }
  function resolveIK(node, item, label5, byId) {
    const refs = {}, data = {};
    for (const [key, kinds] of Object.entries(allowed)) {
      const field2 = `ik_${key}`;
      const id2 = item[key] === void 0 ? node[field2] : item[key];
      if (id2 !== "" && id2 != null) {
        const ref2 = item[key] === void 0 ? byId.get(id2) : lookup2(id2, `${label5}.${key}`);
        if (!ref2) throw Error(`${label5}.${key} \u5F15\u7528\u7684\u5BF9\u8C61 ${id2} \u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u7528 rig \u6539\u7ED1\u6216\u89E3\u9664\u5F15\u7528`);
        if (!kinds.includes(ref2.type) || ref2 === node) throw Error(`${label5}.${key} \u9700\u5F15\u7528\u5176\u4ED6 ${kinds.join(" / ")} \u8282\u70B9`);
        refs[key] = ref2;
      }
      data[field2] = refs[key]?.uuid ?? "";
    }
    const { target, source, pole } = refs;
    if (target) {
      const boundary = source ?? node.parent;
      const chain = /* @__PURE__ */ new Set();
      for (let p = target; p !== boundary; p = p.parent) {
        if (!p || p === "root" || chain.has(p)) throw Error(`${label5}.source \u6216\u63A7\u5236\u5668\u7236\u7EA7\u9700\u4E3A target \u7684\u7956\u5148`);
        chain.add(p);
      }
      if (source) chain.add(source);
      if (chain.size < 2) throw Error(`${label5} IK \u94FE\u8FC7\u77ED\uFF0C\u9700\u81F3\u5C11\u4E00\u6839\u53C2\u4E0E\u65CB\u8F6C\u7684\u9AA8\u9ABC\u548C\u672B\u7AEF`);
      for (const anchor of [node, pole]) {
        const seen = /* @__PURE__ */ new Set();
        for (let p = anchor; p && p !== "root"; p = p.parent) {
          if (seen.has(p)) throw Error(`${label5} \u63A7\u5236\u5668\u6216 pole \u7684\u7236\u7EA7\u5F62\u6210\u5FAA\u73AF`);
          seen.add(p);
          if (chain.has(p)) throw Error(`${label5} \u63A7\u5236\u5668\u6216 pole \u4E0D\u80FD\u4F4D\u4E8E\u81EA\u8EAB\u9A71\u52A8\u7684 IK \u94FE\u5185`);
        }
      }
    }
    return data;
  }
  var indexNodes = () => new Map([...Group.all, ...Outliner.elements].map((node) => [node.uuid, node]));
  var ikFields = Object.keys(allowed).map((key) => `ik_${key}`);
  function watchIK() {
    if (!Outliner.elements.some((node) => node.type === "null_object")) return () => {
    };
    const before = indexNodes();
    const bindings = /* @__PURE__ */ new Map();
    for (const node of Outliner.elements) {
      if (node.type !== "null_object") continue;
      const ids2 = ikFields.map((key) => node[key]);
      const parents = /* @__PURE__ */ new Map();
      for (const start of [node, ...ids2.map((id2) => before.get(id2))]) {
        for (let p = start; p && p !== "root" && !parents.has(p); p = p.parent) parents.set(p, p.parent);
      }
      bindings.set(node, { ids: ids2, parents });
    }
    return (edited, after = indexNodes()) => {
      for (const node of Outliner.elements) {
        if (node.type !== "null_object" || edited?.has(node)) continue;
        const previous = bindings.get(node);
        const label5 = `IK\u300C${node.name}\u300D`;
        if (previous) {
          const lost = ikFields.find((key, i) => previous.ids[i] && previous.ids[i] !== node[key]);
          if (lost) throw Error(`${label5}.${lost.slice(3)} \u5F15\u7528\u5DF2\u6539\u53D8\uFF0C\u8BF7\u5148\u7528 rig \u6539\u7ED1\u6216\u89E3\u9664\u5F15\u7528`);
          if (![...previous.parents].some(([p, parent]) => after.get(p.uuid) !== p || p.parent !== parent)) continue;
        }
        resolveIK(node, {}, label5, after);
      }
    };
  }
  function editRig({ items = [], bind = [] } = {}) {
    if (!Array.isArray(items) || !Array.isArray(bind)) throw Error("items \u548C bind \u5E94\u4E3A\u6570\u7EC4");
    if (!items.length && !bind.length) {
      const nodes2 = Outliner.elements.filter((o) => ["armature", "armature_bone", "locator", "null_object"].includes(o.type));
      return info(nodes2.map(describe2));
    }
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    const aspects = { elements: [...Outliner.elements], outliner: true };
    Undo.initEdit(aspects);
    try {
      const verifyIK = watchIK();
      const nodes2 = items.map((item, index2) => {
        const label5 = `items[${index2}]`;
        if (!item || !Object.hasOwn(types2, item.type)) throw Error(`${label5}.type \u53EF\u9009 armature\u3001bone\u3001locator\u3001ik`);
        if (["armature", "bone"].includes(item.type) && !Format.armature_rig) throw Error(`${label5}.type=${item.type} \u9700\u8981\u652F\u6301\u9AA8\u67B6\u7684\u5DE5\u7A0B\u683C\u5F0F`);
        if (item.type === "ik" && !Format.animation_mode) throw Error(`${label5} IK \u9700\u8981\u652F\u6301\u52A8\u753B\u7684\u5DE5\u7A0B\u683C\u5F0F`);
        const Type = types2[item.type]();
        const node = item.id === void 0 ? new Type() : lookup2(item.id, `${label5}.id`);
        if (!(node instanceof Type)) throw Error(`${label5}.id\u300C${item.id}\u300D\u4E0E type=${item.type} \u7C7B\u578B\u4E0D\u7B26`);
        if (node.locked) throw Error(`${label5} \u7684\u9AA8\u67B6\u5BF9\u8C61\u300C${node.name}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
        node.extend(attributes(item, label5));
        if (item.parent !== void 0) setParent(node, item.parent, `${label5}.parent`);
        if (item.id === void 0) {
          if (item.type === "ik") node.export = false;
          aspects.elements.push(node);
          node.init();
        }
        return node;
      });
      for (const [i, binding] of bind.entries()) {
        const mesh = lookup2(binding?.mesh, `bind[${i}].mesh`);
        const armature = lookup2(binding?.armature, `bind[${i}].armature`);
        if (!(mesh instanceof Mesh) || !(armature instanceof Armature)) throw Error(`bind[${i}] \u9700\u6307\u5B9A\u7F51\u683C\u4E0E\u9AA8\u67B6`);
        if (mesh.locked) throw Error(`bind[${i}].mesh \u5DF2\u9501\u5B9A`);
        setParent(mesh, armature.uuid, `bind[${i}].armature`);
      }
      const byId = indexNodes(), edited = /* @__PURE__ */ new Set();
      items.forEach((item, index2) => {
        if (item.type !== "ik") return;
        const node = nodes2[index2];
        node.extend(resolveIK(node, item, `items[${index2}]`, byId));
        edited.add(node);
      });
      verifyIK(edited, byId);
      Undo.finishEdit("Build rig");
      Canvas.updateAll();
      if (globalThis.Modes?.animate) Animator.preview();
      return info(nodes2.map((o) => [o.name, o.uuid]));
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
  }

  // desktop/rig-view.js
  var axes5 = ["x", "y", "z"];
  var options = (nodes2) => Object.fromEntries(nodes2.map((node) => [node.uuid, node.name]));
  var select = (label5, options5, value) => ({ type: "select", label: label5, options: options5, value });
  var vector7 = (label5, value) => ({ type: "vector", label: label5, value: value?.slice() ?? [0, 0, 0] });
  var parentField = (parent, groups) => select("\u7236\u9AA8\u9ABC", { root: "\u6839\u5C42\u7EA7", ...options(groups) }, parent?.uuid ?? "root");
  function boneDialog(open, bone) {
    const groups = Group.all.filter((g) => !bone || g !== bone && !g.isChildOf(bone));
    const cubes = bone ? [] : Cube.selected.filter((c) => !c.locked);
    const parent = bone ? bone.parent : Group.first_selected ?? cubes[0]?.parent;
    open(bone ? "\u4FEE\u6539\u9AA8\u9ABC" : "\u65B0\u589E\u9AA8\u9ABC", {
      name: { label: "\u540D\u79F0", value: bone?.name ?? "bone" },
      parent: parentField(parent, groups),
      origin: vector7("\u5173\u8282\u4F4D\u7F6E XYZ", bone?.origin ?? cubes[0]?.origin ?? parent?.origin),
      rotation: vector7("\u9759\u6B62\u65CB\u8F6C\uFF08\u5EA6\uFF09", bone?.rotation),
      ...cubes.length && { attach: { label: `\u7ED1\u5B9A\u9009\u4E2D\u65B9\u76D2\uFF08${cubes.length}\uFF09`, type: "checkbox", value: false } }
    }, ({ name, origin, rotation: rotation2, parent: parent2, attach }) => {
      const target = parent2 === "root" ? "root" : Group.all.find((g) => g.uuid === parent2);
      if (!Modes.edit || bone?.locked || bone && !Group.all.includes(bone)) throw Error("\u8BF7\u5728\u7F16\u8F91\u6A21\u5F0F\u4E0B\u9009\u62E9\u672A\u9501\u5B9A\u7684\u9AA8\u9ABC");
      if (!target || target.locked || bone && target !== "root" && (target === bone || target.isChildOf(bone))) throw Error("\u7236\u9AA8\u9ABC\u65E0\u6548\u3001\u5DF2\u9501\u5B9A\u6216\u5C06\u9020\u6210\u5FAA\u73AF");
      const data = { name: name.trim(), origin, rotation: rotation2 };
      const draft = new Group(data);
      if (!draft.name || draft.name !== data.name || Format.id === "geckolib_model" && !/^[-a-zA-Z0-9_.]+$/.test(data.name)) throw Error("\u9AA8\u9ABC\u540D\u79F0\u4E0D\u7B26\u5408\u5DE5\u7A0B\u683C\u5F0F\uFF0C\u8BF7\u4F7F\u7528\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF");
      if (Group.all.some((g) => g !== bone && g.name === draft.name)) throw Error("\u5DF2\u6709\u540C\u540D\u9AA8\u9ABC\uFF0C\u8BF7\u66F4\u6362\u540D\u79F0");
      if (attach && cubes.some((c) => c.locked || !Cube.all.includes(c))) throw Error("\u9009\u4E2D\u7684\u65B9\u76D2\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
      const aspects = { groups: bone ? [bone] : [], outliner: true, selection: true, elements: attach ? cubes : [] };
      Undo.initEdit(aspects);
      try {
        if (bone) {
          if (bone.parent !== target) {
            const verifyIK = watchIK();
            bone.addTo(target);
            verifyIK();
          }
          if (bone.name !== data.name) {
            for (const clip of Project.animations) if (clip.animators[bone.uuid]?.keyframes.length) clip.saved = false;
          }
          bone.extend(data);
        } else {
          aspects.groups.push(draft);
          draft.addTo(target).init();
          if (attach) for (const cube3 of cubes) cube3.addTo(draft);
          draft.select();
        }
        Canvas.updateAll();
        Undo.finishEdit(bone ? "\u4FEE\u6539\u9AA8\u9ABC" : "\u65B0\u589E\u9AA8\u9ABC");
      } catch (error) {
        if (Undo.current_save) Undo.cancelEdit(true);
        throw error;
      }
    });
  }
  function ikDialog(open, node) {
    const groups = Group.all, ends = [...groups, ...Locator.all];
    const bones = Format.armature_rig ? [...groups, ...ArmatureBone.all] : groups;
    const selected = Locator.selected[0] ?? Group.first_selected;
    const initial = !node && selected?.mesh && Project.model_3d ? Project.model_3d.worldToLocal(selected.mesh.getWorldPosition(new THREE.Vector3())).toArray() : selected?.origin;
    const controls2 = NullObject.all.filter((n) => n !== node);
    const linked = (form) => form.target !== "none";
    open(node ? "\u4FEE\u6539 IK \u63A7\u5236\u5668" : "\u65B0\u589E IK \u63A7\u5236\u5668", {
      name: { label: "\u540D\u79F0", value: node?.name ?? `ik_${selected?.name ?? "control"}` },
      parent: parentField(node?.parent, groups),
      position: vector7("\u63A7\u5236\u70B9\u4F4D\u7F6E XYZ", node?.position ?? initial),
      target: select("\u94FE\u672B\u7AEF", { none: "\u65E0 \xB7 \u4F5C\u4E3A\u72EC\u7ACB\u65B9\u5411\u70B9", ...options([...bones, ...Locator.all]) }, (node ? node.ik_target : selected?.uuid) || "none"),
      source: { ...select("\u94FE\u8D77\u70B9", { none: "\u81EA\u52A8", ...options(bones) }, node?.ik_source || "none"), condition: linked },
      pole: { ...select("\u5F2F\u66F2\u65B9\u5411\u70B9", { none: "\u81EA\u52A8", ...options([...ends, ...controls2]) }, node?.ik_pole || "none"), condition: linked },
      lock: { label: "\u9501\u5B9A\u672B\u7AEF\u65CB\u8F6C", type: "checkbox", value: !!node?.lock_ik_target_rotation, condition: linked },
      help: { type: "info", text: "\u94FE\u8D77\u70B9\u5E94\u662F\u672B\u7AEF\u7684\u7956\u5148\u3002\u53EF\u5148\u521B\u5EFA\u72EC\u7ACB\u65B9\u5411\u70B9\uFF0C\u518D\u6307\u5B9A\u8098\u3001\u819D\u7684\u5F2F\u66F2\u65B9\u5411\u3002\u5728\u52A8\u753B\u6A21\u5F0F\u79FB\u52A8\u63A7\u5236\u5668\u5373\u53EF\u6253\u952E\u3002" }
    }, (form) => {
      if (!form.name.trim()) throw Error("\u8BF7\u586B\u5199\u63A7\u5236\u5668\u540D\u79F0");
      const link = (key) => linked(form) && form[key] !== "none" ? form[key] : "";
      editRig({ items: [{
        type: "ik",
        ...node && { id: node.uuid },
        name: form.name.trim(),
        position: form.position,
        parent: form.parent === "root" ? "" : form.parent,
        target: link("target"),
        source: link("source"),
        pole: link("pole"),
        lock_ik_target_rotation: linked(form) && form.lock
      }] });
    });
  }
  function constraintDialog(open, rule) {
    if (!rule && !Group.all.length) return Blockbench.showQuickMessage("\u8BF7\u5148\u5728\u7F16\u8F91\u6A21\u5F0F\u65B0\u589E\u9AA8\u9ABC");
    const groups = options(Group.all), bone = rule?.bone ?? Group.first_selected?.uuid ?? Group.all[0]?.uuid;
    const copy = (form2) => form2.type.startsWith("copy_");
    const form = {
      type: select("\u7EA6\u675F\u7C7B\u578B", constraintLabels, rule?.type ?? (Group.all.length > 1 ? "copy_position" : "limit_rotation")),
      bone: select("\u53D7\u63A7\u9AA8\u9ABC", groups, bone),
      source: { ...select("\u9A71\u52A8\u9AA8\u9ABC", groups, rule?.source ?? Group.all.find((g) => g.uuid !== bone)?.uuid), condition: copy },
      axes: {
        type: "inline_multi_select",
        label: "\u751F\u6548\u8F74",
        options: { x: "X", y: "Y", z: "Z" },
        value: Object.fromEntries(axes5.map((a) => [a, (rule?.axes ?? "xyz").includes(a)]))
      },
      ratio: { label: "\u8DDF\u968F\u500D\u6570", type: "number", value: rule?.ratio ?? 1, step: 0.1, condition: copy },
      offset: { ...vector7("\u504F\u79FB XYZ", rule?.offset), condition: copy },
      help: { type: "info", text: "\u4F4D\u7F6E\u8DDF\u968F\u4F7F\u7528\u6A21\u578B\u7A7A\u95F4\uFF0C\u65CB\u8F6C\u548C\u9650\u5236\u76F8\u5BF9\u5C40\u90E8\u9759\u6B62\u59FF\u6001\u3002\u65CB\u8F6C\u7528\u5EA6\uFF0C\u4F4D\u79FB\u7528\u6A21\u578B\u5355\u4F4D\u3002\u53D6\u6D88\u52FE\u9009\u7684\u4E0A\u4E0B\u9650\u4E0D\u751F\u6548\u3002" }
    };
    for (const [i, axis2] of axes5.entries()) {
      for (const end of ["min", "max"]) {
        const value = rule?.[end]?.[i];
        form[axis2 + end] = {
          type: "number",
          label: `${axis2.toUpperCase()} ${end === "min" ? "\u4E0B\u9650" : "\u4E0A\u9650"}`,
          toggle_enabled: true,
          toggle_default: value != null,
          value: value ?? 0,
          condition: (f) => !copy(f) && f.axes[axis2]
        };
      }
    }
    if (rule) form.remove = { type: "checkbox", label: "\u79FB\u9664\u6B64\u7EA6\u675F", value: false };
    open(rule ? "\u4FEE\u6539\u9AA8\u9ABC\u7EA6\u675F" : "\u65B0\u589E\u9AA8\u9ABC\u7EA6\u675F", form, (f) => {
      if (rule && f.remove) return changeConstraints({ remove: [rule.id] });
      const active = axes5.filter((a) => f.axes[a]).join("");
      if (!active) throw Error("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u751F\u6548\u8F74");
      const item = { ...rule && { id: rule.id }, type: f.type, bone: f.bone, axes: active };
      if (copy(f)) Object.assign(item, { source: f.source, ratio: f.ratio, offset: f.offset });
      else for (const end of ["min", "max"]) {
        const values = axes5.map((a) => f.axes[a] ? f[a + end] : null);
        if (values.some((v) => v != null)) item[end] = values;
      }
      changeConstraints({ items: [item] });
    });
  }
  function installRigView() {
    if (typeof MenuBar === "undefined" || typeof Dialog === "undefined" || !globalThis.Blockbench?.on) return () => {
    };
    const layers = /* @__PURE__ */ new Map();
    let visible4 = false, dialog;
    const available = () => !!Project && Format.bone_rig && Format.animation_mode && (Modes.edit || Modes.animate);
    function clear() {
      for (const layer2 of layers.values()) layer2.remove();
      layers.clear();
    }
    function draw() {
      if (!visible4 || !available() || !Canvas.show_gizmos) {
        if (layers.size) clear();
        return;
      }
      for (const [view, layer2] of layers) {
        if (view.canvas.isConnected && layer2.isConnected && Preview.all.includes(view)) continue;
        layer2.remove();
        layers.delete(view);
      }
      for (const view of Preview.all) {
        if (view.offscreen || !view.canvas?.isConnected) continue;
        if (!layers.has(view)) {
          const layer2 = document.createElement("canvas");
          layer2.style.cssText = "position:absolute;pointer-events:none;z-index:1";
          view.node.append(layer2);
          layers.set(view, layer2);
        }
        drawBones(view, layers.get(view));
      }
    }
    function reset() {
      clear();
      dialog?.close();
    }
    function open(title, form, save2) {
      const project3 = Project;
      dialog = new Dialog("bb_new_rig_editor", {
        title,
        form,
        width: 500,
        onConfirm(values) {
          try {
            if (Project !== project3 || !available() || Undo.current_save) throw Error("\u8BF7\u5148\u7ED3\u675F\u5F53\u524D\u64CD\u4F5C\u5E76\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E");
            save2(values);
          } catch (error) {
            Blockbench.showQuickMessage(error.message, 3600);
            return false;
          }
        },
        onButton() {
          dialog = void 0;
          queueMicrotask(() => this.delete());
        }
      });
      dialog.show();
    }
    function actions(label5, icon, edit2, nodes2, describe3 = (n) => n.name) {
      return [
        { name: `\u65B0\u589E${label5}`, icon, click: () => edit2(open) },
        {
          name: `\u4FEE\u6539${label5}`,
          icon: "edit",
          searchable: true,
          children: nodes2.map((n) => ({ name: describe3(n), icon, marked: !!n.selected, click: () => edit2(open, n) }))
        }
      ];
    }
    const menu = { id: "bb_new_rig", name: "\u9AA8\u9ABC\u4E0E\u7EA6\u675F", icon: "account_tree", condition: available, children() {
      const names2 = options(Group.all);
      return [
        { name: "\u663E\u793A\u9AA8\u9ABC\u8FDE\u7EBF", icon: () => visible4, click() {
          visible4 = !visible4;
          draw();
        } },
        ...Modes.edit ? actions("\u9AA8\u9ABC", "account_tree", boneDialog, Group.all) : [],
        ...actions(" IK \u63A7\u5236\u5668", "control_camera", ikDialog, NullObject.all),
        ...actions("\u7EA6\u675F", "link", constraintDialog, listConstraints(), (rule) => `${names2[rule.bone] ?? "\u7F3A\u5931\u9AA8\u9ABC"} \xB7 ${constraintLabels[rule.type]} ${rule.axes.toUpperCase()}${rule.source ? ` \u2190 ${names2[rule.source] ?? "\u7F3A\u5931\u9AA8\u9ABC"}` : ""}`)
      ];
    } };
    MenuBar.addAction(menu, "tools");
    const addMenu = globalThis.BarItems?.add_element?.side_menu;
    const quick = {
      id: "bb_new_add_ik",
      name: "\u6DFB\u52A0 IK \u63A7\u5236\u5668",
      icon: "control_camera",
      condition: available,
      click() {
        ikDialog(open);
      }
    };
    addMenu?.addAction(quick);
    const context = NullObject.prototype.menu;
    context?.addAction({
      id: "bb_new_edit_ik",
      name: "\u4FEE\u6539 IK \u63A7\u5236\u5668",
      icon: "control_camera",
      condition: available,
      click(node) {
        ikDialog(open, node);
      }
    }, 0);
    const handles = [Blockbench.on("render_frame", draw), Blockbench.on("unselect_project", reset), Blockbench.on("select_no_project", reset)];
    return () => {
      reset();
      for (const handle of handles) handle.delete();
      addMenu?.removeAction(quick.id);
      context?.removeAction("bb_new_edit_ik");
      MenuBar.removeAction("tools." + menu.id);
    };
  }

  // desktop/extensions.js
  function registerExtensions({ add: add4, change: change2, find: find2, info: info2 }) {
    async function decode2(data) {
      const image = new Image();
      image.src = "data:image/png;base64," + data;
      await image.decode();
      return image;
    }
    add4("replace_texture", "\u5355\u72EC\u8C03\u7528\uFF1A\u7528\u5DE5\u4F5C\u533A\u540C\u5C3A\u5BF8 PNG\uFF08path\uFF09\u539F\u4F4D\u66FF\u6362\u7EB9\u7406 id\uFF08\u540D\u79F0\u6216 UUID\uFF09\u3002", async ({ id: id2, data }) => {
      if (!data) throw Error("\u8BF7\u5355\u72EC\u8C03\u7528 replace_texture\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A\u5185\u7684 PNG");
      const project3 = Project, t = find2(Texture.all, id2, "id"), history = Undo.history.at(-1), index2 = Undo.index;
      const image = await decode2(data);
      if (Project !== project3) throw Error("\u89E3\u7801 PNG \u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u5207\u56DE\u539F\u5DE5\u7A0B\u540E\u91CD\u8BD5");
      if (!Texture.all.includes(t)) throw Error(`\u7EB9\u7406 id\u300C${id2}\u300D\u5DF2\u79FB\u9664\uFF0C\u7528 texture \u7684 list:true \u91CD\u9009`);
      if (history !== Undo.history.at(-1) || index2 !== Undo.index) throw Error("\u89E3\u7801 PNG \u65F6\u7F16\u8F91\u8BB0\u5F55\u5DF2\u53D8\u5316\uFF0C\u6838\u5BF9\u7EB9\u7406\u540E\u7528\u6700\u65B0 revision \u91CD\u8BD5");
      if (t.layers_enabled) throw Error(`\u7EB9\u7406 id\u300C${id2}\u300D\u5DF2\u542F\u7528\u56FE\u5C42\uFF0C\u9700\u5148\u5408\u5E76\u56FE\u5C42`);
      if (t.locked) throw Error(`\u7EB9\u7406 id\u300C${id2}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!t.internal) throw Error(`\u7EB9\u7406 id\u300C${id2}\u300D\u5F15\u7528\u5916\u90E8\u6587\u4EF6\uFF0C\u9700\u5148\u8F6C\u4E3A\u5185\u5D4C\u7EB9\u7406`);
      if (image.width !== t.canvas.width || image.height !== t.canvas.height) throw Error(`path \u7684 PNG \u4E3A ${image.width}\xD7${image.height}\uFF0C\u9700\u5339\u914D\u7EB9\u7406\u5C3A\u5BF8 ${t.canvas.width}\xD7${t.canvas.height}`);
      return change2({ textures: [t], bitmap: true }, "Replace texture", () => {
        t.ctx.clearRect(0, 0, image.width, image.height);
        t.ctx.drawImage(image, 0, 0);
        t.updateChangesAfterEdit();
        return info2({ texture: t.uuid, name: t.name });
      });
    });
    add4("instances", '\u6309 ids\u3001faces\u3001filter \u67E5\u6750\u8D28\u5B9E\u4F8B\uFF1Bvalue \u8BBE\u540D\uFF0C"" \u6E05\u7A7A\u3002', ({ ids: ids2, faces: faces2, filter, value }) => {
      const cubes = ids2 ? ids2.map((id2, i) => find2(Cube.all, id2, `ids[${i}]`)) : Cube.all.slice();
      const rows = cubes.flatMap((c) => Object.entries(c.faces).filter(([side, f]) => (!faces2 || faces2.includes(side)) && (filter === void 0 || f.material_name === filter)).map(([side, f]) => [c, side, f]));
      const result = () => info2(rows.map(([c, k, f]) => [c.name, k, f.material_name ?? ""]));
      if (value === void 0) return result();
      if (typeof value !== "string") throw Error('value \u5E94\u4E3A\u6750\u8D28\u5B9E\u4F8B\u540D\u5B57\u7B26\u4E32\uFF0C\u6E05\u7A7A\u7528 ""');
      const locked = cubes.find((c) => c.locked);
      if (locked) throw Error(`\u65B9\u76D2\u300C${locked.name}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u6216\u4ECE ids \u6392\u9664`);
      return change2({ elements: cubes }, "Material instances", () => {
        for (const [, , f] of rows) f.material_name = value;
        return result();
      });
    });
    add4("texture_set", "\u5355\u72EC\u8C03\u7528\uFF1A\u4ECE\u5DE5\u4F5C\u533A path\uFF08texture_set.json\uFF09\u5BFC\u5165\u6750\u8D28 name\u3002", async ({ name, maps, config }) => {
      if (!name) throw Error("name \u9700\u586B\u5199\u6750\u8D28\u540D\u79F0");
      if (!maps) throw Error("\u8BF7\u5355\u72EC\u8C03\u7528 texture_set\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A\u5185\u7684 texture_set.json");
      const project3 = Project;
      const images = await Promise.all(Object.entries(maps).map(async ([key, data]) => {
        if (!["color", "normal", "height", "mer"].includes(key)) throw Error(`maps.${key} \u4E0D\u53D7\u652F\u6301\uFF0C\u901A\u9053\u53EF\u9009 color\u3001normal\u3001height\u3001mer`);
        return [key, await decode2(data)];
      }));
      if (Project !== project3) throw Error("\u8BFB\u53D6\u7EB9\u7406\u96C6\u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u5207\u56DE\u539F\u5DE5\u7A0B\u540E\u91CD\u65B0\u5BFC\u5165");
      const aspects = { textures: [], texture_groups: [], bitmap: true };
      return change2(aspects, "Texture set", () => {
        const group = new TextureGroup({ name, is_material: true });
        aspects.texture_groups.push(group);
        group.add(false);
        group.material_config.extend(config);
        for (const [ch, image] of images) {
          const t = new Texture({ name: `${name}_${ch}.png`, pbr_channel: ch, group: group.uuid });
          t.internal = true;
          t.canvas.width = t.width = image.width;
          t.canvas.height = t.height = image.height;
          aspects.textures.push(t);
          t.add(false);
          t.ctx.drawImage(image, 0, 0);
          t.updateChangesAfterEdit();
        }
        return info2({ group: group.uuid, count: images.length });
      });
    });
    add4("copy_keys", "\u590D\u5236\u6570\u503C\u5173\u952E\u5E27 clip/bone\u2192targetClip/targetBone\uFF1Bchannel\u3001range\u3001offset \u79D2\u3001mirror \u8F74\u3001reverse\u3002", ({ clip, bone, targetClip = clip, targetBone = bone, channel, range = [0, Infinity], offset = 0, mirror, reverse }) => {
      const source = find2(Project.animations, clip, "clip"), target = find2(Project.animations, targetClip, "targetClip");
      const group = find2(Group.all, targetBone, targetBone === bone ? "bone" : "targetBone"), track = source.animators[find2(Group.all, bone, "bone").uuid];
      const keys = track?.keyframes.filter((k) => (!channel || k.channel === channel) && k.time >= range[0] && k.time <= range[1]) ?? [];
      if (!keys.length) throw Error(`clip\u300C${clip}\u300D\u7684 bone\u300C${bone}\u300D\u6CA1\u6709\u5339\u914D\u7684\u6E90\u5173\u952E\u5E27\uFF0C\u8BF7\u6838\u5BF9 channel \u548C range\uFF08\u79D2\uFF09`);
      const end = Number.isFinite(range[1]) ? range[1] : source.length;
      const copies = keys.map((key) => {
        const data = key.getUndoCopy(true);
        delete data.uuid;
        data.time = (reverse ? end + range[0] - key.time : key.time) + offset;
        if (!Number.isFinite(data.time) || data.time < 0) throw Error("\u590D\u5236\u540E\u7684\u65F6\u95F4\u987B\u4E3A\u975E\u8D1F\u6709\u9650\u79D2\u6570\uFF0C\u8BF7\u8C03\u6574 range \u6216 offset");
        if (target.animators[group.uuid]?.[key.channel]?.some((k) => Math.abs(k.time - data.time) < 1e-3)) throw Error(`${targetClip}/${targetBone}/${key.channel} \u5728 ${data.time} \u79D2\u5904\u51B2\u7A81\uFF0C\u8C03\u6574 offset \u4E0E\u5DF2\u6709\u5173\u952E\u5E27\u9519\u5F00\u81F3\u5C11 0.001 \u79D2`);
        if (reverse) for (const dim of ["time", "value"]) {
          const a = `bezier_left_${dim}`, b = `bezier_right_${dim}`;
          if (data[a] && data[b]) {
            const swap = (v) => v.map((n) => dim === "time" ? -n : n);
            [data[a], data[b]] = [swap(data[b]), swap(data[a])];
          }
        }
        if (mirror) for (const p of data.data_points) for (const axis2 of ["x", "y", "z"]) {
          if (key.channel === "position" && axis2 === mirror || key.channel === "rotation" && axis2 !== mirror) p[axis2] = Number.isFinite(+p[axis2]) ? String(-p[axis2]) : `-(${p[axis2]})`;
        }
        return data;
      });
      return change2({ animations: [target] }, "Copy animation", () => {
        const destination = target.getBoneAnimator(group);
        for (const copy of copies) destination.addKeyframe(copy);
        target.setLength(Math.max(target.length, ...copies.map((k) => k.time)));
        return info2(copies.length);
      });
    });
    add4("hytale", "\u67E5\u5F62\u72B6\u3001\u9644\u4EF6\u3001\u91CD\u540D\u3002items \u6309 id \u6539 stretch/shading_mode/double_sided\uFF0C\u6216\u7528 name/from/to/group \u5EFA\u5E73\u9762\u3002pieces:{\u7EC4\u540D:\u5E03\u5C14}\uFF1Bclip\u3001loop\u3001visibility:[{bone,time,visible}]\u3002", ({ items = [], pieces = {}, clip, loop, visibility = [] }) => {
      if (!["hytale_prop", "hytale_character"].includes(Format.id)) throw Error("Hytale \u9700\u4F7F\u7528 hytale_prop \u6216 hytale_character \u683C\u5F0F\u7684\u5DE5\u7A0B");
      const read2 = () => {
        const names2 = Group.all.map((g) => g.name);
        return info2({ format: Format.id, duplicates: names2.filter((n, i) => names2.indexOf(n) !== i), pieces: Group.all.filter((g) => g.is_piece).map((g) => g.name), attachments: (Project.collections ?? []).filter((c) => c.export_codec === "blockymodel").map((c) => [c.name, c.children]), shapes: Cube.all.map((c) => [c.name, c.uuid, c.stretch, c.shading_mode, c.double_sided]) });
      };
      if (!items.length && !Object.keys(pieces).length && !clip) return read2();
      const a = clip ? find2(Project.animations, clip, "clip") : null;
      const aspects = { elements: [...Cube.all], groups: [...Group.all], outliner: true, ...a ? { animations: [a] } : {} };
      return change2(aspects, "Hytale properties", () => {
        for (const [i, s] of items.entries()) {
          if (s.shading_mode && !["flat", "standard", "fullbright", "reflective"].includes(s.shading_mode)) throw Error(`items[${i}].shading_mode \u53EF\u9009 flat\u3001standard\u3001fullbright\u3001reflective`);
          if (s.stretch && (s.stretch.length !== 3 || !s.stretch.every?.(Number.isFinite))) throw Error(`items[${i}].stretch \u9700\u586B\u4E09\u4E2A\u6709\u9650\u6570\u503C [x,y,z]`);
          let cube3;
          if (s.id) cube3 = find2(Cube.all, s.id, `items[${i}].id`);
          else {
            if (s.from?.length !== 3 || s.to?.length !== 3) throw Error(`items[${i}] \u65B0\u5EFA\u5E73\u9762\u9700\u4F20 from \u548C to\uFF0C\u5747\u4E3A [x,y,z]`);
            if (s.to.filter((x, j) => x === s.from[j]).length !== 1) throw Error(`items[${i}] \u5EFA\u5E73\u9762\u65F6 from \u548C to \u987B\u6070\u597D\u6709\u4E00\u4E2A\u8F74\u5750\u6807\u76F8\u540C`);
            cube3 = new Cube({ name: s.name, from: s.from, to: s.to, autouv: 1 });
            aspects.elements.push(cube3);
            if (s.group) cube3.addTo(find2(Group.all, s.group, `items[${i}].group`));
            cube3.init();
          }
          for (const key of ["stretch", "shading_mode", "double_sided"]) if (s[key] !== void 0) cube3[key] = s[key];
        }
        for (const [id2, value] of Object.entries(pieces)) find2(Group.all, id2, "pieces \u7684\u7EC4\u540D").is_piece = !!value;
        if (a && loop !== void 0) {
          if (!["loop", "once", "hold"].includes(loop)) throw Error("loop \u53EF\u9009 loop\u3001once\u3001hold");
          a.loop = loop;
        }
        for (const [i, k] of visibility.entries()) {
          if (!a) throw Error("\u5199\u5165 visibility \u9700\u7528 clip \u6307\u5B9A\u52A8\u753B\u540D\u79F0\u6216 UUID");
          const track = a.getBoneAnimator(find2(Group.all, k.bone, `visibility[${i}].bone`));
          if (!Number.isFinite(k.time) || k.time < 0) throw Error(`visibility[${i}].time \u987B\u4E3A\u975E\u8D1F\u6709\u9650\u79D2\u6570`);
          if (track.visibility.some((v) => v.time === k.time)) throw Error(`\u9AA8\u9ABC\u300C${k.bone}\u300D\u5728 ${k.time} \u79D2\u5DF2\u6709\u53EF\u89C1\u6027\u5173\u952E\u5E27\uFF0C\u8BF7\u8C03\u6574 visibility[${i}].time`);
          track.addKeyframe({ time: k.time, channel: "visibility", data_points: [{ visibility: !!k.visible }] });
        }
        return read2();
      });
    });
    add4("gecko", "\u8BFB\u5199 GeckoLib \u7684 mod\u3001object\u3001type\uFF08Entity/Block/Item/Armor/Object\uFF09\uFF0C\u6821\u9A8C\u9AA8\u9ABC\u540D\u3002", ({ mod, object: object4, type }) => {
      if (Format.id !== "geckolib_model") throw Error("\u8BF7\u5207\u6362\u5230 geckolib_model \u683C\u5F0F\u7684 GeckoLib \u5DE5\u7A0B");
      if (mod != null && !/^[a-z0-9_.-]+$/.test(mod)) throw Error("mod \u547D\u540D\u7A7A\u95F4\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u53EA\u80FD\u7528 a-z\u30010-9\u3001_\u3001.\u3001-");
      if (object4 != null && !/^[a-z0-9_./-]+$/.test(object4)) throw Error("object \u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u53EA\u80FD\u7528 a-z\u30010-9\u3001_\u3001.\u3001/\u3001-");
      if (type != null && !["Entity", "Block", "Item", "Armor", "Object"].includes(type)) throw Error("type \u53EF\u9009 Entity\u3001Block\u3001Item\u3001Armor\u3001Object\uFF0C\u533A\u5206\u5927\u5C0F\u5199");
      const values = { geckolib_modid: mod, model_identifier: object4, geckolib_model_type: type };
      const names2 = Group.all.map((g) => g.name);
      const result = () => info2({ mod: Project.geckolib_modid, object: Project.model_identifier, type: Project.geckolib_model_type, invalid: names2.filter((n, i) => !/^[-a-zA-Z0-9_.]+$/.test(n) || names2.indexOf(n) !== i) });
      if (Object.values(values).every((v) => v == null)) return result();
      return change2({ settings: true }, "GeckoLib settings", () => {
        for (const [key, value] of Object.entries(values)) if (value != null) Project[key] = value;
        return result();
      });
    });
    add4("layers", "\u8D34\u56FE id \u67E5\u56FE\u5C42\uFF0Citems:[{id?,name?,opacity?,visible?,fill?,remove?}] \u7F16\u8F91\u3002", ({ id: id2, items }) => {
      const t = find2(Texture.all, id2, "id");
      const list4 = () => info2(t.layers.map((l) => [l.name, l.uuid, l.opacity, l.visible]));
      if (!items) return list4();
      return change2({ textures: [t], bitmap: true }, "Layers", () => {
        if (!t.layers_enabled) t.activateLayers(false);
        for (const [i, s] of items.entries()) {
          const layer2 = s.id ? find2(t.layers, s.id, `items[${i}].id`) : new TextureLayer({ name: s.name }, t);
          if (!s.id) {
            layer2.setSize(t.width, t.height);
            layer2.addForEditing();
          }
          if (s.remove) {
            if (t.layers.length === 1) throw Error(`items[${i}].remove \u4E0D\u80FD\u5220\u9664\u6700\u540E\u4E00\u5C42`);
            layer2.remove(false);
            continue;
          }
          for (const k of ["name", "opacity", "visible", "blend_mode", "offset"]) if (s[k] !== void 0) layer2[k] = s[k];
          if (s.fill) {
            layer2.ctx.fillStyle = s.fill;
            layer2.ctx.fillRect(0, 0, t.width, t.height);
          }
        }
        t.updateLayerChanges(true);
        return list4();
      });
    });
    add4("effect", "\u67E5 clip \u7C92\u5B50\u5E27\uFF1B\u4F20 items:[{time,effect,locator?,script?}] \u8FFD\u52A0\u3002", ({ clip, items }) => {
      const a = find2(Project.animations, clip, "clip");
      if (!items) return info2((a.animators.effects?.particle ?? []).map((k) => [k.time, k.data_points.map((p) => [p.effect, p.locator, p.script])]));
      return change2({ animations: [a] }, "Add effects", () => {
        const fx = a.animators.effects ??= new EffectAnimator(a);
        const groups = /* @__PURE__ */ new Map();
        for (const [i, { time, effect, locator, script }] of items.entries()) {
          if (!Number.isFinite(time) || time < 0) throw Error(`items[${i}].time \u987B\u4E3A\u975E\u8D1F\u6709\u9650\u79D2\u6570`);
          if (!effect) throw Error(`items[${i}].effect \u9700\u586B\u5199\u7C92\u5B50\u7279\u6548\u540D`);
          if (fx.particle.some((k) => Math.abs(k.time - time) < 1e-6)) throw Error(`items[${i}].time\uFF08${time} \u79D2\uFF09\u4E0E\u5DF2\u6709\u7C92\u5B50\u5173\u952E\u5E27\u51B2\u7A81\uFF0C\u8BF7\u81F3\u5C11\u95F4\u9694 0.000001 \u79D2`);
          if (!groups.has(time)) groups.set(time, []);
          groups.get(time).push({ effect, locator, script });
        }
        for (const [time, data_points] of groups) fx.addKeyframe({ time, channel: "particle", data_points });
        return info2(groups.size);
      });
    });
    add4("particle", "\u7C92\u5B50 JSON\uFF1Aidentifier\u3001preset\uFF08spark/smoke/snow\uFF09\u3001color\u3001count\u3001speed\u3001life\u3001components\u3002\u5355\u72EC\u5BFC\u51FA\u7528 output \u6216 pack\uFF08\u65B0\u76EE\u5F55\uFF0C\u53EF\u9644 texture PNG\uFF09\u3002", ({ identifier, preset = "spark", color: color2, count = 6, speed, life, components }) => {
      if (!/^[a-z0-9_.-]+:[a-z0-9_./-]+$/.test(identifier ?? "")) throw Error("identifier \u9700\u4E3A namespace:id\uFF0C\u4F8B\u5982 demo:spark\uFF1B\u4E24\u6BB5\u53EF\u7528 a-z\u30010-9\u3001_\u3001.\u3001-\uFF0Cid \u8FD8\u53EF\u7528 /");
      const smoke = preset === "smoke", snow = preset === "snow";
      const definitions = {
        "minecraft:emitter_rate_instant": { num_particles: count },
        "minecraft:emitter_lifetime_once": { active_time: 0.1 },
        "minecraft:emitter_shape_point": { direction: snow ? [0, -1, 0] : [0, 1, 0] },
        "minecraft:particle_lifetime_expression": { max_lifetime: life ?? (smoke ? 2 : 1) },
        "minecraft:particle_initial_speed": speed ?? (smoke ? 0.6 : 1),
        "minecraft:particle_motion_dynamic": { linear_acceleration: [0, smoke ? 0.2 : -0.6, 0] },
        "minecraft:particle_appearance_billboard": { size: [0.08, 0.08], facing_camera_mode: "rotate_xyz", uv: { texture_width: 128, texture_height: 128, uv: [0, 0], uv_size: [8, 8] } },
        "minecraft:particle_appearance_tinting": { color: color2 ?? (smoke ? "#aaaaaa" : snow ? "#ddffff" : "#ffc66d") },
        ...components
      };
      const data = { format_version: "1.10.0", particle_effect: { description: { identifier, basic_render_parameters: { material: "particles_alpha", texture: "textures/particle/particles" } }, components: definitions } };
      return { text: JSON.stringify(data), file: JSON.stringify(data, null, 2) };
    });
    add4("rig", rigHelp, editRig);
    add4("weights", "\u67E5 mesh \u6743\u91CD\uFF1B\u5199\u5165 items:[{bone,vertices:{\u9876\u70B9\u952E:\u6743\u91CD},clear?}]\uFF0Cclear \u5148\u6E05\u96F6\u3002", ({ mesh, items }) => {
      const m = find2(Mesh.all, mesh, "mesh"), keys = Object.keys(m.vertices);
      const bones = Outliner.elements.filter((e) => typeof e.getVertexWeight === "function" && e.getArmature() === m.parent);
      if (!items) return info2(bones.map((b) => [b.name, Object.fromEntries(keys.map((k) => [k, b.getVertexWeight(m, k)]).filter(([, v]) => v))]));
      return change2({ elements: bones }, "Set weights", () => {
        for (const [i, { bone, vertices, clear }] of items.entries()) {
          const b = find2(bones, bone, `items[${i}].bone`);
          if (clear) for (const k of keys) b.setVertexWeight(m, k, 0);
          for (const [k, v] of Object.entries(vertices ?? {})) {
            if (!Object.hasOwn(m.vertices, k)) throw Error(`\u7F51\u683C\u300C${mesh}\u300D\u65E0\u9876\u70B9 items[${i}].vertices.${k}\uFF0C\u7528 mesh_data \u67E5\u8BE2\u9876\u70B9\u952E`);
            if (!Number.isFinite(v) || v < 0 || v > 1) throw Error(`items[${i}].vertices.${k} \u7684\u6743\u91CD\u987B\u4E3A 0 \u5230 1 \u7684\u6570\u503C`);
            b.setVertexWeight(m, k, v);
          }
        }
        return info2(items.length);
      });
    });
    add4("material", "\u6750\u8D28\u7EC4\uFF1Aname \u65B0\u5EFA\uFF0Cid \u67E5\u6539\u3002channels \u6309 color/normal/height/mer \u7ED1\u7EB9\u7406\uFF0Cnull \u89E3\u7ED1\uFF1Bconfig \u8BBE\u7EDF\u4E00\u503C\u3002", ({ name, id: id2, channels: channels4, config, material = true }) => {
      const groups = TextureGroup.all;
      if (!id2 && !name) return info2(groups.map((g2) => [g2.name, g2.uuid, g2.is_material]));
      const g = id2 ? find2(groups, id2, "id") : new TextureGroup({ name, is_material: material });
      const result = () => info2({ name: g.name, id: g.uuid, channels: g.getTextures().map((t) => [t.pbr_channel, t.name]), config: g.is_material ? g.material_config.compileForBedrock() : void 0 });
      if (id2 && !channels4 && !config) return result();
      const aspects = { textures: [...Texture.all], texture_groups: id2 ? [g] : [] };
      return change2(aspects, "Configure material", () => {
        if (!id2) {
          g.add(false);
          aspects.texture_groups.push(g);
        }
        for (const [ch, key] of Object.entries(channels4 ?? {})) {
          if (!["color", "normal", "height", "mer"].includes(ch)) throw Error(`channels.${ch} \u4E0D\u53D7\u652F\u6301\uFF0C\u901A\u9053\u53EF\u9009 color\u3001normal\u3001height\u3001mer`);
          for (const t of g.getTextures()) if (t.pbr_channel === ch) t.group = "";
          if (key) {
            const t = find2(Texture.all, key, `channels.${ch}`);
            t.group = g.uuid;
            t.pbr_channel = ch;
          }
        }
        const assigned = g.getTextures().map((t) => t.pbr_channel);
        if (assigned.includes("normal") && assigned.includes("height")) throw Error("channels.normal \u4E0E channels.height \u4E92\u65A5\uFF0C\u8BF7\u5C06\u5176\u4E2D\u4E00\u4E2A\u8BBE\u4E3A null \u89E3\u7ED1");
        if (config) g.material_config.extend(config);
        g.material_config.saved = false;
        g.updateMaterial?.();
        return result();
      });
    });
    add4("display", "\u8BFB\u5199\u5C55\u793A\u4F4D slots:{\u4F4D\u7F6E:{rotation,translation,scale,mirror}}\u3002", ({ slots }) => {
      const read2 = () => info2(Object.fromEntries(Object.entries(Project.display_settings ?? {}).map(([k, s]) => [k, s.export?.() ?? s.getUndoCopy?.()])));
      if (!slots) return read2();
      const ids2 = Object.keys(slots);
      if (!Format.display_mode) throw Error("\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301 slots\uFF0C\u8BF7\u6539\u7528\u6709\u5C55\u793A\u6A21\u5F0F\u7684\u5DE5\u7A0B");
      const invalid = ids2.find((id2) => !/^(gui|head|ground|fixed|(?:first|third)person_(?:right|left)hand)$/.test(id2));
      if (invalid !== void 0) throw Error(`slots \u4E0D\u652F\u6301\u300C${invalid}\u300D\uFF0C\u53EF\u9009 gui\u3001head\u3001ground\u3001fixed\u3001firstperson_righthand\u3001firstperson_lefthand\u3001thirdperson_righthand\u3001thirdperson_lefthand`);
      return change2({ display_slots: ids2 }, "Display transforms", () => {
        for (const id2 of ids2) (Project.display_settings[id2] ??= new DisplaySlot(id2)).extend(slots[id2]);
        if (Modes.display) DisplayMode.updateDisplayBase();
        return read2();
      });
    });
    add4("keys", "\u67E5\u5173\u952E\u5E27 clip/bone/channel/range:[\u8D77,\u6B62]\uFF1Breverse\u3001shift \u79D2\u3001scale\u3001easing\u3001easingArgs\u3001remove\u3002", ({ clip, bone, channel, range = [0, Infinity], reverse, shift: shift2, scale: scale2, easing, easingArgs, remove }) => {
      const a = find2(Project.animations, clip, "clip");
      const keys = Object.values(a.animators).filter((t) => !bone || t.name === bone || t.uuid === bone).flatMap((t) => t.keyframes || []).filter((k) => (!channel || channel === k.channel) && k.time >= range[0] && k.time <= range[1]);
      if (!(reverse || shift2 || scale2 !== void 0 || easing || remove)) return info2(keys.map((k) => [k.uuid, k.time, k.channel, k.easing || k.interpolation]));
      if (!keys.length) throw Error(`clip\u300C${clip}\u300D\u6CA1\u6709\u5339\u914D\u7684\u5173\u952E\u5E27\uFF0C\u8BF7\u8C03\u6574 bone\u3001channel \u6216 range\uFF08\u79D2\uFF09`);
      const end = Number.isFinite(range[1]) ? range[1] : a.length;
      const times = new Map(keys.map((k) => [k, (reverse ? end + range[0] - k.time : k.time) + (shift2 ?? 0)]));
      for (const [key, time] of times) {
        if (!Number.isFinite(time) || time < 0) throw Error("\u7F16\u8F91\u540E\u7684\u65F6\u95F4\u987B\u4E3A\u975E\u8D1F\u6709\u9650\u79D2\u6570\uFF0C\u8BF7\u8C03\u6574 range \u6216 shift");
        if (key.animator[key.channel].some((k) => k !== key && Math.abs((times.get(k) ?? k.time) - time) < 1e-6)) throw Error(`${key.animator.name}/${key.channel} \u7684\u5173\u952E\u5E27\u5728 ${time} \u79D2\u5904\u51B2\u7A81\uFF0C\u8BF7\u8C03\u6574 range \u6216 shift\uFF0C\u81F3\u5C11\u95F4\u9694 0.000001 \u79D2`);
      }
      return change2({ keyframes: keys.slice() }, "Edit curves", () => {
        for (const [key, time] of times) {
          if (remove) {
            key.remove();
            continue;
          }
          key.time = time;
          if (easing) {
            key.easing = easing;
            key.easingArgs = easingArgs ?? [];
          }
          if (scale2 !== void 0) {
            for (const p of key.data_points) for (const axis2 of ["x", "y", "z"]) if (Number.isFinite(+p[axis2])) p[axis2] = String(+p[axis2] * scale2);
          }
        }
        return info2(keys.length);
      });
    });
    add4("bounds", "\u67E5\u65B9\u76D2\u4E16\u754C\u5305\u56F4\u76D2\uFF0Climit:[x,y,z] \u7B5B\u9009\u5C3A\u5BF8\u8D85\u9650\u9879\u3002", ({ limit }) => {
      const results = [];
      for (const c of Cube.all) {
        c.mesh.updateWorldMatrix(true, false);
        const box2 = new THREE.Box3(), point4 = new THREE.Vector3(), positions = c.mesh.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) box2.expandByPoint(point4.fromBufferAttribute(positions, i).applyMatrix4(c.mesh.matrixWorld));
        const size2 = box2.getSize(new THREE.Vector3()).toArray();
        if (!limit || size2.some((v, i) => v > limit[i])) results.push([c.name, box2.min.toArray(), box2.max.toArray(), size2]);
      }
      return info2(results);
    });
    add4("fps", "\u6D4B\u5E27\u7387\uFF0Cms:100\u20133000\u3002", async ({ ms = 500 }) => {
      if (!Number.isFinite(ms) || ms < 100 || ms > 3e3) throw Error("ms \u987B\u4E3A 100 \u5230 3000 \u4E4B\u95F4\u7684\u6570\u503C\uFF0C\u5355\u4F4D\u6BEB\u79D2");
      const start = performance.now();
      let frames2 = 0;
      await new Promise((resolve6) => {
        const tick = () => {
          frames2++;
          if (performance.now() - start < ms) requestAnimationFrame(tick);
          else resolve6();
        };
        requestAnimationFrame(tick);
        setTimeout(resolve6, ms + 250);
      });
      return info2({ frames: frames2, fps: Math.round(frames2 * 1e3 / (performance.now() - start)) });
    });
  }

  // desktop/geometry.js
  function registerGeometry({ add: add4, change: change2, find: find2, info: info2, ops: ops2 }) {
    add4("ring", "\u7F51\u683C id \u56DB\u8FB9\u9762\u73AF\u5207\uFF0Cedge:[\u9876\u70B9\u952E,\u9876\u70B9\u952E]\uFF0Ccount \u6B21\u3002", ({ id: id2, edge, count = 1 }) => {
      const mesh = find2(Mesh.all, id2, "id");
      if (mesh.locked) throw Error(`\u7F51\u683C id\u300C${id2}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!Number.isInteger(count) || count < 1 || count > 64) throw Error("count \u987B\u4E3A 1 \u5230 64 \u7684\u6574\u6570");
      if (edge?.length !== 2) throw Error('edge \u9700\u4F20\u56DB\u8FB9\u9762\u540C\u4E00\u6761\u8FB9\u7684\u4E24\u4E2A\u9876\u70B9\u952E\uFF0C\u5982 ["a","b"]');
      return change2({ elements: [mesh] }, "Loop cut", () => info2(cutRing(mesh, edge, count)));
    });
    add4("slice", "\u6309\u5C40\u90E8 cuts:{x:[0,8],y:[4]} \u6216 grid:16 \u5207\u5272\u65B9\u76D2 ids\uFF0C\u4FDD\u7559\u5916\u4FA7 UV\u3002", ({ ids: ids2, cuts = {}, grid }) => {
      if (Format.box_uv && !Format.optional_box_uv) throw Error("\u5F53\u524D\u683C\u5F0F\u4EC5\u652F\u6301\u76D2\u5F0F UV\uFF0C\u5207\u5272\u9700\u8981\u652F\u6301\u9010\u9762 UV \u7684\u683C\u5F0F");
      const originals = ids2.map((id2, i) => find2(Cube.all, id2, `ids[${i}]`));
      if (new Set(originals).size !== ids2.length) throw Error("ids \u591A\u6B21\u6307\u5411\u540C\u4E00\u65B9\u76D2\uFF0C\u8BF7\u4EC5\u4FDD\u7559\u4E00\u4E2A\u540D\u79F0\u6216 UUID");
      for (const [i, c] of originals.entries()) {
        if (c.locked) throw Error(`ids[${i}] \u65B9\u76D2\u300C${c.name}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
        if (c.inflate) throw Error(`ids[${i}] \u65B9\u76D2\u300C${c.name}\u300D\u9700\u5148\u5C06 inflate \u8BBE\u4E3A 0`);
      }
      const plans2 = originals.map((c) => splitBox(c, cuts, grid));
      const aspects = { elements: originals.slice(), outliner: true };
      return change2(aspects, "Slice cubes", () => {
        const ids3 = [];
        originals.forEach((c, i) => {
          const parts = plans2[i];
          if (parts.length === 1) return;
          const template = c.getSaveCopy();
          delete template.uuid;
          parts.forEach(({ from, to, faces: faces2 }, j) => {
            const part = j ? new Cube({ ...template, name: `${template.name}_${j}` }) : c;
            part.box_uv = false;
            part.autouv = 0;
            part.from = from;
            part.to = to;
            for (const [key, f] of Object.entries(faces2)) {
              part.faces[key].uv = f.uv;
              if (f.inside) part.faces[key].texture = null;
            }
            if (j) {
              aspects.elements.push(part);
              part.addTo(c.parent).init();
            }
            part.preview_controller.updateGeometry(part);
            part.preview_controller.updateUV(part);
            ids3.push(part.uuid);
          });
        });
        return info2(ids3);
      });
    });
    add4("geometry", "\u5BFC\u5165 Bedrock \u51E0\u4F55 JSON data \u7684\u9AA8\u9ABC\u3001\u65B9\u76D2\u548C UV\uFF0Cindex \u9ED8\u8BA4 0\u3002", ({ data, index: index2 = 0 }) => {
      const model = data?.["minecraft:geometry"]?.[index2];
      if (!model) throw Error(`\u672A\u627E\u5230 data["minecraft:geometry"][${index2}]\uFF0C\u8BF7\u4F20\u5165 Bedrock \u51E0\u4F55 JSON\uFF0Cindex \u4ECE 0 \u5F00\u59CB`);
      if (!model.bones?.length) throw Error(`data["minecraft:geometry"][${index2}].bones \u9700\u5305\u542B\u81F3\u5C11\u4E00\u6839\u9AA8\u9ABC`);
      const groups = [], cubes = [], remaining = new Set(model.bones);
      const point4 = ([x, y, z]) => [-x, y, z];
      while (remaining.size) {
        const bone = [...remaining].find((b) => !b.parent || groups.some((g) => g.name === b.parent));
        if (!bone) {
          const names2 = new Set(model.bones.map((b) => b.name));
          const missing = [...remaining].find((b) => !names2.has(b.parent));
          if (missing) throw Error(`\u9AA8\u9ABC\u300C${missing.name}\u300D\u7684 parent\u300C${missing.parent}\u300D\u4E0D\u5B58\u5728\uFF0C\u9700\u6307\u5411 bones \u4E2D\u7684\u9AA8\u9ABC\u6216\u7559\u7A7A`);
          throw Error("bones \u7684 parent \u5F15\u7528\u6210\u73AF\uFF0C\u9700\u65AD\u5F00\u5FAA\u73AF\u5E76\u6307\u5411\u6839\u9AA8\u9ABC");
        }
        groups.push({ name: bone.name, parent: bone.parent, origin: point4(bone.pivot ?? [0, 0, 0]), rotation: bone.rotation?.map((v, i) => i === 2 ? v : -v) });
        for (const c of bone.cubes ?? []) {
          const from = point4(c.origin);
          from[0] -= c.size[0];
          const s = { name: `${bone.name}_${cubes.length}`, from, to: from.map((v, i) => v + c.size[i]), group: bone.name, origin: c.pivot && point4(c.pivot), rotation: c.rotation?.map((v, i) => i === 2 ? v : -v) };
          if (Array.isArray(c.uv)) s.uv = c.uv;
          else if (c.uv) s.faces = Object.fromEntries(Object.entries(c.uv).map(([k, f]) => [k, { uv: [...f.uv, ...f.uv.map((x, i) => x + f.uv_size[i])] }]));
          cubes.push(s);
        }
        remaining.delete(bone);
      }
      return ops2.edit.run({ groups, cubes });
    });
    add4("solids", "\u7F51\u683C items\uFF1Aname\u3001kind\uFF08sphere/cylinder/icosahedron/octahedron/dodecahedron\uFF09\u3001origin\u3001radius\u3001height\u3001segments\u3001detail\u3001group\u3001texture\u3002", ({ items }) => {
      const models = items.map((s, i) => {
        const { radius: radius2 = 1, height = 2, segments = 12, detail = 0 } = s;
        if (!Number.isInteger(segments) || segments < 3 || segments > 128) throw Error(`items[${i}].segments \u987B\u4E3A 3 \u5230 128 \u7684\u6574\u6570`);
        if (!Number.isInteger(detail) || detail < 0 || detail > 6) throw Error(`items[${i}].detail \u987B\u4E3A 0 \u5230 6 \u7684\u6574\u6570`);
        if (!(radius2 > 0)) throw Error(`items[${i}].radius \u987B\u5927\u4E8E 0`);
        if (!(height > 0)) throw Error(`items[${i}].height \u987B\u5927\u4E8E 0`);
        const shapes = { sphere: () => new THREE.SphereGeometry(radius2, segments, Math.max(2, Math.floor(segments / 2))), cylinder: () => new THREE.CylinderGeometry(radius2, radius2, height, segments, 1, !!s.open), icosahedron: () => new THREE.IcosahedronGeometry(radius2, detail), octahedron: () => new THREE.OctahedronGeometry(radius2, detail), dodecahedron: () => new THREE.DodecahedronGeometry(radius2, detail) };
        if (!Object.hasOwn(shapes, s.kind)) throw Error(`items[${i}].kind \u53EF\u9009 ${Object.keys(shapes).join("\u3001")}`);
        const geo = shapes[s.kind](), vertices = [], faces2 = [], indices = /* @__PURE__ */ new Map(), pos = geo.attributes.position;
        const count = geo.index?.count ?? pos.count;
        for (let i2 = 0; i2 < count; i2 += 3) {
          const face2 = [];
          for (let j = i2; j < i2 + 3; j++) {
            const p = geo.index?.getX(j) ?? j;
            const v = [pos.getX(p), pos.getY(p), pos.getZ(p)].map((n) => +n.toFixed(6)), key = v.join(",");
            if (!indices.has(key)) indices.set(key, vertices.push(v) - 1);
            face2.push(indices.get(key));
          }
          if (new Set(face2).size === 3) faces2.push(face2);
        }
        geo.dispose();
        return { ...s, vertices, faces: faces2 };
      });
      return ops2.mesh.run({ items: models });
    });
    add4("mesh_select", "\u9009\u62E9\u7F51\u683C id \u7684 vertices\u3001edges\uFF08\u9876\u70B9\u952E\u5BF9\uFF09\u6216 faces\uFF0C\u5747\u4F20\u952E\u6570\u7EC4\u3002", ({ id: id2, vertices = [], edges: edges2 = [], faces: faces2 = [] }) => {
      const m = find2(Mesh.all, id2, "id");
      const edgeKeys = edges2.flat(), keys = /* @__PURE__ */ new Set([...vertices, ...edgeKeys, ...faces2.flatMap((k) => m.faces[k]?.vertices ?? [null])]);
      for (const k of keys) if (!Object.hasOwn(m.vertices, k)) {
        const field2 = vertices.includes(k) ? "vertices" : edgeKeys.includes(k) ? "edges" : "faces";
        if (field2 === "faces" && k === null) throw Error(`faces \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9762\u300C${faces2.find((f) => !m.faces[f]?.vertices)}\u300D\uFF0C\u8BF7\u7528 mesh_data \u67E5\u8BE2\u9762\u952E`);
        throw Error(`${field2} \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9876\u70B9\u300C${k}\u300D\uFF0C\u8BF7\u7528 mesh_data \u67E5\u8BE2\u9876\u70B9\u952E`);
      }
      unselectAll();
      m.select();
      m.getSelectedVertices(true).replace([...keys]);
      m.getSelectedEdges(true).replace(edges2);
      m.getSelectedFaces(true).replace(faces2);
      updateSelection();
      return info2([keys.size, edges2.length, faces2.length]);
    }, true);
    add4("topology", "\u7F51\u683C id\uFF0Cfaces \u9ED8\u8BA4\u5168\u90E8\u3002op:delete\u3001extrude(offset)\u3001subdivide\u3001flip\u3001add(polygons)\u3001merge(vertices)\u3001uv(axes)\u3001rotate_uv(degrees)\u3002", ({ id: id2, op, faces: faces2, offset = [0, 1, 0], polygons, vertices, axes: axes9 = [0, 1], degrees: degrees2 = 90 }) => {
      const m = find2(Mesh.all, id2, "id"), chosen = faces2 ?? Object.keys(m.faces);
      if (m.locked) throw Error(`\u7F51\u683C id\u300C${id2}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!Array.isArray(chosen)) throw Error("faces \u9700\u4F20\u9762\u952E\u6570\u7EC4\uFF0C\u7701\u7565\u8868\u793A\u5168\u90E8\u9762");
      const missing = chosen.findIndex((k) => !Object.hasOwn(m.faces, k));
      if (missing !== -1) throw Error(`faces[${missing}] \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9762\u300C${chosen[missing]}\u300D\uFF0C\u7528 mesh_data \u67E5\u8BE2\u9762\u952E`);
      const check12 = (vs) => {
        const field2 = op === "add" ? "polygons" : "vertices";
        if (!Array.isArray(vs) || !vs.length) throw Error(`${field2} \u9700\u4F20\u975E\u7A7A\u9876\u70B9\u952E\u6570\u7EC4`);
        const missing2 = vs.findIndex((v) => !Object.hasOwn(m.vertices, v));
        if (missing2 !== -1) throw Error(`${field2} \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9876\u70B9\u300C${vs[missing2]}\u300D\uFF0C\u7528 mesh_data \u67E5\u8BE2\u9876\u70B9\u952E`);
      };
      const mean = (points2) => points2[0].map((_, i) => points2.reduce((sum, p) => sum + p[i], 0) / points2.length);
      const put = (vs, uv = {}, texture = false) => {
        check12(vs);
        const field2 = op === "add" ? "polygons \u7684\u6BCF\u4E00\u9879" : "\u65B0\u9762";
        if (![3, 4].includes(vs.length)) throw Error(`${field2} \u9700\u8981 3 \u6216 4 \u4E2A\u9876\u70B9\u952E`);
        if (new Set(vs).size !== vs.length) throw Error(`${field2} \u7684\u9876\u70B9\u952E\u4E0D\u80FD\u91CD\u590D`);
        m.addFaces(new MeshFace(m, { vertices: vs, uv, texture }));
      };
      const vertex = (p) => m.addVertices(p)[0];
      return change2({ elements: [m] }, "Topology", () => {
        const split = /* @__PURE__ */ new Map(), shifted = /* @__PURE__ */ new Map(), walls = /* @__PURE__ */ new Map();
        if (op === "merge") {
          check12(vertices);
          const dst = vertices[0];
          m.vertices[dst] = mean(vertices.map((k) => m.vertices[k]));
          for (const [id3, f] of Object.entries(m.faces)) {
            if (!f.vertices.some((v) => vertices.includes(v))) continue;
            for (const k of vertices.slice(1)) if (f.uv[k]) {
              f.uv[dst] ??= f.uv[k];
              delete f.uv[k];
            }
            f.vertices = [...new Set(f.vertices.map((k) => vertices.includes(k) ? dst : k))];
            if (f.vertices.length < 3) delete m.faces[id3];
          }
          for (const k of vertices.slice(1)) delete m.vertices[k];
        } else if (op === "add") polygons.forEach((vs) => put(vs));
        else for (const k of chosen) {
          const f = m.faces[k], vs = f.getSortedVertices(), n = vs.length;
          if (op === "delete") {
            delete m.faces[k];
            continue;
          }
          if (op === "flip") {
            f.invert();
            continue;
          }
          if (op === "uv") {
            for (const v of vs) f.uv[v] = axes9.map((i) => m.vertices[v][i]);
            continue;
          }
          if (op === "rotate_uv") {
            const [cx, cy] = mean(vs.map((v) => f.uv[v])), angle = degrees2 * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
            for (const v of vs) {
              const x = f.uv[v][0] - cx, y = f.uv[v][1] - cy;
              f.uv[v] = [cx + x * c - y * s, cy + x * s + y * c];
            }
            continue;
          }
          if (n < 3) throw Error(`faces \u4E2D\u7684\u9762\u300C${k}\u300D\u53EA\u6709 ${n} \u4E2A\u9876\u70B9\uFF0C\u8BF7\u9009\u62E9\u81F3\u5C11\u6709 3 \u4E2A\u9876\u70B9\u7684\u9762`);
          const center = op === "subdivide" ? vertex(mean(vs.map((v) => m.vertices[v]))) : null;
          const mids = [];
          for (let i = 0; i < n; i++) {
            const a = vs[i], b = vs[(i + 1) % n], edge = [a, b].sort().join(":");
            if (op === "subdivide") {
              if (!split.has(edge)) split.set(edge, vertex(mean([m.vertices[a], m.vertices[b]])));
              mids.push(split.get(edge));
            } else if (op === "extrude") {
              if (!shifted.has(a)) shifted.set(a, vertex(m.vertices[a].map((x, j) => x + offset[j])));
              if (walls.has(edge)) walls.delete(edge);
              else walls.set(edge, [a, b, f.texture]);
            } else throw Error("op \u53EF\u9009 delete\u3001extrude\u3001subdivide\u3001flip\u3001add\u3001merge\u3001uv\u3001rotate_uv");
          }
          if (center) {
            const midUV = vs.map((v, i) => mean([f.uv[v], f.uv[vs[(i + 1) % n]]]));
            const centerUV = mean(vs.map((v) => f.uv[v]));
            vs.forEach((v, i) => {
              const prev = (i + n - 1) % n;
              put([v, mids[i], center, mids[prev]], { [v]: f.uv[v], [mids[i]]: midUV[i], [center]: centerUV, [mids[prev]]: midUV[prev] }, f.texture);
            });
          } else put(vs.map((v) => shifted.get(v)), Object.fromEntries(vs.map((v) => [shifted.get(v), f.uv[v]])), f.texture);
          delete m.faces[k];
        }
        for (const [a, b, texture] of walls.values()) put([a, b, shifted.get(b), shifted.get(a)], {}, texture);
        return info2({ vertices: Object.keys(m.vertices).length, faces: Object.keys(m.faces).length });
      });
    });
  }
  function cutRing(mesh, edge, count) {
    const signature = (a, b) => [a, b].sort().join(":");
    const adjacency = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set(), points2 = /* @__PURE__ */ new Map(), queue = [edge];
    for (const [key, face2] of Object.entries(mesh.faces)) {
      const vs = face2.getSortedVertices();
      if (vs.length !== 4) continue;
      for (let i = 0; i < 4; i++) {
        const v = [...vs.slice(i), ...vs.slice(0, i)], id2 = signature(v[0], v[1]);
        if (!adjacency.has(id2)) adjacency.set(id2, []);
        adjacency.get(id2).push({ key, face: face2, v });
      }
    }
    const sample2 = (a, b) => Array.from({ length: count + 2 }, (_, i) => a.map((x, d) => x + (b[d] - x) * i / (count + 1)));
    function divide(a, b) {
      const id2 = signature(a, b);
      if (!points2.has(id2)) points2.set(id2, [a, ...mesh.addVertices(...sample2(mesh.vertices[a], mesh.vertices[b]).slice(1, -1)), b]);
      const row = points2.get(id2);
      return row[0] === a ? row : row.slice().reverse();
    }
    while (queue.length) {
      const current = queue.pop();
      for (const { key, face: face2, v: [a, b, c, d] } of adjacency.get(signature(...current)) ?? []) {
        if (seen.has(key)) continue;
        seen.add(key);
        queue.push([d, c]);
        const row = divide(a, b), opp = divide(d, c), uv1 = sample2(face2.uv[a], face2.uv[b]), uv2 = sample2(face2.uv[d], face2.uv[c]);
        for (let j = 0; j <= count; j++) {
          const vertices = [row[j], row[j + 1], opp[j + 1], opp[j]];
          const uv = { [row[j]]: uv1[j], [row[j + 1]]: uv1[j + 1], [opp[j + 1]]: uv2[j + 1], [opp[j]]: uv2[j] };
          mesh.addFaces(new MeshFace(mesh, { vertices, uv, texture: face2.texture }));
        }
        delete mesh.faces[key];
      }
    }
    if (!seen.size) throw Error("edge \u4E0D\u5728\u56DB\u8FB9\u9762\u4E0A\uFF0C\u8BF7\u7528 mesh_data \u9009\u53D6\u540C\u4E00\u56DB\u8FB9\u9762\u7684\u4E24\u4E2A\u76F8\u90BB\u9876\u70B9\u952E");
    return { cut: seen.size, added: points2.size * count };
  }
  function splitBox(c, cuts = {}, grid) {
    if (grid !== void 0 && (!Number.isFinite(grid) || grid <= 0)) throw Error("grid \u987B\u4E3A\u5927\u4E8E 0 \u7684\u6709\u9650\u6570\u503C");
    const axes9 = ["x", "y", "z"].map((axis2, i) => {
      const start = c.from[i], end = c.to[i], p = cuts[axis2]?.slice() ?? [];
      if (!(end > start)) throw Error(`${c.name ?? "\u65B9\u76D2"} \u7684 ${axis2} \u8F74\u539A\u5EA6\u987B\u4E3A\u6B63\uFF0C\u5373 to[${i}] > from[${i}]`);
      if (grid) {
        if ((end - start) / grid > 1024) throw Error(`${axis2} \u8F74\u5207\u5272\u8FC7\u5BC6\uFF0C\u8BF7\u589E\u5927 grid\uFF0C\u4F7F\u8F74\u957F\u4E0E grid \u7684\u6BD4\u503C\u4E0D\u8D85\u8FC7 1024`);
        const offset = i === 1 ? 0 : grid / 2;
        for (let k = 1; k <= Math.ceil((end - start) / grid); k++) p.push((Math.floor((start - offset) / grid) + k) * grid + offset);
      }
      return [start, ...new Set(p.filter((v) => Number.isFinite(v) && v > start && v < end).sort((a, b) => a - b)), end];
    });
    if (axes9.reduce((n, a) => n * (a.length - 1), 1) > 2048) throw Error("\u5355\u4E2A\u65B9\u76D2\u6700\u591A\u5207\u6210 2048 \u5757\uFF0C\u8BF7\u51CF\u5C11 cuts \u5207\u70B9\u6216\u589E\u5927 grid");
    const basis = { north: [-1, -2, -3], south: [1, -2, 3], west: [3, -2, -1], east: [-3, -2, 1], up: [1, 3, 2], down: [1, -3, -2] };
    const result = [];
    for (const x of axes9[0].slice(1)) for (const y of axes9[1].slice(1)) for (const z of axes9[2].slice(1)) {
      const to = [x, y, z], from = to.map((v, i) => axes9[i][axes9[i].indexOf(v) - 1]), faces2 = {};
      for (const [k, face2] of Object.entries(c.faces)) {
        let [u, v, n] = basis[k];
        for (let r = 0; r < (face2.rotation ?? 0); r += 90) [u, v] = [v, -u];
        const frac2 = (a, high) => {
          const i = Math.abs(a) - 1, lo = c.from[i], hi = c.to[i], p = (high === a > 0 ? to : from)[i];
          return (a > 0 ? p - lo : hi - p) / (hi - lo);
        };
        const uv = [u, v, u, v].map((a, i) => face2.uv[i % 2] + frac2(a, i >= 2) * (face2.uv[i % 2 + 2] - face2.uv[i % 2]));
        faces2[k] = { uv, inside: frac2(n, true) < 1 };
      }
      result.push({ from, to, faces: faces2 });
    }
    return result;
  }

  // desktop/controls.js
  var compact = (text2) => String(text2 ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  var paging = "search \u7B5B\u9009\uFF0Coffset \u9ED8\u8BA4 0\uFF0Climit \u9ED8\u8BA4 15\uFF081\u2013100\uFF09\u3002";
  function page(items, { search = "", offset = 0, limit = 15 }) {
    if (!Number.isInteger(offset) || offset < 0) throw Error("offset \u9700\u4E3A\u975E\u8D1F\u6574\u6570\uFF0C\u4ECE 0 \u5F00\u59CB");
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw Error("limit \u9700\u4E3A 1\u2013100 \u7684\u6574\u6570");
    const matches = items.filter((x) => JSON.stringify(x).toLowerCase().includes(search.toLowerCase()));
    return { total: matches.length, next: offset + limit < matches.length ? offset + limit : null, items: matches.slice(offset, offset + limit) };
  }
  function enabled(item) {
    try {
      return !!Condition(item.condition);
    } catch {
      return false;
    }
  }
  var topDialog = () => globalThis.Dialog?.stack?.at(-1) ?? globalThis.open_dialog;
  var settle = () => new Promise((resolve6) => setTimeout(resolve6, 32));
  var visible3 = (node) => node?.isConnected && node.getClientRects().length && getComputedStyle(node).visibility === "visible";
  var sensitive = (node) => node.matches("input[type=password],input[type=file]");
  var label3 = (node) => compact(node.getAttribute("aria-label") || node.title || node.placeholder || node.innerText || node.id);
  var controls = "button,input,textarea,select,[contenteditable=true],[role=button],[role=menuitem],[tabindex],.tool,.menu li,.panel_handle,.tab,canvas";
  var snapshots = /* @__PURE__ */ new Map();
  function scan(args, owner) {
    const root = args.root ? document.querySelector(args.root) : document;
    if (!root) throw Error("root \u672A\u5339\u914D\u5230\u8282\u70B9\uFF0C\u8BF7\u6838\u5BF9 CSS \u9009\u62E9\u5668\u6216\u7701\u7565 root \u626B\u63CF\u6574\u4E2A\u7A97\u53E3");
    const nodes2 = [...root.querySelectorAll(args.selector || controls)].filter((n) => visible3(n) && !sensitive(n));
    const token = crypto.randomUUID().slice(0, 12);
    const rows = nodes2.map((n, i) => {
      const r = n.getBoundingClientRect();
      return [i, n.tagName.toLowerCase(), n.id, label3(n), ...[r.x, r.y, r.width, r.height].map(Math.round), !!n.disabled];
    });
    if (snapshots.size >= 32) snapshots.delete(snapshots.keys().next().value);
    snapshots.set(owner, { token, nodes: nodes2, rows, project: Project, dialog: topDialog() });
    return { token, dialog: topDialog()?.id, ...page(rows, args) };
  }
  function resolveNode({ token, index: index2, selector, x, y }, owner) {
    let node;
    if (index2 !== void 0) {
      const snap = snapshots.get(owner);
      if (!snap || snap.token !== token || snap.project !== Project || snap.dialog !== topDialog()) throw Error("token \u4E0E\u5F53\u524D\u5FEB\u7167\u4E0D\u7B26\uFF0C\u8BF7\u91CD\u65B0 scan \u83B7\u53D6 token \u548C index");
      node = snap.nodes[index2];
      if (!node || label3(node) !== snap.rows[index2][3]) throw Error(`index=${index2} \u672A\u6307\u5411\u539F\u63A7\u4EF6\uFF0C\u8BF7\u91CD\u65B0 scan \u6838\u5BF9 index`);
    } else if (selector) {
      const matches = [...document.querySelectorAll(selector)].filter(visible3);
      if (matches.length !== 1) throw Error(`selector \u5339\u914D ${matches.length} \u4E2A\u53EF\u89C1\u63A7\u4EF6\uFF0C\u8BF7\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u6216\u7528 scan \u83B7\u53D6 token \u548C index`);
      node = matches[0];
    } else if (Number.isFinite(x) && Number.isFinite(y)) node = document.elementFromPoint(x, y);
    if (!visible3(node) || node.disabled || sensitive(node)) throw Error("\u8BF7\u7528 scan \u7684 token \u548C index \u6307\u5411\u53EF\u89C1\u4E14\u542F\u7528\u7684\u63A7\u4EF6\uFF1B\u4E0D\u652F\u6301\u5BC6\u7801\u6846\u6216\u6587\u4EF6\u6846");
    return node;
  }
  async function interact(args, owner) {
    const { op = "click", value, steps = 8, to, key, code, ctrl, alt, shift: shift2, meta } = args;
    const node = resolveNode(args, owner), box2 = node.getBoundingClientRect(), project3 = Project;
    const x = args.x ?? box2.left + box2.width / 2, y = args.y ?? box2.top + box2.height / 2;
    const init = { bubbles: true, cancelable: true, ctrlKey: !!ctrl, altKey: !!alt, shiftKey: !!shift2, metaKey: !!meta, clientX: x, clientY: y, view: window };
    const emit = (target, type, data = {}) => target.dispatchEvent(new MouseEvent(type, { ...init, ...data }));
    if (op === "set") {
      if (node.readOnly) throw Error("\u53EA\u8BFB\u63A7\u4EF6\u4E0D\u80FD\u7528 op:set\uFF0C\u8BFB\u53D6\u8BF7\u7528 op:read");
      if (node.type === "checkbox" || node.type === "radio") {
        if (typeof value !== "boolean" || node.type === "radio" && !value) throw Error(node.type === "radio" ? "\u5355\u9009\u6846\u53EA\u80FD\u7528 value:true \u9009\u4E2D" : "\u590D\u9009\u6846\u7684 value \u9700\u4E3A true \u6216 false");
        if (node.checked !== value) node.click();
      } else {
        if (node.isContentEditable) node.textContent = String(value);
        else if (node.matches("input,textarea,select")) node.value = String(value);
        else throw Error("op:set \u4EC5\u652F\u6301\u8F93\u5165\u6846\u3001\u6587\u672C\u6846\u3001\u4E0B\u62C9\u6846\u548C\u53EF\u7F16\u8F91\u6587\u672C");
        for (const event of ["input", "change"]) node.dispatchEvent(new Event(event, { bubbles: true }));
      }
    } else if (op === "key") {
      node.focus();
      for (const event of ["keydown", "keyup"]) node.dispatchEvent(new KeyboardEvent(event, { ...init, key, code }));
    } else if (op === "drag") {
      if (!Array.isArray(to) || to.length !== 2 || !to.every(Number.isFinite)) throw Error("\u62D6\u52A8\u7EC8\u70B9 to \u9700\u4E3A\u4E24\u4E2A\u6709\u9650\u5750\u6807 [x,y]");
      if (!Number.isInteger(steps) || steps < 1 || steps > 80) throw Error("\u62D6\u52A8\u6B65\u6570 steps \u9700\u4E3A 1\u201380 \u7684\u6574\u6570");
      let point4 = {};
      try {
        emit(node, "mousedown", { buttons: 1 });
        for (let i = 1; i <= steps; i++) {
          if (Project !== project3) throw Error("\u62D6\u52A8\u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u8BF7\u5148\u6838\u5BF9\u76EE\u6807\u5DE5\u7A0B\u548C\u63A7\u4EF6\u4F4D\u7F6E");
          point4 = { clientX: x + (to[0] - x) * i / steps, clientY: y + (to[1] - y) * i / steps };
          emit(document.elementFromPoint(point4.clientX, point4.clientY) ?? document, "mousemove", { ...point4, buttons: 1 });
          await new Promise((resolve6) => setTimeout(resolve6, 10));
        }
      } finally {
        emit(document, "mouseup", point4);
      }
    } else if (op === "scroll") node.scrollBy(args.dx ?? 0, args.dy ?? 0);
    else if (op === "wheel") node.dispatchEvent(new WheelEvent("wheel", { ...init, deltaX: args.dx, deltaY: args.dy }));
    else if (op === "hover") {
      for (const event of ["mouseover", "mouseenter", "mousemove"]) emit(node, event);
    } else if (op === "focus" || op === "blur") node[op]();
    else if (["click", "double", "right"].includes(op)) {
      const right = op === "right", button = right ? 2 : 0;
      for (let detail = 1; detail <= (op === "double" ? 2 : 1); detail++) {
        emit(node, "mousedown", { button, buttons: right ? 2 : 1, detail });
        emit(node, "mouseup", { button, detail });
        emit(node, right ? "contextmenu" : "click", { button, detail });
      }
      if (op === "double") emit(node, "dblclick", { detail: 2 });
    } else if (op !== "read") throw Error(`\u672A\u77E5\u63A7\u4EF6\u64CD\u4F5C op=${op}\uFF0C\u7528 bb_catalog(name="ui") \u67E5\u770B\u53EF\u9009\u503C`);
    await settle();
    if (Project !== project3) return { switched: true };
    return { label: label3(node), dialog: topDialog()?.id, value: !sensitive(node) && node.matches("input,textarea,select") ? ["radio", "checkbox"].includes(node.type) ? node.checked : compact(node.value) : void 0 };
  }
  function registerControls({ add: add4, info: info2 }) {
    add4("panels", `\u5217\u51FA\u9762\u677F\u3002${paging}\u4F20\u9762\u677F id \u548C folded:true \u6298\u53E0\uFF0Cfalse \u5C55\u5F00\u3002`, (args) => {
      const panels = globalThis.Panels ?? Interface.Panels;
      if (args.folded !== void 0) {
        if (!Object.hasOwn(panels, args.id)) throw Error(`\u672A\u627E\u5230\u9762\u677F id=${args.id}\uFF0C\u7701\u7565 folded \u67E5\u770B\u53EF\u9009 id`);
        if (typeof args.folded !== "boolean") throw Error("folded \u9700\u4E3A true\uFF08\u6298\u53E0\uFF09\u6216 false\uFF08\u5C55\u5F00\uFF09");
        panels[args.id].fold(args.folded);
      }
      return info2(page(Object.entries(panels).map(([id2, p]) => [id2, compact(p.name), p.slot, p.folded, p.isVisible?.()]), args));
    }, true);
    add4("widget", `\u5217\u51FA\u5DE5\u5177\u680F\u63A7\u4EF6\u3002${paging}\u4F20 id \u8BFB\u53D6\u5F53\u524D\u503C\u548C\u53EF\u9009\u9879\u6216\u8303\u56F4\uFF1B\u53E6\u4F20 value \u8BBE\u7F6E\u6ED1\u5757\u6570\u503C\u3001\u4E0B\u62C9\u9009\u9879\u952E\u6216\u5F00\u5173\u5E03\u5C14\u503C\u3002`, async (args) => {
      const { id: id2, value } = args;
      const kind = (a) => ["NumSlider", "BarSlider", "BarSelect", "Toggle"].find((k) => typeof globalThis[k] === "function" && a instanceof globalThis[k]);
      if (!id2) return info2(page(Object.entries(BarItems).filter(([, a]) => kind(a)).map(([key, a]) => [key, compact(a.name), kind(a), enabled(a)]), args));
      const item = Object.hasOwn(BarItems, id2) && BarItems[id2], type = item && kind(item);
      if (!type || !enabled(item)) throw Error(`\u5DE5\u5177\u680F\u63A7\u4EF6 id=${id2} \u4E0D\u53EF\u7528\uFF0C\u7701\u7565 id \u53EF\u67E5\u770B\u63A7\u4EF6\u53CA\u542F\u7528\u72B6\u6001`);
      const options5 = type === "BarSelect" ? Object.keys(item.options).filter((k) => enabled(item.options[k])) : void 0;
      const read2 = () => type === "Toggle" ? item.value : item.get();
      if (value !== void 0) {
        const event = new MouseEvent("click");
        if (type === "Toggle") {
          if (typeof value !== "boolean") throw Error(`\u5F00\u5173 ${id2} \u7684 value \u9700\u4E3A true \u6216 false`);
          if (item.value !== value) item.trigger(event);
        } else if (options5) {
          if (!options5.includes(value)) throw Error(`${id2} \u7684 value \u4E0D\u5728\u53EF\u7528\u9009\u9879\u4E2D\uFF0C\u4EC5\u4F20 id \u53EF\u67E5\u770B options`);
          item.change(value, event);
        } else {
          const before = Number(read2());
          if (!Number.isFinite(value)) throw Error(`\u6ED1\u5757 ${id2} \u7684 value \u9700\u4E3A\u6709\u9650\u6570`);
          if (!Number.isFinite(before)) throw Error(`\u65E0\u6CD5\u8BFB\u53D6\u6ED1\u5757 ${id2} \u7684\u5F53\u524D\u6570\u503C\uFF0C\u8BF7\u5148\u6838\u5BF9\u63A7\u4EF6\u72B6\u6001`);
          item.onBefore?.(event);
          try {
            item.change(type === "NumSlider" ? () => value : value, event);
            item.update?.();
          } finally {
            item.onAfter?.(type === "NumSlider" ? Number(read2()) - before : event);
          }
        }
        await settle();
      }
      return info2({ id: id2, type, value: read2(), options: options5, min: item.settings?.min, max: item.settings?.max });
    }, true);
    add4("scan", `\u626B\u63CF\u53EF\u89C1\u63A7\u4EF6\uFF0C\u6392\u9664\u5BC6\u7801\u6846\u548C\u6587\u4EF6\u6846\u3002\u7528 CSS \u9009\u62E9\u5668 root \u9650\u5B9A\u8303\u56F4\u3001selector \u6307\u5B9A\u63A7\u4EF6\u3002${paging}\u8FD4\u56DE token \u548C [index,\u6807\u7B7E,id,\u540D\u79F0,x,y,\u5BBD,\u9AD8,\u7981\u7528]\uFF0C\u4F9B ui \u5B9A\u4F4D\u3002`, (args, owner) => info2(scan(args, owner)), true);
    add4("ui", "\u7528\u6700\u65B0 scan \u7684 token \u548C index\u3001\u552F\u4E00 CSS selector \u6216\u7A97\u53E3\u5750\u6807 x\u3001y \u5B9A\u4F4D\u3002op \u9ED8\u8BA4 click\uFF0C\u53EF\u9009 read\u3001double\u3001right\u3001hover\u3001focus\u3001blur\u3001set\uFF08value\uFF09\u3001key\uFF08key\u3001code\uFF09\u3001scroll/wheel\uFF08dx\u3001dy \u9ED8\u8BA4 0\uFF09\u3001drag\uFF08to:[x,y]\uFF0Csteps \u9ED8\u8BA4 8\uFF0C\u6574\u6570 1\u201380\uFF09\u3002\u4FEE\u9970\u952E ctrl\u3001shift\u3001alt\u3001meta\u3002", async (args, owner) => info2(await interact(args, owner)), true);
    add4("actions", `\u5217\u51FA\u53EF\u7528\u52A8\u4F5C ID\uFF0Call:true \u5305\u542B\u7981\u7528\u9879\u3002details:true \u5206\u9875\u8FD4\u56DE\u540D\u79F0\u3001\u7C7B\u522B\u3001\u63D2\u4EF6\u548C\u53EF\u7528\u6027\u3002${paging}\u4F20 run \u76F4\u63A5\u89E6\u53D1\u52A8\u4F5C ID\uFF0C\u53EF\u914D ctrl\u3001shift\u3001alt\u3002`, async (args) => {
      const { run, details, all, search = "" } = args;
      if (run) {
        const action = Object.hasOwn(BarItems, run) && BarItems[run];
        if (!action || !enabled(action) || typeof action.trigger !== "function") throw Error(`\u52A8\u4F5C run=${run} \u4E0D\u53EF\u7528\uFF0C\u7701\u7565 run \u67E5\u770B\u53EF\u89E6\u53D1\u7684 ID`);
        const result = await action.trigger(new MouseEvent("click", { ctrlKey: !!args.ctrl, shiftKey: !!args.shift, altKey: !!args.alt }));
        if (result === false) throw Error(`\u52A8\u4F5C run=${run} \u672A\u89E6\u53D1\uFF0C\u8BF7\u6838\u5BF9\u5F53\u524D\u6A21\u5F0F\u548C\u9009\u62E9`);
        await settle();
        return info2(details ? { run, mode: Modes.selected?.id, dialog: topDialog()?.id } : run);
      }
      const rows = [];
      for (const [id2, a] of Object.entries(BarItems)) {
        const ok = enabled(a) && typeof a.trigger === "function";
        if (ok || all) rows.push([id2, compact(a.name), a.category, a.plugin?.id ?? String(a.plugin ?? ""), ok]);
      }
      return info2(details ? page(rows, args) : rows.filter((r) => r.join(" ").toLowerCase().includes(search.toLowerCase())).map((r) => r[0]));
    }, true);
    add4("dialog", "\u8BFB\u53D6\u5F53\u524D\u5BF9\u8BDD\u6846\u7684\u8868\u5355\u503C\uFF08\u4E0D\u542B\u5BC6\u7801\u548C\u6587\u4EF6\uFF09\u3002details:true \u9644 id\u3001\u5B57\u6BB5\u7C7B\u578B\u548C\u9009\u9879\u3002\u53EF\u4F20 id \u6838\u5BF9\u76EE\u6807\uFF0Cvalues:{\u5B57\u6BB5\u540D:\u503C} \u586B\u8868\uFF0Cconfirm:true \u63D0\u4EA4\u6216 cancel:true \u53D6\u6D88\u3002", async ({ id: id2, values, confirm, cancel, details }) => {
      const dialog = topDialog();
      if (!dialog) throw Error("\u5F53\u524D\u6CA1\u6709\u5BF9\u8BDD\u6846\uFF0C\u8BF7\u5148\u6253\u5F00\u76EE\u6807\u5BF9\u8BDD\u6846");
      if (id2 && id2 !== dialog.id) throw Error(`id=${id2} \u4E0E\u5F53\u524D\u5BF9\u8BDD\u6846\u4E0D\u7B26\uFF0C\u5355\u4F20 details:true \u6838\u5BF9 id`);
      if (cancel && confirm) throw Error("confirm:true \u548C cancel:true \u53EA\u80FD\u9009\u4E00\u4E2A");
      if (cancel) {
        dialog.cancel();
        await settle();
        return info2({ cancelled: dialog.id });
      }
      const form = dialog.form_config ?? dialog.form?.config ?? {};
      const fields10 = Object.entries(form).filter(([, f]) => f && typeof f === "object").map(([k, f]) => [k, f.type ?? "text", compact(f.label), Object.keys(f.options ?? {})]);
      if (values) {
        dialog.setFormValues(values);
        await settle();
      }
      const result = { ...dialog.getFormResult?.() };
      for (const [key, type] of fields10) if (type === "password" || type === "file") delete result[key];
      if (confirm) {
        if (topDialog() !== dialog) throw Error("\u5BF9\u8BDD\u6846\u5DF2\u5207\u6362\uFF0C\u672A\u63D0\u4EA4\uFF1B\u5355\u4F20 details:true \u6838\u5BF9\u5F53\u524D id");
        dialog.confirm();
        await settle();
      }
      return info2(details ? { id: dialog.id, fields: fields10, values: result, active: topDialog()?.id } : result);
    }, true);
  }

  // desktop/spatial.js
  var help2 = `\u9759\u6001\u88C5\u914D spatial\uFF0Csource\u3001target \u7528\u65B9\u76D2/\u666E\u901A\u7EC4\u540D\u79F0\u6216 UUID\uFF1Bworld \u6307\u6A21\u578B\u7ED1\u5B9A\u59FF\u6001\uFF0Clocal \u539F\u70B9\u4E3A\u81EA\u8EAB\u8F74\u5FC3\u3002\u6240\u6709\u5199\u64CD\u4F5C\u9ED8\u8BA4\u53EA\u9884\u6F14\uFF0C\u786E\u8BA4\u540E\u539F\u53C2\u6570\u52A0 apply:true\uFF0C\u6574\u6279\u4E00\u6B21\u64A4\u9500\u3002
inspect: source\u3001anchor? \u67E5\u8F74\u5FC3\u3001\u5305\u56F4\u76D2\u3001\u6302\u70B9\u548C\u6CD5\u7EBF\uFF1Bmeasure: source\u3001target\u3001sourceAnchor?\u3001targetAnchor? \u67E5\u6302\u70B9\u5DEE\u53CA\u6700\u8FD1\u65B9\u76D2\u5BF9\u7684\u95F4\u9699/\u7A7F\u6DF1\uFF1Bconvert: point:[x,y,z]\u3001from/to \u4E3A\u5BF9\u8C61\u540D\u6216 world\uFF0Cdirection:true \u53EA\u8F6C\u6362\u65B9\u5411\u3002
attach: {"op":"attach","source":"horn","sourceAnchor":"down","target":"head","targetAnchor":"up","alignNormal":true,"offset":[0,-0.2,0]}\u3002\u6CD5\u7EBF\u76F8\u5BF9\uFF0C\u53EF\u52A0 gap \u6CBF\u76EE\u6807\u6CD5\u7EBF\u7559\u7F1D\u3002\u6302\u70B9\u53EF\u7528 pivot\u3001center\u3001west/east/down/up/north/south\u3001\u5C40\u90E8 [x,y,z]\u3001{uv:[0.5,1,0.5],normal:[0,1,0]} \u6216 {node:"\u5B50\u6302\u70B9",anchor:"pivot"}\u3002
align: source \u6216 ids \u6279\u91CF\u5BF9\u9F50 target\uFF0Caxes \u5982 xz\uFF0C\u9ED8\u8BA4\u4E16\u754C\u5305\u56F4\u76D2\u4E2D\u5FC3\uFF0C\u53EF\u914D sourceAnchor/targetAnchor\u3001offset\u3002distribute: ids \u81F3\u5C11\u4E09\u4E2A\uFF0Caxis:x/y/z\uFF0Cmode:gap(\u7B49\u51C0\u8DDD)\u6216 center\uFF0C\u56FA\u5B9A\u4E24\u7AEF\u3002
transform: {"op":"transform","source":"arm","rotate":[0,0,30],"scale":1.2,"translate":[1,0,0]}\uFF0C\u53EF\u4F20 ids \u4EE3\u66FF source\uFF1Bspace:world/local/parent\uFF1Bpivot \u662F\u5171\u7528\u4E16\u754C\u65CB\u8F6C\u7F29\u653E\u70B9\uFF0C\u7701\u7565\u7528\u5404\u81EA\u8F74\u5FC3\u3002pivot: {"op":"pivot","source":"arm","point":[0,8,0]} \u4E16\u754C\u5750\u6807\u6362\u8F74\u4FDD\u59FF\uFF0C\u4E5F\u53EF\u7528 anchor \u4EE3\u66FF point\u3002reparent: source\u3001parent(\u7EC4\u6216 root) \u4FDD\u59FF\u6362\u7236\u3002\u4EC5\u4FDD\u9759\u6001\u59FF\u6001\uFF0C\u4E0D\u91CD\u5B9A\u5411\u52A8\u4F5C\uFF1B\u76D2\u5F0F UV \u7F29\u653E\u9700\u53E6\u6838\u8D34\u56FE\u3002`;
  var options2 = {
    inspect: "source anchor",
    measure: "source target sourceAnchor targetAnchor",
    convert: "from to point direction",
    attach: "source target sourceAnchor targetAnchor offset alignNormal gap",
    align: "source ids target sourceAnchor targetAnchor offset axes",
    distribute: "ids axis mode",
    transform: "source ids translate rotate scale space pivot",
    pivot: "source point anchor",
    reparent: "source parent"
  };
  var faces = { west: [-1, 0, 0], east: [1, 0, 0], down: [0, -1, 0], up: [0, 1, 0], north: [0, 0, -1], south: [0, 0, 1] };
  var xyz3 = "xyz";
  var rad4 = Math.PI / 180;
  var eps = 1e-8;
  var vec2 = (x, y, z) => new THREE.Vector3(x, y, z);
  var quat = () => new THREE.Quaternion();
  var arr = (v) => v.toArray().map((n) => {
    check3(Number.isFinite(n), "\u7A7A\u95F4\u8BA1\u7B97\u6EA2\u51FA\uFF0C\u8BF7\u7F29\u5C0F\u5750\u6807\u8303\u56F4");
    return +n.toFixed(9);
  });
  var minus = (a, b) => a.clone().sub(b);
  var inverse = (q) => q.clone().invert();
  var unit3 = (i) => vec2().setComponent(i, 1);
  var rotation = (angles3, order2 = "ZYX") => quat().setFromEuler(new THREE.Euler(...angles3.map((n) => n * rad4), order2));
  var orderOf = (n) => n.mesh?.rotation?.order ?? "ZYX";
  var parentOf = (n) => n.parent || "root";
  var field = (n) => n.type === "locator" ? "position" : "origin";
  function check3(ok, message) {
    if (!ok) throw Error(message);
  }
  function vector8(v, label5) {
    check3(Array.isArray(v) && v.length === 3 && v.every(Number.isFinite), `${label5} \u9700\u4E3A\u4E09\u4E2A\u6709\u9650\u6570\u503C [x,y,z]`);
    return vec2(...v);
  }
  function readOptions(a) {
    check3(typeof a?.op === "string" && Object.hasOwn(options2, a.op), `spatial.op \u53EF\u9009 ${Object.keys(options2).join("\u3001")}`);
    const allowed2 = ["op", ...options2[a.op].split(" ")];
    if (!["inspect", "measure", "convert"].includes(a.op)) allowed2.push("apply");
    for (const key of Object.keys(a)) {
      check3(allowed2.includes(key), `${a.op} \u4E0D\u63A5\u53D7\u5B57\u6BB5 ${key}\uFF0C\u53EF\u7528 ${allowed2.join("\u3001")}`);
      if (["direction", "alignNormal", "apply"].includes(key)) check3(typeof a[key] === "boolean", `${key} \u9700\u4E3A\u5E03\u5C14\u503C`);
    }
  }
  function scene(find2) {
    const nodes2 = [...Group.all, ...Outliner.elements];
    const resolve6 = (id2, key) => {
      check3(typeof id2 === "string" && id2.trim(), `${key} \u9700\u4E3A\u540D\u79F0\u6216 UUID`);
      return find2(nodes2, id2, key);
    };
    const root = { p: vec2(), origin: vec2(), q: quat() };
    const frames2 = /* @__PURE__ */ new Map([["root", root]]);
    const visiting = /* @__PURE__ */ new Set();
    function frame3(node) {
      if (frames2.has(node)) return frames2.get(node);
      check3(node && ["group", "cube", "locator"].includes(node.type), `\u4EC5\u652F\u6301\u666E\u901A\u7EC4\u3001\u65B9\u76D2\u548C\u5B9A\u4F4D\u5668\uFF0C\u68C0\u67E5 ${node?.name ?? node}`);
      check3(!visiting.has(node), `\u300C${node.name}\u300D\u7236\u7EA7\u5FAA\u73AF`);
      visiting.add(node);
      const parent = frame3(parentOf(node));
      check3(!node.rescale && [node.scale, node.stretch].every((s) => s == null || typeof s === "function" || s === 1 || Array.isArray(s) && s.every((n) => n === 1)), `\u300C${node.name}\u300D\u5E26 rescale\u3001scale \u6216 stretch\uFF0C\u65E0\u6CD5\u6309\u521A\u4F53\u8BA1\u7B97`);
      const origin = vector8(node[field(node)], `${node.name}.${field(node)}`);
      const p = minus(origin, parent.origin).applyQuaternion(parent.q).add(parent.p);
      const angles3 = vector8(node.rotation ?? [0, 0, 0], `${node.name}.rotation`);
      const local = rotation(angles3.toArray(), orderOf(node));
      const result = { node, parent, origin, p, local, q: parent.q.clone().multiply(local).normalize() };
      frames2.set(node, result);
      visiting.delete(node);
      return result;
    }
    function part(node) {
      const base = frame3(node), members = /* @__PURE__ */ new Set(), boxes = [];
      const bounds5 = new THREE.Box3(), localBounds = new THREE.Box3(), inv = inverse(base.q);
      const stack = [node];
      while (stack.length) {
        const item = stack.pop();
        check3(!members.has(item), `\u300C${item.name}\u300D\u5C42\u7EA7\u91CD\u590D\u6216\u5FAA\u73AF`);
        members.add(item);
        const f = frame3(item);
        if (item.type === "group") {
          for (const child of item.children) {
            check3(child.parent === item, `\u300C${child.name}\u300D\u7236\u7EA7\u4E0D\u4E00\u81F4`);
            stack.push(child);
          }
        } else if (item.type === "cube") {
          const lo = vector8(item.from, "from"), hi = vector8(item.to, "to");
          check3(Number.isFinite(item.inflate ?? 0), `${item.name}.inflate \u5E94\u4E3A\u6709\u9650\u6570\u503C`);
          const half = minus(hi, lo).multiplyScalar(0.5).addScalar(item.inflate ?? 0);
          check3(half.toArray().every((n) => n >= 0), `\u300C${item.name}\u300D\u65B9\u76D2\u5C3A\u5BF8\u4E3A\u8D1F`);
          const center = lo.add(hi).multiplyScalar(0.5).sub(f.origin).applyQuaternion(f.q).add(f.p);
          const axes9 = [0, 1, 2].map((i) => unit3(i).applyQuaternion(f.q)), corners = [];
          for (let i = 0; i < 8; i++) {
            const point4 = center.clone();
            axes9.forEach((axis2, j) => point4.addScaledVector(axis2, half.getComponent(j) * (i & 1 << j ? 1 : -1)));
            corners.push(point4);
            bounds5.expandByPoint(point4);
            localBounds.expandByPoint(minus(point4, base.p).applyQuaternion(inv));
          }
          boxes.push({ item, center, axes: axes9, half, corners });
        }
      }
      if (!boxes.length) {
        bounds5.expandByPoint(base.p);
        localBounds.expandByPoint(vec2());
      }
      return { ...base, members, boxes, bounds: bounds5, localBounds };
    }
    function anchor(partData, spec = "center", world = false) {
      const { p, q, bounds: bounds5, localBounds, members } = partData;
      if (spec === "pivot") return { point: p.clone() };
      if (Array.isArray(spec)) return { point: vector8(spec, "anchor").applyQuaternion(q).add(p) };
      if (typeof spec === "object" && spec && Object.hasOwn(spec, "node")) {
        check3(Object.keys(spec).every((k) => k === "node" || k === "anchor") && !spec.anchor?.node, "\u5B50\u6302\u70B9\u53EA\u63A5\u53D7 node \u548C anchor\uFF0C\u4E0D\u80FD\u5D4C\u5957 node");
        const node = resolve6(spec.node, "anchor.node");
        check3(members.has(node), "anchor.node \u9700\u4F4D\u4E8E\u6307\u5B9A\u90E8\u4EF6\u5185");
        return anchor(part(node), spec.anchor ?? "pivot");
      }
      let uv = vec2(0.5, 0.5, 0.5), normal;
      if (typeof spec === "string" && Object.hasOwn(faces, spec)) {
        normal = vec2(...faces[spec]);
        uv.addScaledVector(normal, 0.5);
      } else if (spec !== "center") {
        check3(typeof spec === "object" && spec && Object.keys(spec).every((k) => k === "uv" || k === "normal"), "\u6302\u70B9\u9700\u4E3A pivot\u3001center\u3001\u9762\u540D\u3001\u5C40\u90E8 XYZ\u3001{uv,normal?} \u6216 {node,anchor?}");
        uv = vector8(spec.uv, "anchor.uv");
        check3(uv.toArray().every((n) => n >= 0 && n <= 1), "anchor.uv \u5206\u91CF\u5E94\u5728 0\u20131 \u4E4B\u95F4");
        if (spec.normal !== void 0) {
          normal = vector8(spec.normal, "anchor.normal");
          check3(normal.length() > eps, "\u6302\u70B9\u6CD5\u7EBF\u4E0D\u80FD\u4E3A\u96F6");
          normal.normalize();
        }
        world = false;
      }
      const box2 = world ? bounds5 : localBounds;
      const point4 = box2.getSize(vec2()).multiply(uv).add(box2.min);
      if (!world) {
        point4.applyQuaternion(q).add(p);
        normal?.applyQuaternion(q);
      }
      return { point: point4, normal };
    }
    return { resolve: resolve6, frame: frame3, part, anchor };
  }
  function separation(a, b) {
    const delta = minus(b.center, a.center);
    const radius2 = (box2, v) => box2.axes.reduce((s, u, i) => s + Math.abs(v.dot(u)) * box2.half.getComponent(i), 0);
    let depth = Infinity, direction2;
    const axes9 = [...a.axes, ...b.axes, ...a.axes.flatMap((u) => b.axes.map((v) => u.clone().cross(v)))];
    for (const axis2 of axes9) {
      if (axis2.lengthSq() < eps * eps) continue;
      const n = axis2.clone().normalize(), d = delta.dot(n);
      const overlap2 = radius2(a, n) + radius2(b, n) - Math.abs(d);
      if (overlap2 < depth) {
        depth = overlap2;
        direction2 = n.multiplyScalar(d < 0 ? 1 : -1);
      }
      if (depth < -eps) break;
    }
    if (depth > eps) return { distance: 0, penetration: depth, moveSource: arr(direction2.multiplyScalar(depth)) };
    let best = Infinity, left, right;
    function consider(x, y) {
      const d = x.distanceToSquared(y);
      if (d < best) {
        best = d;
        left = x;
        right = y;
      }
    }
    function clamp2(point4, box2) {
      const relative = minus(point4, box2.center), closest = box2.center.clone();
      box2.axes.forEach((axis2, i) => {
        const r = box2.half.getComponent(i);
        closest.addScaledVector(axis2, Math.max(-r, Math.min(r, relative.dot(axis2))));
      });
      return closest;
    }
    for (const p of a.corners) consider(p, clamp2(p, b));
    for (const p of b.corners) consider(clamp2(p, a), p);
    for (const [i, u] of a.axes.entries()) for (const [j, v] of b.axes.entries()) {
      const dot4 = u.dot(v), det = 1 - dot4 * dot4;
      if (det < Number.EPSILON * 8) continue;
      for (let m = 0; m < 8; m++) if (!(m & 1 << i)) {
        for (let n = 0; n < 8; n++) if (!(n & 1 << j)) {
          const x = a.corners[m], y = b.corners[n], d = minus(y, x);
          const s = (d.dot(u) - dot4 * d.dot(v)) / det, t = dot4 * s - d.dot(v);
          if (s >= 0 && s <= 2 * a.half.getComponent(i) && t >= 0 && t <= 2 * b.half.getComponent(j)) {
            consider(x.clone().addScaledVector(u, s), y.clone().addScaledVector(v, t));
          }
        }
      }
    }
    check3(left && right, "\u6700\u8FD1\u70B9\u8BA1\u7B97\u6EA2\u51FA\uFF0C\u8BF7\u7F29\u5C0F\u5750\u6807\u8303\u56F4");
    return { distance: Math.sqrt(best), penetration: 0, nearestSource: arr(left), nearestTarget: arr(right) };
  }
  function measure2(source, target) {
    const pairs2 = source.boxes.length * target.boxes.length;
    if (!pairs2) return { pairs: pairs2 };
    check3(pairs2 <= 65536, "\u6D4B\u91CF\u8D85\u8FC7 65536 \u5BF9\u65B9\u76D2\uFF0C\u8BF7\u6539\u9009\u5C40\u90E8\u5B50\u7EC4");
    let result;
    for (const a of source.boxes) for (const b of target.boxes) {
      if (result) {
        a.aabb ??= new THREE.Box3().setFromPoints(a.corners);
        b.aabb ??= new THREE.Box3().setFromPoints(b.corners);
        if (!a.aabb.clone().expandByScalar(result.distance).intersectsBox(b.aabb)) continue;
      }
      const pair3 = separation(a, b);
      if (!result || pair3.distance < result.distance || pair3.penetration > result.penetration) {
        result = { ...pair3, sourceCube: a.item.uuid, targetCube: b.item.uuid };
      }
    }
    return { pairs: pairs2, ...result };
  }
  function validate3(node, patch) {
    const fmt = globalThis.Format ?? {};
    const java = ["java_block", "java_item"].includes(fmt.id);
    for (const value of Object.values(patch)) check3([value].flat().every(Number.isFinite), `\u300C${node.name}\u300D\u53D8\u6362\u6EA2\u51FA`);
    if (patch.rotation) {
      const axes9 = patch.rotation.filter((n) => Math.abs(n) > eps);
      if (node.type === "group") check3(fmt.bone_rig !== false || !axes9.length, "\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301\u7EC4\u65CB\u8F6C\uFF0C\u8BF7\u65CB\u8F6C\u65B9\u76D2");
      else {
        check3(fmt.rotate_cubes !== false || !axes9.length, "\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301\u65B9\u76D2\u65CB\u8F6C");
        if (java || fmt.rotation_limit === true) check3(axes9.length <= 1 && axes9.every((n) => [22.5, 45].some((v) => Math.abs(Math.abs(n) - v) < eps)), "\u5F53\u524D\u683C\u5F0F\u7684\u65B9\u76D2\u4EC5\u652F\u6301\u5355\u8F74 0\u3001\xB122.5\u3001\xB145\xB0");
      }
    }
    if (patch.from) {
      if (java) check3([...patch.from, ...patch.to].every((n) => n >= -16 - eps && n <= 32 + eps), "Java \u5750\u6807\u8D85\u51FA [-16,32]");
      const sizes2 = patch.to.map((n, i) => n - patch.from[i]);
      check3(sizes2.every((n, i) => n >= 0 && (node.to[i] === node.from[i] || n > 0)), `\u300C${node.name}\u300D\u5C3A\u5BF8\u8FC7\u5C0F`);
      if (fmt.integer_size) check3(sizes2.every((n) => Math.abs(n - Math.round(n)) < eps), "\u5F53\u524D\u683C\u5F0F\u8981\u6C42\u65B9\u76D2\u5C3A\u5BF8\u4E3A\u6574\u6570");
    }
  }
  function newParent(source, id2, { resolve: resolve6, frame: frame3 }) {
    const parent = id2 === "root" ? "root" : resolve6(id2, "parent");
    check3(parent === "root" || parent.type === "group", "parent \u9700\u4E3A\u7EC4\u6216 root");
    check3(!source.members.has(parent), "\u4E0D\u80FD\u6362\u7236\u5230\u81EA\u8EAB\u6216\u540E\u4EE3");
    frame3(parent);
    for (let n = parent; n && n !== "root"; n = n.parent) check3(!n.locked, `\u300C${n.name}\u300D\u5DF2\u9501\u5B9A`);
    if (parent === parentOf(source.node)) return;
    if (source.node.type === "group") {
      const copies = new Map([...source.members].map((n) => [n, { uuid: n.uuid, type: n.type, name: n.name }]));
      const projected = (n) => copies.get(n) ?? n;
      for (const [n, copy] of copies) copy.parent = n === source.node ? parent : projected(n.parent);
      const groups = Group.all.map(projected);
      constraintScope({ groups, [constraintKey]: globalThis.Project?.[constraintKey] });
      watchIK()(void 0, new Map([...groups, ...Outliner.elements.map(projected)].map((n) => [n.uuid, n])));
    }
    return parent;
  }
  function distribute(sources2, { axis: axis2, mode = "gap" }, warnings) {
    check3(sources2.length >= 3, "distribute \u81F3\u5C11\u9700\u8981\u4E09\u4E2A\u5BF9\u8C61");
    check3(["x", "y", "z"].includes(axis2) && ["gap", "center"].includes(mode), "axis \u4E3A x/y/z\uFF0Cmode \u4E3A gap/center");
    const center = (s) => s.bounds.getCenter(vec2())[axis2], size2 = (s) => s.bounds.getSize(vec2())[axis2];
    sources2.sort((a, b) => center(a) - center(b));
    const left = sources2[0], right = sources2.at(-1);
    const span = mode === "gap" ? right.bounds.max[axis2] - left.bounds.min[axis2] - sources2.reduce((n, s) => n + size2(s), 0) : center(right) - center(left);
    if (span < 0) warnings.add("\u56FA\u5B9A\u4E24\u7AEF\u4E4B\u95F4\u7684\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u7B49\u51C0\u8DDD\u4E3A\u8D1F\uFF0C\u90E8\u4EF6\u4F1A\u642D\u63A5");
    const shifts = /* @__PURE__ */ new Map();
    let cursor = mode === "gap" ? left.bounds.min[axis2] : center(left);
    for (const s of sources2) {
      const offset = mode === "gap" ? size2(s) : 0;
      const delta = s === left || s === right ? 0 : cursor + offset / 2 - center(s);
      shifts.set(s, unit3(xyz3.indexOf(axis2)).multiplyScalar(delta));
      cursor += offset + span / (sources2.length - 1);
    }
    return shifts;
  }
  function patchPart(s, p, q, scale2, next, keepPose, frame3, patches, warnings) {
    const inv = inverse(next.q);
    const origin = minus(p, next.p).applyQuaternion(inv).add(next.origin);
    const local = inv.clone().multiply(q).normalize();
    const anchorOrigin = origin.clone();
    if (keepPose) anchorOrigin.add(minus(s.p, p).applyQuaternion(inverse(s.q)));
    const map = (v) => minus(v, s.origin).multiplyScalar(scale2).add(anchorOrigin).toArray();
    for (const node of s.members) {
      const originKey = field(node), patch = { [originKey]: node === s.node ? origin.toArray() : map(frame3(node).origin) };
      if (node === s.node && 1 - Math.abs(local.dot(s.local)) > Number.EPSILON * 2) {
        patch.rotation = new THREE.Euler().setFromQuaternion(local, orderOf(node)).toArray().slice(0, 3).map((n) => n / rad4);
        check3(1 - Math.abs(rotation(patch.rotation, orderOf(node)).dot(local)) < 1e-12, "\u65E0\u6CD5\u7CBE\u786E\u8868\u793A\u65CB\u8F6C\uFF0C\u8BF7\u8C03\u6574\u59FF\u6001\u540E\u91CD\u8BD5");
      }
      if (node.type === "cube") {
        patch.from = map(vec2(...node.from));
        patch.to = map(vec2(...node.to));
        if (scale2 !== 1 && node.inflate) patch.inflate = node.inflate * scale2;
        if (scale2 !== 1 && node.box_uv) warnings.add("\u7F29\u653E\u6539\u53D8\u76D2\u5F0F UV \u5360\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7EB9\u7406\u8FB9\u754C\u548C\u91CD\u53E0");
      }
      validate3(node, patch);
      for (const [key, value] of Object.entries(patch)) {
        if (Array.isArray(value) && value.every((v, i) => Math.abs(v - node[key]?.[i]) < 1e-12)) delete patch[key];
      }
      if (Object.keys(patch).length) patches.set(node, patch);
    }
  }
  function plan3(a, context) {
    const { resolve: resolve6, frame: frame3, part, anchor } = context;
    const { op } = a;
    if (op === "convert") {
      const get = (id2, key) => id2 === "world" ? frame3("root") : frame3(resolve6(id2, key));
      const from = get(a.from, "from"), to = get(a.to, "to"), point4 = vector8(a.point, "point").applyQuaternion(from.q);
      if (!a.direction) point4.add(from.p).sub(to.p);
      return { result: { point: arr(point4.applyQuaternion(inverse(to.q))) } };
    }
    check3(a.source !== void 0 !== (a.ids !== void 0), "\u6307\u5B9A source \u6216 ids\uFF0C\u4E8C\u9009\u4E00");
    const ids2 = a.ids === void 0 ? [a.source] : a.ids;
    check3(Array.isArray(ids2) && ids2.length >= 1 && ids2.length <= 256, "ids \u9700\u542B 1\u2013256 \u4E2A\u5BF9\u8C61");
    const sources2 = ids2.map((id2, i) => part(resolve6(id2, a.ids ? `ids[${i}]` : "source")));
    const first = sources2[0];
    if (op === "inspect") {
      const { point: point4, normal } = anchor(first, a.anchor);
      return { result: { uuid: first.node.uuid, pivot: arr(first.p), point: arr(point4), normal: normal && arr(normal), min: arr(first.bounds.min), max: arr(first.bounds.max), size: arr(first.bounds.getSize(vec2())), cubes: first.boxes.length } };
    }
    const target = ["measure", "attach", "align"].includes(op) ? part(resolve6(a.target, "target")) : null;
    if (op === "measure") {
      check3(!first.members.has(target.node) && !target.members.has(first.node), "\u6D4B\u91CF\u5BF9\u8C61\u4E0D\u80FD\u76F8\u540C\u6216\u4E92\u4E3A\u7956\u5B59");
      const start = anchor(first, a.sourceAnchor).point, end = anchor(target, a.targetAnchor).point;
      return { result: { start: arr(start), end: arr(end), delta: arr(minus(end, start)), anchorDistance: start.distanceTo(end), ...measure2(first, target) } };
    }
    const selected = /* @__PURE__ */ new Set(), patches = /* @__PURE__ */ new Map(), changes = [], warnings = /* @__PURE__ */ new Set();
    for (const source of sources2) {
      check3(source.node.type !== "locator", "\u6E90\u90E8\u4EF6\u5E94\u4E3A\u65B9\u76D2\u6216\u7EC4\uFF0C\u5B9A\u4F4D\u5668\u53EF\u4F5C\u6302\u70B9");
      if (target) check3(!source.members.has(target.node) && !target.members.has(source.node), "\u76EE\u6807\u4E0D\u80FD\u4E0E\u6E90\u90E8\u4EF6\u76F8\u540C\u6216\u4E92\u4E3A\u7956\u5B59");
      for (let n = source.node; n && n !== "root"; n = n.parent) check3(!n.locked, `\u300C${n.name}\u300D\u5DF2\u9501\u5B9A`);
      for (const node of source.members) {
        check3(!node.locked, `\u300C${node.name}\u300D\u5DF2\u9501\u5B9A`);
        check3(!selected.has(node), "ids \u4E0D\u80FD\u91CD\u590D\u6216\u540C\u65F6\u5305\u542B\u7956\u5148\u4E0E\u540E\u4EE3");
        selected.add(node);
      }
    }
    const parent = op === "reparent" ? newParent(first, a.parent, context) : void 0;
    const shifts = op === "distribute" ? distribute(sources2, a, warnings) : void 0;
    for (const s of sources2) {
      let p = s.p.clone(), q = s.q.clone(), scale2 = 1;
      if (target) {
        const align = op === "align", start = anchor(s, a.sourceAnchor, align), end = anchor(target, a.targetAnchor, align);
        const dest = end.point.add(vector8(a.offset === void 0 ? [0, 0, 0] : a.offset, "offset"));
        if (a.gap !== void 0) {
          check3(Number.isFinite(a.gap) && end.normal, "gap \u9700\u4E3A\u6709\u9650\u6570\u503C\u4E14\u76EE\u6807\u6302\u70B9\u9700\u6709\u6CD5\u7EBF");
          dest.addScaledVector(end.normal, a.gap);
        }
        if (a.alignNormal) {
          check3(start.normal && end.normal, "alignNormal \u9700\u4E24\u4E2A\u5177\u6709\u6CD5\u7EBF\u7684\u6302\u70B9");
          const turn = quat().setFromUnitVectors(start.normal, end.normal.clone().negate());
          q.premultiply(turn);
          p.sub(start.point).applyQuaternion(turn).add(start.point);
        }
        const axes9 = a.axes === void 0 ? "xyz" : a.axes;
        check3(typeof axes9 === "string" && /^[xyz]+$/.test(axes9) && new Set(axes9).size === axes9.length, "axes \u9700\u4E3A xyz \u7684\u975E\u7A7A\u65E0\u91CD\u590D\u5B50\u96C6");
        for (const axis2 of axes9) p[axis2] += dest[axis2] - start.point[axis2];
      } else if (op === "distribute") p.add(shifts.get(s));
      else if (op === "pivot") {
        check3(a.point !== void 0 !== (a.anchor !== void 0), "point \u6216 anchor \u4E8C\u9009\u4E00");
        p = a.point !== void 0 ? vector8(a.point, "point") : anchor(s, a.anchor).point;
      } else if (op === "transform") {
        check3(a.translate !== void 0 || a.rotate !== void 0 || a.scale !== void 0, "transform \u9700\u6307\u5B9A translate\u3001rotate \u6216 scale");
        const { space = "world", rotate: rotate2 = [0, 0, 0], translate = [0, 0, 0] } = a;
        check3(["world", "parent", "local"].includes(space), "space \u9700\u4E3A world\u3001parent \u6216 local");
        if (a.scale !== void 0) scale2 = a.scale;
        check3(Number.isFinite(scale2) && scale2 > 0, "scale \u9700\u4E3A\u6B63\u7684\u7B49\u6BD4\u7F29\u653E\u500D\u6570");
        const basis = space === "local" ? s.q : space === "parent" ? s.parent.q : quat();
        const turn = basis.clone().multiply(rotation(vector8(rotate2, "rotate").toArray())).multiply(inverse(basis));
        const pivot = a.pivot === void 0 ? s.p : vector8(a.pivot, "pivot");
        p.sub(pivot).multiplyScalar(scale2).applyQuaternion(turn).add(pivot).add(vector8(translate, "translate").applyQuaternion(basis));
        q.premultiply(turn);
      }
      patchPart(s, p, q, scale2, parent ? frame3(parent) : s.parent, op === "pivot", frame3, patches, warnings);
      changes.push({ name: s.node.name, uuid: s.node.uuid, before: arr(s.p), after: arr(p), rotation: patches.get(s.node)?.rotation, scale: scale2 });
    }
    if ([...selected].some((n) => n.type === "group") && globalThis.Project?.animations?.length) warnings.add("\u4EC5\u53D8\u66F4\u7ED1\u5B9A\u59FF\u6001\uFF0C\u8BF7\u590D\u6838\u52A8\u753B\u548C IK\uFF0C\u672A\u91CD\u5B9A\u5411\u539F\u8F68\u9053");
    const count = patches.size + (parent && !patches.has(first.node) ? 1 : 0);
    return { patches, parent, source: first.node, result: { count, parts: changes.length, changes: changes.slice(0, 8), omitted: Math.max(0, changes.length - 8), parent: parent === "root" ? "root" : parent?.uuid, warnings: [...warnings] } };
  }
  function spatialEdit(args) {
    readOptions(args);
    check3(!args.apply && ["transform", "align", "attach", "distribute", "pivot"].includes(args.op), "\u4E8B\u52A1\u53EA\u63A5\u53D7\u672A\u63D0\u4EA4\u7684\u65B9\u76D2\u53D8\u6362\u3001\u88C5\u914D\u3001\u5BF9\u9F50\u3001\u5206\u5E03\u6216\u6362\u8F74");
    const { patches } = plan3(args, scene((nodes2, id2, key) => {
      const matches = nodes2.filter((n) => n.uuid === id2 || n.name === id2);
      check3(matches.length === 1, `${key}=${id2} \u9700\u5339\u914D\u552F\u4E00\u540D\u79F0\u6216 UUID`);
      return matches[0];
    }));
    check3(patches.size, "spatial \u4E8B\u52A1\u6CA1\u6709\u53D8\u66F4");
    const modify = [];
    for (const [node, patch] of patches) {
      check3(node.type === "cube", `\u4E8B\u52A1\u65E0\u6CD5\u53D8\u66F4\u975E\u65B9\u76D2\u300C${node.name}\u300D\uFF0C\u8BF7\u5355\u72EC\u8C03\u7528 spatial`);
      modify.push({ uuid: node.uuid, ...patch });
    }
    return { modify };
  }
  function registerSpatial({ add: add4, change: change2, find: find2, info: info2 }) {
    add4("spatial", help2, (args = {}) => {
      readOptions(args);
      const { patches, parent, source, result } = plan3(args, scene(find2));
      const report = (applied) => info2({ op: args.op, ...patches ? { applied } : {}, ...result });
      if (!args.apply || !patches || !patches.size && !parent) return report(false);
      const edited = [.../* @__PURE__ */ new Set([...patches.keys(), ...parent ? [source] : []])];
      const groups = edited.filter((n) => n.type === "group"), elements = edited.filter((n) => n.type !== "group");
      return change2({ groups, elements, outliner: !!parent }, `Spatial: ${args.op}`, () => {
        const verify = parent && watchIK();
        if (parent) {
          source.addTo(parent);
          check3(parentOf(source) === parent, "\u7F16\u8F91\u5668\u62D2\u7EDD\u66F4\u6362\u7236\u7EA7");
          verify();
          constraintScope();
        }
        for (const [node, patch] of patches) Object.assign(node, patch);
        return report(true);
      }, true);
    });
  }

  // desktop/csg.js
  var help3 = `\u7EAF Cube \u5E03\u5C14\u4E0E\u7ED3\u6784\u52A0\u5DE5\u3002\u9ED8\u8BA4\u53EA\u8BFB\u8BD5\u7B97\uFF0C\u6838\u5BF9 canApply\u3001removed\u3001parts\uFF1B\u76F8\u540C\u53C2\u6570\u52A0 apply:true \u4E00\u6B21\u64A4\u9500\u63D0\u4EA4\u3002ids \u4E3A\u552F\u4E00\u540D\u79F0\u6216 UUID \u6570\u7EC4\u3002
\u5DEE\u96C6\u6316\u5B54 {"op":"difference","ids":["body"],"tools":[{"from":[1,1,-1],"to":[3,3,9]}]}\u3002tools \u4E5F\u53EF\u7528\u5DF2\u6709\u65B9\u76D2\u540D\u6216 UUID\uFF08\u4FDD\u7559\u5200\u5177\u539F\u7269\uFF09\u3002trim \u7528\u4E00\u4E2A\u5200\u5177\u88C1\u5207\u3002
\u5E76\u96C6 union \u6309 ids \u987A\u5E8F\u4FDD\u7559\u91CD\u53E0\u4F53\u79EF\uFF0C\u79FB\u9664\u5B8C\u5168\u88AB\u8986\u76D6\u7684\u76D2\uFF1B\u4EA4\u96C6 intersection \u53D6 ids \u4E0E\u53EF\u9009 tools \u7684\u516C\u5171\u90E8\u5206\uFF0C\u7ED3\u679C\u4FDD\u7559\u5728 ids[0]\uFF0C\u79FB\u9664\u5176\u4F59 ids\u3002
\u5355\u76D2\uFF1Ahollow \u638F\u7A7A\u6216 shell \u5916\u58F3\u586B thickness\uFF0C\u53EF open:["up"]\uFF1Binset \u51F9\u69FD\u586B face\u3001margin\u3001depth\uFF1Bbevel \u5341\u4E8C\u8FB9\u9636\u68AF\u5012\u89D2\u586B width\u3001steps(1\u20135\uFF0C\u9ED8\u8BA42)\u3002
\u540C\u7236\u7EC4\u3001\u540C\u5C40\u90E8\u8F74\u7CFB\u3001\u65E0\u81A8\u80C0\u62C9\u4F38\uFF0C\u683C\u5F0F\u987B\u652F\u6301\u9010\u9762 UV\u3002\u4FDD\u7559\u539F\u5916\u8868\u9762 UV\uFF0C\u5207\u9762\u6295\u5F71\u540C\u5411\u7EB9\u7406\u3002maxCubes \u9ED8\u8BA4256\uFF0C\u4E0A\u9650512\uFF1Bpage \u4ECE0\u8D77\u6BCF\u987512\u76D2\u3002`;
  var axes6 = ["x", "y", "z"];
  var sides3 = [["west", "east"], ["down", "up"], ["north", "south"]];
  var names = sides3.flat();
  var options3 = { difference: ["tools"], union: [], intersection: ["tools"], trim: ["tools"], hollow: ["thickness", "open"], shell: ["thickness", "open"], inset: ["face", "margin", "depth"], bevel: ["width", "steps"] };
  function check4(ok, message) {
    if (!ok) throw Error(message);
  }
  function vector9(v, n = 3) {
    return Array.isArray(v) && v.length === n && v.every(Number.isFinite);
  }
  function validateBox(box2, label5) {
    check4(vector9(box2?.from) && vector9(box2.to) && box2.to.every((v, i) => v > box2.from[i]) && Number.isFinite(volume(box2)), `${label5} \u9700\u6709\u9650\u7684 from\u3001to \u4E09\u7EF4\u5750\u6807\uFF0C\u9010\u8F74 to > from`);
  }
  function volume(box2) {
    return box2.to.reduce((p, x, i) => p * (x - box2.from[i]), 1);
  }
  function bounds2(from, to) {
    return { from: [...from], to: [...to] };
  }
  function overlap(a, b) {
    const from = a.from.map((v, i) => Math.max(v, b.from[i])), to = a.to.map((v, i) => Math.min(v, b.to[i]));
    return to.every((v, i) => v > from[i]) ? { from, to } : null;
  }
  function combine(cells) {
    for (let axis2 = 0; axis2 < 3; axis2++) {
      const u = (axis2 + 1) % 3, v = (axis2 + 2) % 3;
      const compare3 = (a, b) => a.from[u] - b.from[u] || a.to[u] - b.to[u] || a.from[v] - b.from[v] || a.to[v] - b.to[v];
      cells.sort((a, b) => compare3(a, b) || a.from[axis2] - b.from[axis2]);
      const merged = [];
      for (const cell2 of cells) {
        const prev = merged.at(-1);
        if (prev && compare3(prev, cell2) === 0 && prev.to[axis2] === cell2.from[axis2]) prev.to[axis2] = cell2.to[axis2];
        else merged.push(cell2);
      }
      cells = merged;
    }
    return cells;
  }
  function partition(box2, planes, keep) {
    const cuts = Object.fromEntries(axes6.map((key, i) => [key, planes.map((p) => p[i])]));
    const cells = splitBox({ from: box2.from, to: box2.to, faces: {} }, cuts);
    return combine(cells.filter(keep));
  }
  function subtract2(box2, tools) {
    const hits = tools.map((t) => overlap(box2, t)).filter(Boolean);
    if (!hits.length) return [bounds2(box2.from, box2.to)];
    return partition(box2, hits.flatMap((t) => [t.from, t.to]), (c) => !hits.some((t) => c.from.every((x, i) => x >= t.from[i] && c.to[i] <= t.to[i])));
  }
  function machine(box2, args, tools) {
    const { op, thickness, open = [], width, steps = 2, margin, depth, face: face2 } = args;
    const positive2 = (n, k) => check4(Number.isFinite(n) && n > 0, `${k} \u9700\u8981\u6B63\u7684\u6709\u9650\u6570\u503C`);
    if (op === "difference") return subtract2(box2, tools);
    if (op === "trim" || op === "intersection") {
      const common3 = tools.reduce((a, b) => a && overlap(a, b), box2);
      return common3 ? [common3] : [];
    }
    if (op === "bevel") {
      positive2(width, "width");
      check4(Number.isInteger(steps) && steps >= 1 && steps <= 5, "steps \u9700\u4E3A 1\u20135 \u7684\u6574\u6570");
      check4(box2.to.every((v, i) => v - box2.from[i] > 2 * width), "\u5012\u89D2 width \u987B\u5C0F\u4E8E\u6700\u77ED\u8FB9\u7684\u4E00\u534A");
      const pitch = width / steps, planes = [];
      for (let n = 1; n <= steps; n++) planes.push(box2.from.map((x) => x + n * pitch), box2.to.map((x) => x - n * pitch));
      check4(planes.every((p) => p.every((x, i) => x > box2.from[i] && x < box2.to[i])), "\u5012\u89D2\u5C3A\u5BF8\u4F4E\u4E8E\u53EF\u8868\u793A\u7CBE\u5EA6");
      return partition(box2, planes, (c) => {
        const d = c.from.map((x, i) => Math.round(Math.min(x - box2.from[i], box2.to[i] - c.to[i]) / pitch)).sort((a, b) => a - b);
        return d[0] + d[1] >= steps;
      });
    }
    const cut = bounds2(box2.from, box2.to);
    if (op === "inset") {
      positive2(margin, "margin");
      positive2(depth, "depth");
      check4(names.includes(face2), "face \u9700\u4E3A north/south/east/west/up/down");
      for (const [i, pair3] of sides3.entries()) {
        if (pair3[0] === face2) cut.to[i] = cut.from[i] + depth;
        else if (pair3[1] === face2) cut.from[i] = cut.to[i] - depth;
        else {
          cut.from[i] += margin;
          cut.to[i] -= margin;
        }
      }
      check4(cut.from.every((x, i) => x < cut.to[i] && cut.to[i] - x < box2.to[i] - box2.from[i]), "margin \u9700\u5C0F\u4E8E\u9762\u6700\u77ED\u8FB9\u4E00\u534A\uFF0Cdepth \u987B\u5C0F\u4E8E\u6CD5\u5411\u539A\u5EA6");
    } else {
      positive2(thickness, "thickness");
      check4(Array.isArray(open) && open.length < 6 && open.every((k) => names.includes(k)) && new Set(open).size === open.length, "open \u9700\u4E3A\u4E0D\u91CD\u590D\u9762\u540D\u6570\u7EC4\uFF0C\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u58C1\u9762");
      for (const [i, [low, high]] of sides3.entries()) {
        if (!open.includes(low)) {
          if (op === "shell") box2.from[i] -= thickness;
          else cut.from[i] += thickness;
        }
        if (!open.includes(high)) {
          if (op === "shell") box2.to[i] += thickness;
          else cut.to[i] -= thickness;
        }
      }
      validateBox(box2, "\u5916\u58F3 thickness");
      validateBox(cut, "\u5185\u8154 thickness");
    }
    return subtract2(box2, [cut]);
  }
  function covered(part, parts, axis2, high) {
    const plane2 = (high ? part.to : part.from)[axis2], u = (axis2 + 1) % 3, v = (axis2 + 2) % 3;
    const area2 = (part.to[u] - part.from[u]) * (part.to[v] - part.from[v]);
    let total = 0;
    for (const p of parts) {
      if ((high ? p.from : p.to)[axis2] !== plane2) continue;
      const span = (i) => Math.max(0, Math.min(p.to[i], part.to[i]) - Math.max(p.from[i], part.from[i]));
      total += span(u) * span(v);
    }
    return total >= area2 * (1 - 1e-12);
  }
  function crop(part, source, box2) {
    const cuts = Object.fromEntries(axes6.map((key, i) => [key, [part.from[i], part.to[i]]]));
    return splitBox({ from: box2.from, to: box2.to, faces: source.faces }, cuts).find((c) => c.from.every((x, i) => x === part.from[i])).faces;
  }
  function project(part, parts, source, box2, intersect) {
    const faces2 = crop(part, source, box2);
    for (const [axis2, pair3] of sides3.entries()) for (const [high, key] of pair3.entries()) {
      const edge = high ? "to" : "from";
      const owner = intersect?.find((c) => c[edge][axis2] === part[edge][axis2]) ?? source;
      if (owner !== source) faces2[key] = crop(part, owner, owner)[key];
      const original = owner.faces[key], f = faces2[key];
      f.rotation = original.rotation ?? 0;
      f.cullface = f.inside ? "" : original.cullface ?? "";
      f.hidden = covered(part, parts, axis2, high);
      f.texture = f.hidden ? null : f.inside ? original.texture ?? false : original.texture;
    }
    return faces2;
  }
  function plan4(args, find2) {
    const { op, ids: ids2, tools = [], apply: apply2 = false, maxCubes = 256, page: page2 = 0 } = args;
    check4(typeof op === "string" && Object.hasOwn(options3, op), `op \u53EF\u9009 ${Object.keys(options3).join("/")}`);
    const allowed2 = ["op", "ids", "apply", "maxCubes", "page", ...options3[op]];
    for (const k of Object.keys(args)) check4(allowed2.includes(k), `${op} \u4E0D\u652F\u6301\u53C2\u6570 ${k}`);
    check4(typeof apply2 === "boolean", "apply \u987B\u4E3A\u5E03\u5C14\u503C");
    check4(Number.isSafeInteger(page2) && page2 >= 0 && !(apply2 && page2), "page \u4ECE 0 \u5F00\u59CB\uFF0C\u63D0\u4EA4\u65F6\u8BF7\u7701\u7565");
    check4(Number.isInteger(maxCubes) && maxCubes >= 1 && maxCubes <= 512, "maxCubes \u9700\u4E3A 1\u2013512 \u7684\u6574\u6570");
    check4(Array.isArray(ids2) && ids2.length > 0 && ids2.length <= 64, "ids \u9700\u5305\u542B 1\u201364 \u4E2A\u65B9\u76D2\u540D\u79F0\u6216 UUID");
    check4(Array.isArray(tools) && tools.length <= 64, "tools \u987B\u4E3A\u81F3\u591A 64 \u4E2A\u5200\u5177\u7684\u6570\u7EC4");
    if (op === "union") check4(ids2.length >= 2, "union \u81F3\u5C11\u9700\u8981\u4E24\u4E2A ids");
    else if (op === "intersection") check4(ids2.length + tools.length >= 2, "intersection \u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u64CD\u4F5C\u6570");
    else check4(ids2.length === 1, `${op} \u7684 ids \u4EC5\u586B\u4E00\u4E2A\u76EE\u6807\u65B9\u76D2`);
    if (op === "difference") check4(tools.length > 0, "difference \u9700\u8981\u975E\u7A7A tools");
    if (op === "trim") check4(tools.length === 1, "trim \u9700\u8981\u4E00\u4E2A tools \u88C1\u5207\u6846");
    check4(!Format.box_uv || Format.optional_box_uv, "\u5F53\u524D\u683C\u5F0F\u4EC5\u652F\u6301\u76D2\u5F0F UV\uFF1Bcsg \u9700\u8981\u9010\u9762 UV");
    const get = (id2, label5) => {
      check4(typeof id2 === "string" && id2.trim(), `${label5} \u9700\u8981\u540D\u79F0\u6216 UUID`);
      return find2(Cube.all, id2, label5);
    };
    const sources2 = ids2.map((id2, i) => get(id2, `ids[${i}]`)), base = sources2[0];
    const cutters = tools.map((t, i) => {
      if (typeof t === "string") return get(t, `tools[${i}]`);
      check4(t && typeof t === "object" && Object.keys(t).every((k) => k === "from" || k === "to"), `tools[${i}] \u4EC5\u652F\u6301\u540D\u79F0\u3001UUID \u6216 {from,to}`);
      validateBox(t, `tools[${i}]`);
      return t;
    });
    const named = [...sources2, ...cutters.filter((_, i) => typeof tools[i] === "string")];
    check4(new Set(named).size === named.length, "ids \u6216 tools \u91CD\u590D\u5F15\u7528\u540C\u4E00\u65B9\u76D2");
    const zero2 = [0, 0, 0], rotation2 = base.rotation ?? zero2;
    const same = (a, b) => vector9(a) && vector9(b) && a.every((x, i) => x === b[i]);
    for (const c of named) {
      validateBox(c, c.name);
      check4(!c.inflate && !c.rescale && !c.stretch?.some((v) => v !== 1), `${c.name} \u5B58\u5728 inflate/rescale/stretch\uFF0C\u9700\u5148\u53D6\u6D88\u81A8\u80C0\u6216\u62C9\u4F38`);
      check4(c.parent === base.parent && same(rotation2, c.rotation ?? zero2) && (!rotation2.some(Boolean) || same(c.origin ?? zero2, base.origin ?? zero2)), `${c.name} \u9700\u540C\u7236\u7EC4\u3001\u540C\u65CB\u8F6C\uFF0C\u975E\u96F6\u65CB\u8F6C\u65F6\u8FD8\u987B\u540C\u8F74\u5FC3`);
    }
    for (const c of sources2) {
      for (let node = c; node && node !== "root"; node = node.parent) check4(!node.locked, `\u65B9\u76D2 ${c.name} \u6216\u5176\u7236\u7EA7\u5DF2\u9501\u5B9A`);
      for (const k of names) {
        const f = c.faces?.[k];
        check4(vector9(f?.uv, 4) && [0, 90, 180, 270].includes(f.rotation ?? 0), `${c.name}.${k} \u9700\u8981\u6709\u6548 UV \u4E0E 90\xB0 \u500D\u6570\u65CB\u8F6C`);
      }
    }
    const parts = [], removed = [], blockers = [], frames2 = [];
    for (const [i, c] of sources2.entries()) {
      const box2 = bounds2(c.from, c.to);
      frames2.push(box2);
      const chunks = op === "union" ? subtract2(box2, sources2.slice(0, i)) : i ? [] : machine(box2, args, [...sources2.slice(1), ...cutters]);
      if (!chunks.length) removed.push(c.uuid);
      for (const p of chunks) parts.push({ source: i, from: p.from, to: p.to });
    }
    if (!parts.length) blockers.push("\u7ED3\u679C\u4E3A\u7A7A\uFF0C\u62D2\u7EDD\u6E05\u7A7A\u76EE\u6807");
    if (parts.length > maxCubes) blockers.push(`\u9700\u8981 ${parts.length} \u76D2\uFF0C\u8D85\u8FC7 maxCubes=${maxCubes}`);
    if (parts.some((p) => p.from.some((x, i) => +x.toFixed(5) >= +p.to[i].toFixed(5)))) blockers.push("\u5BFC\u51FA\u4FDD\u7559 5 \u4F4D\u5C0F\u6570\u540E\u51FA\u73B0\u96F6\u539A\u5EA6");
    if (Format.integer_size && parts.some((p) => p.from.some((x, i) => Math.abs(p.to[i] - x - Math.round(p.to[i] - x)) > 1e-7))) blockers.push("\u5F53\u524D\u683C\u5F0F\u9700\u8981\u6574\u6570\u5C3A\u5BF8");
    if (["java_block", "java_item"].includes(Format.id) && parts.some((p) => [...p.from, ...p.to].some((x) => x < -16 || x > 32))) blockers.push("Java \u5750\u6807\u9650\u5236\u4E3A [-16,32]");
    const report = { op, canApply: !blockers.length, applied: false, count: parts.length, maxCubes, volume: parts.reduce((n, c) => n + volume(c), 0), removed, retainedTools: named.slice(sources2.length).map((c) => c.uuid), blockers };
    if (op === "bevel") report.stepSize = args.width / (args.steps ?? 2);
    if (!blockers.length) {
      let hidden = 0, projected = 0;
      for (const p of parts) {
        const c = sources2[p.source];
        p.faces = project(p, parts, c, frames2[p.source], op === "intersection" ? sources2 : null);
        if (same(p.from, c.from) && same(p.to, c.to) && names.every((key) => p.faces[key].texture === c.faces[key].texture)) {
          p.unchanged = true;
          p.uuid = c.uuid;
        }
        for (const f of Object.values(p.faces)) if (f.hidden) hidden++;
        else if (f.inside) projected++;
      }
      Object.assign(report, { hidden, projected, unchanged: !removed.length && parts.every((p) => p.unchanged) });
    }
    return { report, sources: sources2, parts };
  }
  function registerCsg({ add: add4, change: change2, find: find2, info: info2, fullPlan = false }) {
    add4("csg", help3, (args = {}) => {
      const { report, sources: sources2, parts } = plan4(args, find2);
      const offset = (args.page ?? 0) * 12;
      const result = () => {
        const page2 = report.applied || fullPlan ? parts : parts.slice(offset, offset + 12);
        return info2({ ...report, parts: page2.map(({ source, from, to, uuid }) => ({ source: sources2[source].name, from, to, uuid })), next: !report.applied && offset + 12 < parts.length ? offset / 12 + 1 : null });
      };
      if (!args.apply || report.unchanged) return result();
      check4(report.canApply, `csg \u672A\u63D0\u4EA4\uFF1A${report.blockers.join("\uFF1B")}`);
      const aspects = { elements: sources2.slice(), outliner: true };
      const usedNames = new Set(Cube.all.map((c) => c.name));
      return change2(aspects, `Cube ${args.op}`, () => {
        for (const [i, c] of sources2.entries()) {
          const pieces = parts.filter((p) => p.source === i);
          if (!pieces.length) {
            c.remove();
            continue;
          }
          if (pieces[0].unchanged) continue;
          const data = c.getSaveCopy();
          delete data.uuid;
          let index2 = 1;
          for (const [j, p] of pieces.entries()) {
            let target = c;
            if (j) {
              let name;
              do {
                name = `${c.name}_${++index2}`;
              } while (usedNames.has(name));
              usedNames.add(name);
              target = new Cube({ ...data, name });
              aspects.elements.push(target);
            }
            target.box_uv = false;
            target.autouv = 0;
            target.from = p.from.slice();
            target.to = p.to.slice();
            for (const [key, f] of Object.entries(p.faces)) {
              const face2 = target.faces[key];
              face2.uv = f.uv;
              face2.texture = f.texture;
              face2.rotation = f.rotation;
              face2.cullface = f.cullface;
            }
            if (j) target.addTo(c.parent).init();
            check4(p.from.every((x, i2) => target.from[i2] === x && target.to[i2] === p.to[i2]) && !target.box_uv, `\u5F53\u524D\u683C\u5F0F\u65E0\u6CD5\u4FDD\u7559 ${target.name} \u7684\u51E0\u4F55\u6216\u9010\u9762 UV`);
            target.preview_controller.updateGeometry(target);
            target.preview_controller.updateUV(target);
            p.uuid = target.uuid;
          }
        }
        report.applied = true;
        return result();
      }, true);
    });
  }

  // desktop/reference.js
  var help4 = `\u53EA\u8BFB\u6B63\u4EA4\u53C2\u8003\u56FE\u3002\u5355\u72EC\u8C03\u7528 bb_call\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A PNG\u3002op:inspect \u9884\u89C8\u4E0E\u63D0\u53D6\u8F6E\u5ED3\u8303\u56F4\uFF1Bcalibrate \u6821\u51C6\uFF1Bcompare\uFF08\u9ED8\u8BA4\uFF09\u4E0E\u5F53\u524D\u53EF\u89C1 Cube \u5B9E\u4F53\u8F6E\u5ED3\u5BF9\u7167\uFF0C\u5FFD\u7565\u8D34\u56FE\u900F\u660E\u5EA6\u3001\u975E\u65B9\u76D2\u3002
\u793A\u4F8B\uFF1A{"name":"reference","args":{"op":"compare","path":"front.png","view":"front","anchors":[{"point":[0,0,0],"pixel":[128,240]},{"point":[0,16,0],"pixel":[128,80]}],"points":[{"name":"\u773C","pixel":[105,65]}]}}
view:front\uFF08\u9ED8\u8BA4\uFF0C\u4ECE \u2212Z \u770B\uFF09\u3001back\u3001side/right\uFF08+X\uFF09\u3001left\u3001top\u3001bottom\u3002anchors \u7528 2\u201332 \u5BF9\u6A21\u578B XYZ \u4E0E\u539F\u56FE\u50CF\u7D20\u62DF\u5408\u5E73\u79FB\u3001\u7EDF\u4E00\u7F29\u653E\u548C\u65CB\u8F6C\uFF1B\u4E5F\u53EF\u76F4\u63A5\u4F20 scale\uFF08\u50CF\u7D20/\u6A21\u578B\u5355\u4F4D\uFF09\u3001origin\uFF08\u539F\u70B9\u50CF\u7D20\uFF0C\u9ED8\u8BA4\u56FE\u5FC3\uFF09\u3001rotation\uFF08\u987A\u65F6\u9488\u5EA6\uFF09\u3002\u6821\u51C6\u7ED3\u679C\u53EF\u590D\u7528\u3002
points \u6700\u591A 32 \u4E2A {name?,pixel:[u,v],point?:[x,y,z]}\uFF0C\u8FD4\u56DE\u6A21\u578B\u5E73\u9762\u4F4D\u7F6E\uFF08\u6DF1\u5EA6 null\uFF09\u53CA\u4E0E\u5DF2\u77E5\u70B9\u7684\u6295\u5F71\u5DEE\u3002region:[\u5DE6,\u4E0A,\u5BBD,\u9AD8] \u53EA\u6BD4\u8F83\u88C1\u526A\u533A\uFF0C\u50CF\u7D20\u4ECD\u6309\u539F\u56FE\u5DE6\u4E0A\u89D2\u3002ids \u9650\u5B9A\u65B9\u76D2\u6216\u7EC4\u540D/UUID\u3002rows:[\u50CF\u7D20\u884C,\u2026] \u67E5\u8BE2\u6700\u591A 32 \u884C\u7684\u5DE6\u53F3\u5916\u8F6E\u5ED3\u3002
\u900F\u660E\u80CC\u666F\u9ED8\u8BA4 alpha\u2265128\uFF0C\u5B9E\u8272\u80CC\u666F\u4F20 background:"#ffffff"\u3001tolerance:16\u3002mode:heatmap \u84DD\u7F3A\u7EA2\u591A\uFF0Coverlay \u53E0\u52A0\uFF0Copacity:0\u20131\u3002\u5206\u6790\u957F\u8FB9\u6700\u591A 1024\uFF0C\u504F\u5DEE\u4E3A\u91C7\u6837\u8FD1\u4F3C\uFF0C\u88C1\u526A\u5916\u4E0D\u8BA1\u3002`;
  var axes7 = { front: [-1, -2], back: [1, -2], side: [-3, -2], right: [-3, -2], left: [3, -2], top: [1, 3], bottom: [-1, 3] };
  var round3 = (n) => +n.toFixed(5);
  function vector10(value, length3, label5) {
    if (!Array.isArray(value) || value.length !== length3 || !value.every(Number.isFinite)) throw Error(`${label5} \u9700\u4E3A ${length3} \u4E2A\u6709\u9650\u6570\u503C`);
    return value;
  }
  function camera({ view = "front", anchors, scale: scale2, origin, rotation: rotation2 }, w, h) {
    if (typeof view !== "string" || !Object.hasOwn(axes7, view)) throw Error("view \u652F\u6301 front/back/side/right/left/top/bottom");
    const plane2 = (xyz4) => axes7[view].map((axis2) => Math.sign(axis2) * xyz4[Math.abs(axis2) - 1]);
    let a, b, pairs2;
    if (anchors !== void 0) {
      if ([scale2, origin, rotation2].some((x2) => x2 !== void 0)) throw Error("anchors \u4E0E scale\u3001origin\u3001rotation \u4E0D\u80FD\u540C\u65F6\u4F20\u5165");
      if (!Array.isArray(anchors) || anchors.length < 2 || anchors.length > 32) throw Error("anchors \u9700\u4E3A 2\u201332 \u5BF9\u6821\u51C6\u70B9");
      pairs2 = anchors.map((p, i) => [
        ...plane2(vector10(p?.point, 3, `anchors[${i}].point`)),
        ...vector10(p?.pixel, 2, `anchors[${i}].pixel`)
      ]);
      const [x, y, u2, v2] = pairs2[0].map((_, i) => pairs2.reduce((sum, p) => sum + p[i], 0) / pairs2.length);
      let dot4 = 0, cross5 = 0, norm = 0;
      for (const [px, py, pu, pv] of pairs2) {
        norm += (px - x) ** 2 + (py - y) ** 2;
        dot4 += (px - x) * (pu - u2) + (py - y) * (pv - v2);
        cross5 += (px - x) * (pv - v2) - (py - y) * (pu - u2);
      }
      if (!norm) throw Error("anchors \u7684\u6A21\u578B\u70B9\u5728\u5F53\u524D\u89C6\u56FE\u91CD\u5408\uFF0C\u8BF7\u9009\u62E9\u6295\u5F71\u5206\u5F00\u7684\u70B9");
      a = dot4 / norm;
      b = cross5 / norm;
      scale2 = Math.hypot(a, b);
      rotation2 = Math.atan2(b, a) * 180 / Math.PI;
      origin = [u2 - a * x + b * y, v2 - b * x - a * y];
    } else {
      if (origin === void 0) origin = [w / 2, h / 2];
      if (rotation2 === void 0) rotation2 = 0;
      if (!Number.isFinite(rotation2)) throw Error("rotation \u9700\u4E3A\u6709\u9650\u5EA6\u6570");
      a = scale2 * Math.cos(rotation2 * Math.PI / 180);
      b = scale2 * Math.sin(rotation2 * Math.PI / 180);
    }
    if (!Number.isFinite(scale2) || !(scale2 > 0) || !Number.isFinite(scale2 ** 2) || scale2 ** 2 === 0 || !Number.isFinite(a + b)) throw Error("\u9700\u6307\u5B9A\u6B63\u6570 scale\uFF08\u50CF\u7D20/\u6A21\u578B\u5355\u4F4D\uFF09\u6216\u63D0\u4F9B\u6709\u6548 anchors");
    const [u, v] = vector10(origin, 2, "origin");
    const project3 = ([x, y]) => [u + a * x - b * y, v + b * x + a * y];
    const unproject = ([px, py]) => {
      const xyz4 = [null, null, null];
      const xy = [(px - u) * a + (py - v) * b, (py - v) * a - (px - u) * b];
      axes7[view].forEach((axis2, i) => {
        xyz4[Math.abs(axis2) - 1] = round3(Math.sign(axis2) * xy[i] / scale2 ** 2);
      });
      return xyz4;
    };
    const errors = pairs2?.map(([x, y, px, py]) => {
      const [tx, ty] = project3([x, y]);
      return Math.hypot(px - tx, py - ty);
    });
    return {
      calibration: { view, scale: scale2, origin, rotation: rotation2 },
      maxResidualPx: errors && round3(Math.max(...errors)),
      project: (xyz4) => project3(plane2(xyz4)),
      unproject
    };
  }
  async function decode(data) {
    if (typeof data !== "string" || !data.startsWith("iVBORw0KGgo") || data.length < 32 || data.length > 11184812) throw Error("\u8BF7\u5355\u72EC\u8C03\u7528 reference\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A\u4E2D\u4E0D\u8D85\u8FC7 8 MiB \u7684 PNG");
    let header;
    try {
      header = atob(data.slice(0, 32));
    } catch {
      throw Error("PNG \u5934\u65E0\u6548");
    }
    const bytes = new DataView(Uint8Array.from(header, (c) => c.charCodeAt(0)).buffer);
    const w = bytes.getUint32(16), h = bytes.getUint32(20);
    if (!w || !h || Math.max(w, h) > 4096 || header.slice(12, 16) !== "IHDR") throw Error("PNG \u5934\u65E0\u6548\u6216\u5C3A\u5BF8\u8D85\u51FA 1\u20134096 \u50CF\u7D20");
    const image = new Image();
    image.src = "data:image/png;base64," + data;
    try {
      await image.decode();
    } catch {
      throw Error("\u53C2\u8003 PNG \u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u6838\u5BF9\u6587\u4EF6");
    }
    if (image.width !== w || image.height !== h) throw Error("PNG \u89E3\u7801\u5C3A\u5BF8\u4E0E\u6587\u4EF6\u5934\u4E0D\u4E00\u81F4");
    return image;
  }
  function foreground(data, { alpha = 128, background, tolerance: tolerance2 = 16 }) {
    if (!Number.isInteger(alpha) || alpha < 1 || alpha > 255) throw Error("alpha \u9700\u4E3A 1\u2013255 \u6574\u6570");
    if (!Number.isInteger(tolerance2) || tolerance2 < 0 || tolerance2 > 255) throw Error("tolerance \u9700\u4E3A 0\u2013255 \u6574\u6570");
    if (background !== void 0 && (typeof background !== "string" || !/^#[a-f\d]{6}$/i.test(background))) throw Error("background \u9700\u4E3A #RRGGBB");
    const bg = background?.slice(1).match(/../g).map((hex) => parseInt(hex, 16));
    const mask = new Uint8Array(data.length / 4);
    for (let i = 0; i < mask.length; i++) {
      const j = i * 4;
      mask[i] = data[j + 3] >= alpha && (!bg || Math.max(Math.abs(data[j] - bg[0]), Math.abs(data[j + 1] - bg[1]), Math.abs(data[j + 2] - bg[2])) > tolerance2);
    }
    return mask;
  }
  function fillProjection(mask, width, height, points2) {
    points2.sort(([x, y], [u, v]) => x - u || y - v);
    const half = () => {
      const hull2 = [];
      for (const p of points2) {
        while (hull2.length >= 2) {
          const [x, y] = hull2.at(-2), [u, v] = hull2.at(-1);
          if ((u - x) * (p[1] - y) > (v - y) * (p[0] - x)) break;
          hull2.pop();
        }
        hull2.push(p);
      }
      hull2.pop();
      return hull2;
    };
    const hull = half();
    points2.reverse();
    hull.push(...half());
    const top = Math.max(0, Math.ceil(Math.min(...hull.map((p) => p[1])) - 0.5));
    const bottom = Math.min(height, Math.ceil(Math.max(...hull.map((p) => p[1])) - 0.5));
    for (let y = top; y < bottom; y++) {
      let left = width, right = 0, prev = hull.at(-1);
      for (const next of hull) {
        if (prev[1] > y + 0.5 !== next[1] > y + 0.5) {
          const x = prev[0] + (y + 0.5 - prev[1]) * (next[0] - prev[0]) / (next[1] - prev[1]);
          left = Math.min(left, x);
          right = Math.max(right, x);
        }
        prev = next;
      }
      if (left < right) mask.fill(1, y * width + Math.max(0, Math.ceil(left - 0.5)), y * width + Math.min(width, Math.ceil(right - 0.5)));
    }
  }
  function silhouette({ ids: ids2 }, find2, project3, { width, height, local }) {
    if (ids2 !== void 0 && (!Array.isArray(ids2) || !ids2.length || ids2.some((id2) => typeof id2 !== "string" || !id2))) throw Error("ids \u9700\u4E3A\u975E\u7A7A\u65B9\u76D2\u6216\u7EC4\u540D/UUID \u6570\u7EC4");
    const nodes2 = ids2 && [...Cube.all, ...Group.all];
    const selected = ids2 && new Set(ids2.map((id2, i) => find2(nodes2, id2, `ids[${i}]`)));
    const mask = new Uint8Array(width * height), point4 = new THREE.Vector3(), matrix = new THREE.Matrix4();
    const root = Project.model_3d;
    root.updateWorldMatrix(true, true);
    const inverse2 = root.matrixWorld.clone().invert();
    let cubes = 0, clipped = 0;
    for (const cube3 of Cube.all) {
      let included = !selected, visible4 = true;
      for (let node = cube3; node && node !== "root"; node = node.parent) {
        if (node.visibility === false || node.mesh?.visible === false) {
          visible4 = false;
          break;
        }
        if (selected?.has(node)) included = true;
      }
      if (!included || !visible4) continue;
      const positions = cube3.mesh?.geometry?.attributes?.position;
      if (!positions?.count) throw Error(`\u65B9\u76D2 ${cube3.name} \u7F3A\u5C11\u53EF\u6295\u5F71\u9876\u70B9`);
      matrix.multiplyMatrices(inverse2, cube3.mesh.matrixWorld);
      const points2 = [];
      for (let i = 0; i < positions.count; i++) {
        const p = local(project3(point4.fromBufferAttribute(positions, i).applyMatrix4(matrix).toArray()));
        if (!p.every(Number.isFinite)) throw Error(`\u65B9\u76D2 ${cube3.name} \u6295\u5F71\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u6821\u51C6\u548C\u6A21\u578B\u5750\u6807`);
        points2.push(p);
      }
      if (points2.some(([x, y]) => x < -1e-6 || y < -1e-6 || x > width + 1e-6 || y > height + 1e-6)) clipped++;
      fillProjection(mask, width, height, points2);
      cubes++;
    }
    if (!cubes) throw Error("\u672A\u627E\u5230\u53EF\u89C1\u65B9\u76D2\uFF0C\u8BF7\u68C0\u67E5 ids \u6216\u5148\u7528 op:inspect \u89C2\u5BDF\u53C2\u8003\u56FE");
    return { mask, cubes, clipped };
  }
  function bounds3(mask, { width, height, pixel }) {
    let x1 = width, y1 = height, x2 = 0, y2 = 0, count = 0;
    for (let i = 0; i < mask.length; i++) if (mask[i]) {
      const x = i % width, y = Math.floor(i / width);
      x1 = Math.min(x1, x);
      y1 = Math.min(y1, y);
      x2 = Math.max(x2, x + 1);
      y2 = Math.max(y2, y + 1);
      count++;
    }
    return { count, bounds: count ? [...pixel(x1, y1), ...pixel(x2, y2)] : null };
  }
  function outlineRows(mask, rows, { width, height, pixel, local }) {
    if (!Array.isArray(rows) || rows.length > 32) throw Error("rows \u9700\u4E3A\u6700\u591A 32 \u884C\u7684\u6570\u7EC4");
    return rows.map((y) => {
      const line = Math.floor(local([0, y + 0.5])[1]);
      if (!Number.isInteger(y) || line < 0 || line >= height) throw Error("rows \u9700\u4E3A region \u8303\u56F4\u5185\u7684\u539F\u56FE\u6574\u6570\u50CF\u7D20\u884C");
      const row = mask.subarray(line * width, (line + 1) * width);
      const left = row.indexOf(1), right = row.lastIndexOf(1);
      return [y, left < 0 ? null : pixel(left, 0)[0], right < 0 ? null : pixel(right + 1, 0)[0]];
    });
  }
  function showContour(bitmap, mask, w) {
    for (let i = 0; i < mask.length; i++) {
      if (mask[i] && (!(i % w) || i % w === w - 1 || !mask[i - 1] || !mask[i + 1] || !mask[i - w] || !mask[i + w])) {
        bitmap.data.set([51, 214, 222, 255], i * 4);
      }
    }
  }
  function distances(mask, { width, height, sx, sy }) {
    const d = new Float32Array(mask.length), diag = Math.hypot(sx, sy);
    for (let i = 0; i < d.length; i++) if (!mask[i]) d[i] = Infinity;
    for (const sign of [1, -1]) {
      for (let i = sign === 1 ? 0 : d.length - 1; i >= 0 && i < d.length; i += sign) {
        if (!d[i]) continue;
        const x = i % width, up = i - width * sign;
        if (x - sign >= 0 && x - sign < width) d[i] = Math.min(d[i], d[i - sign] + sx);
        if (up < 0 || up >= height) continue;
        d[i] = Math.min(d[i], d[up] + sy);
        if (x > 0) d[i] = Math.min(d[i], d[up - 1] + diag);
        if (x + 1 < width) d[i] = Math.min(d[i], d[up + 1] + diag);
      }
    }
    return d;
  }
  function compare(data, ref2, model, frame3, cam, { mode = "heatmap", opacity = 0.68 }) {
    if (!["heatmap", "overlay"].includes(mode)) throw Error("mode \u652F\u6301 heatmap \u6216 overlay");
    if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1) throw Error("opacity \u9700\u4E3A 0\u20131");
    const { width, pixel } = frame3, { scale: scale2 } = cam.calibration;
    const missing = distances(model, frame3), extra = distances(ref2, frame3);
    let overlap2 = 0, union = 0;
    const deficits = { count: 0, maxPx: 0 }, excess = { count: 0, maxPx: 0 };
    for (let i = 0; i < ref2.length; i++) {
      if (!ref2[i] && !model[i]) continue;
      union++;
      let color2;
      if (ref2[i] && model[i]) {
        overlap2++;
        color2 = [37, 207, 163];
      } else {
        const group = ref2[i] ? deficits : excess, distance3 = ref2[i] ? missing[i] : extra[i];
        group.count++;
        if (distance3 > group.maxPx) {
          const p = pixel(i % width + 0.5, Math.floor(i / width) + 0.5);
          Object.assign(group, { maxPx: distance3, pixel: p, plane: cam.unproject(p) });
        }
        const hot = Math.min(1, distance3 / Math.max(scale2, 1));
        color2 = ref2[i] ? [35, 180 - 100 * hot, 255] : [255, 170 - 120 * hot, 55];
        if (mode === "overlay" && ref2[i]) continue;
      }
      const j = i * 4, oldAlpha = data[j + 3] / 255 * (1 - opacity), alpha = opacity + oldAlpha;
      if (!alpha) continue;
      for (let k = 0; k < 3; k++) data[j + k] = (color2[k] * opacity + data[j + k] * oldAlpha) / alpha;
      data[j + 3] = alpha * 255;
    }
    for (const group of [deficits, excess]) {
      group.maxUnits = Number.isFinite(group.maxPx) ? round3(group.maxPx / scale2) : null;
      group.maxPx = Number.isFinite(group.maxPx) ? round3(group.maxPx) : null;
    }
    return { mode, legend: mode === "heatmap" ? "\u84DD\u7F3A/\u7EA2\u591A/\u7EFF\u91CD\u5408" : "\u539F\u56FE\u4E0A\u7EA2\u591A/\u7EFF\u91CD\u5408", iou: round3(overlap2 / union), overlap: overlap2, missing: deficits, extra: excess };
  }
  function registerReference({ add: add4, find: find2, info: info2 }) {
    add4("reference", help4, async (args) => {
      const { op = "compare", points: points2 = [] } = args;
      if (!["inspect", "calibrate", "compare"].includes(op)) throw Error("reference.op \u652F\u6301 inspect\u3001calibrate\u3001compare");
      if (!Array.isArray(points2) || points2.length > 32) throw Error("points \u9700\u4E3A\u4E0D\u8D85\u8FC7 32 \u4E2A\u7279\u5F81\u70B9\u7684\u6570\u7EC4");
      const project3 = Project, image = await decode(args.image);
      if (project3 !== Project) throw Error("\u53C2\u8003\u56FE\u89E3\u7801\u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u8BF7\u6838\u5BF9\u5DE5\u7A0B\u540E\u91CD\u8BD5");
      const { width: w, height: h } = image, { region = [0, 0, w, h] } = args;
      const [x, y, rw, rh] = vector10(region, 4, "region");
      if (!region.every(Number.isInteger) || x < 0 || y < 0 || rw < 1 || rh < 1 || x + rw > w || y + rh > h) throw Error(`region:[\u5DE6,\u4E0A,\u5BBD,\u9AD8] \u9700\u4E3A ${w}\xD7${h} \u539F\u56FE\u8303\u56F4\u5185\u7684\u6574\u6570`);
      const cam = op === "inspect" ? null : camera(args, w, h);
      const step = Math.max(1, rw / 1024, rh / 1024);
      const canvas = document.createElement("canvas");
      const width = canvas.width = Math.ceil(rw / step), height = canvas.height = Math.ceil(rh / step);
      const sx = rw / width, sy = rh / height;
      const frame3 = { width, height, sx, sy, local: ([u, v]) => [(u - x) / sx, (v - y) / sy], pixel: (i, j) => [round3(x + i * sx), round3(y + j * sy)] };
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, x, y, rw, rh, 0, 0, width, height);
      const bitmap = ctx.getImageData(0, 0, width, height), ref2 = foreground(bitmap.data, args);
      const reference = bounds3(ref2, frame3);
      if (!reference.count && op !== "compare") throw Error("\u533A\u57DF\u5185\u53C2\u8003\u524D\u666F\u4E3A\u7A7A\uFF0C\u8BF7\u68C0\u67E5 region\u3001background\u3001tolerance \u6216 alpha");
      const out = { op, imageSize: [w, h], region, sampleSize: [width, height], reference };
      if (args.rows !== void 0) reference.rows = outlineRows(ref2, args.rows, frame3);
      if (reference.count === ref2.length) out.warning = "\u53C2\u8003\u524D\u666F\u94FA\u6EE1\u533A\u57DF\uFF1B\u5B9E\u8272\u5E95\u56FE\u8BF7\u6307\u5B9A background \u548C tolerance";
      if (cam) Object.assign(out, { calibration: cam.calibration, maxResidualPx: cam.maxResidualPx });
      if (op === "compare") {
        const { mask, cubes, clipped } = silhouette(args, find2, cam.project, frame3);
        out.model = { cubes, clipped, ...bounds3(mask, frame3) };
        if (args.rows !== void 0) out.model.rows = outlineRows(mask, args.rows, frame3);
        if (!reference.count && !out.model.count) throw Error("\u533A\u57DF\u5185\u53C2\u8003\u4E0E\u6A21\u578B\u5747\u4E3A\u7A7A\uFF0C\u8BF7\u68C0\u67E5 region\u3001\u6821\u51C6\u548C\u524D\u666F\u9608\u503C");
        Object.assign(out, compare(bitmap.data, ref2, mask, frame3, cam, args));
      } else {
        showContour(bitmap, ref2, width);
      }
      ctx.putImageData(bitmap, 0, 0);
      if (op === "calibrate" && args.anchors) {
        for (const { point: point4, pixel } of args.anchors) {
          const [u, v] = frame3.local(pixel), [px, py] = frame3.local(cam.project(point4));
          ctx.fillStyle = "#ffe046";
          ctx.fillRect(u - 3, v - 3, 7, 7);
          ctx.strokeStyle = "#ff6042";
          ctx.beginPath();
          ctx.moveTo(u, v);
          ctx.lineTo(px, py);
          ctx.stroke();
          ctx.fillStyle = "#ff6042";
          ctx.fillRect(px - 1, py - 1, 3, 3);
        }
      }
      if (points2.length) out.points = points2.map((p, i) => {
        const pixel = vector10(p?.pixel, 2, `points[${i}].pixel`), [u, v] = frame3.local(pixel);
        if (u < 0 || v < 0 || u > width || v > height) throw Error(`points[${i}].pixel \u8D85\u51FA region \u8303\u56F4`);
        const feature = { index: i + 1, name: p.name, pixel, plane: cam?.unproject(pixel) };
        if (p.point !== void 0) {
          if (!cam) throw Error("points.point \u9700 op:calibrate \u6216 compare \u63D0\u4F9B\u6821\u51C6");
          const projected = cam.project(vector10(p.point, 3, `points[${i}].point`));
          feature.deltaPx = projected.map((n, j) => round3(n - pixel[j]));
          feature.errorUnits = round3(Math.hypot(...feature.deltaPx) / cam.calibration.scale);
          ctx.strokeStyle = "#ffe046";
          ctx.beginPath();
          ctx.moveTo(u, v);
          ctx.lineTo(...frame3.local(projected));
          ctx.stroke();
        }
        ctx.fillStyle = "#ffe046";
        ctx.fillRect(u - 2, v - 2, 5, 5);
        ctx.font = "bold 13px sans-serif";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#162028";
        ctx.strokeText(String(i + 1), u + 4, v);
        ctx.fillText(String(i + 1), u + 4, v);
        return feature;
      });
      return { ...info2(out), image: canvas.toDataURL("image/png").split(",")[1] };
    });
  }

  // desktop/generate.js
  var commonHelp = `op:plan\uFF08\u9ED8\u8BA4\uFF09\u53EA\u8BFB\u9884\u6F14\uFF0Cop:apply \u5199\u5165\u53EF\u7F16\u8F91\u7EBF\u6027\u952E\uFF0C\u4E00\u6B21\u64A4\u9500\u3002name \u65B0\u5EFA\u6216 animation_id \u4FEE\u6539\uFF0C\u4E8C\u9009\u4E00\u3002start \u9ED8\u8BA4 0 \u79D2\uFF0Cduration \u9ED8\u8BA4 1 \u79D2\uFF0Cfps \u9ED8\u8BA4 24\uFF081\u2013120\uFF09\uFF0Cloop \u53EF\u9009 once/loop/hold\u3002replace:true \u53EA\u66FF\u6362\u540C\u523B\u6570\u503C\u952E\uFF0C\u4E0D\u6E05\u9664\u5176\u4ED6\u952E\u3002\u6BCF\u6B21\u81F3\u591A 64 \u4E2A\u76EE\u6807\u3001\u6BCF\u8F68 3000 \u6BB5\u3001\u603B\u8BA1 16384 \u952E\u3002\u9884\u6F14\u7528 offset \u7FFB\u9875\uFF0C\u6BCF\u9875 6 \u8F68\u3002`;
  var generateHelp = `\u7A0B\u5E8F\u5316\u52A8\u753B\uFF1A${commonHelp}
\u793A\u4F8B\uFF1A{"name":"tail","mode":"wave","bones":["tail1","tail2"],"amplitude":[8,16],"axis":"y","phaseDelay":0.08,"duration":1.6,"period":1.6,"loop":"loop"}
bone\u3001bones\uFF08\u6709\u5E8F\u9AA8\u94FE\uFF09\u6216 controller \u4E09\u9009\u4E00\u3002channel:rotation/position/scale\uFF0C\u8F74 axis:x/y/z\uFF1Bamplitude \u4E3A\u6807\u91CF\u6216\u6BCF\u9AA8\u4E00\u503C\uFF0Cbase \u4E3A XYZ \u57FA\u503C\uFF1BphaseDelay \u4E3A\u76F8\u90BB\u76EE\u6807\u5EF6\u8FDF\u79D2\u6570\u3002
wave \u94FE\u5F0F\u6B63\u5F26\u6CE2\u3001spring \u963B\u5C3C\u5F39\u7C27\u3001recoil \u56DE\u5F39\u3001noise \u5E73\u6ED1\u566A\u58F0\u7528 period \u79D2\uFF1Bwave \u652F\u6301 phase \u5EA6\uFF0Cspring/recoil \u652F\u6301 damping\uFF0Cnoise \u652F\u6301\u6574\u6570 seed\u3002rotate \u5300\u901F\u65CB\u8F6C\u3001stagger \u4F9D\u6B21\u5C55\u5F00\uFF0Camplitude \u4E3A\u603B\u53D8\u5316\u91CF\u3002
drag \u62D6\u5C3E\u3001inertia \u60EF\u6027\u53CD\u5411\u504F\u79FB\uFF1Asource:{clip,bone,channel?,axis?,start?} \u4ECE\u5DF2\u6709\u7247\u6BB5\u91C7\u6837\u5C40\u90E8\u8FD0\u52A8\uFF0Clag \u4E3A\u8DDF\u968F\u65F6\u95F4\u5E38\u6570\uFF08\u79D2\uFF09\uFF0Camplitude \u4E3A\u500D\u7387\u3002
path \u8DEF\u5F84\u6309\u5F27\u957F\u91C7\u6837\uFF0Cpoints \u4F20\u76F8\u5BF9\u521D\u59CB\u4F4D\u7F6E\u7684 XYZ \u6570\u7EC4\uFF0Cinterpolation:linear/catmull/bezier\u3002\u793A\u4F8B\uFF1A{"name":"reach","mode":"path","controller":"hand_ik","points":[[0,0,0],[0,2,-1],[0,0,-4]],"interpolation":"bezier"}`;
  var gaitHelp = `\u591A\u8DB3\u6B65\u6001\uFF1A${commonHelp}
\u793A\u4F8B\uFF1A{"name":"walk","duration":1.2,"legs":[{"foot":"left_foot","phase":0},{"controller":"right_ik","phase":0.5}],"stride":5,"lift":1.5,"stanceRatio":0.62,"body":"torso","bob":0.3,"sway":0.25}
legs \u6BCF\u8DB3\u7528 foot \u6307\u5B9A\u672B\u7AEF\u9AA8\u7EC4\u6216\u5B9A\u4F4D\u5668\uFF0C\u81EA\u52A8\u627E\u552F\u4E00\u5DF2\u6709 IK\uFF1B\u4E5F\u53EF\u7528 controller \u76F4\u63A5\u6307\u5B9A\u5DF2\u6709 IK\u3002phase \u662F\u8D77\u59CB\u5468\u671F\u8FDB\u5EA6 [0,1)\uFF0C\u9ED8\u8BA4\u5747\u5206\uFF0Clift \u53EF\u9010\u8DB3\u8BBE\u7F6E\u3002\u65E0 IK \u65F6\u8BF7\u5148\u7528 rig \u7ED1\u5B9A\uFF1B\u4EC5\u72EC\u7ACB\u6ED1\u52A8\u8DB3\u53EF\u663E\u5F0F allowTranslation:true\u3002
\u539F\u5730\u5FAA\u73AF\u4E00\u5468\u671F\uFF0Cstride \u662F\u89D2\u8272\u6BCF\u5468\u671F\u5916\u90E8\u524D\u8FDB\u8DDD\u79BB\uFF0Cdirection \u662F\u52A8\u753B\u4F4D\u79FB\u901A\u9053\u7684 [X,Z] \u65B9\u5411\uFF0C\u9ED8\u8BA4 [0,-1]\u3002stanceRatio \u4E3A\u652F\u6491\u65F6\u95F4\u5360\u6BD4\u3002ground \u6307\u6839\u7EA7\u76EE\u6807\u7740\u5730 Y\uFF0C\u4E0D\u586B\u6CBF\u7528\u521D\u59CB\u9AD8\u5EA6\uFF1Bbody \u53EF\u914D bob \u8D77\u4F0F\uFF08\u9ED8\u8BA4 lift\xD70.15\uFF09\u3001sway \u4FA7\u79FB\u3001roll \u6446\u89D2\uFF08\u5EA6\uFF09\u3002\u9884\u6F14 stance \u5217\u51FA\u652F\u6491\u533A\u95F4\uFF0C\u4F7F\u7528\u72EC\u7ACB\u6839\u7EA7\u63A7\u5236\u5668\uFF0C\u63D0\u4EA4\u540E\u7528 bb_render(rig:true) \u68C0\u67E5\u5B9E\u9645\u4F38\u5C55\u548C\u8DB3\u5E95\u63A5\u89E6\u3002`;
  var common2 = "op name animation_id start duration fps loop replace offset";
  var modes3 = {
    wave: "period phase",
    spring: "period damping",
    recoil: "period damping",
    noise: "period seed",
    rotate: "",
    stagger: "",
    inertia: "source lag",
    drag: "source lag",
    path: "points interpolation"
  };
  var tau = Math.PI * 2;
  var frac = (n) => n - Math.floor(n);
  var round4 = (n) => Number(n.toFixed(9));
  var smooth = (t) => t * t * t * (10 + t * (6 * t - 15));
  var clamp = (t) => Math.max(0, Math.min(1, t));
  function fields5(input, allowed2, label5) {
    if (!input || typeof input !== "object" || Array.isArray(input)) throw Error(`${label5} \u9700\u4E3A\u5BF9\u8C61`);
    const keys = allowed2.split(" ");
    for (const k of Object.keys(input)) if (!keys.includes(k)) throw Error(`${label5} \u4E0D\u652F\u6301\u5B57\u6BB5 ${k}`);
  }
  function number2(v, key, min = -Infinity, max = Infinity) {
    if (!Number.isFinite(v) || v < min || v > max) throw Error(`${key} \u9700\u4E3A\u6709\u9650\u6570\u503C\uFF0C\u8303\u56F4 ${min}\u2013${max}`);
    return v;
  }
  function axisIndex(axis2) {
    const i = ["x", "y", "z"].indexOf(axis2);
    if (i < 0) throw Error("axis \u53EF\u9009 x\u3001y\u3001z");
    return i;
  }
  function id(v, key) {
    if (typeof v !== "string" || !v.trim()) throw Error(`${key} \u9700\u8981\u540D\u79F0\u6216 UUID`);
    return v;
  }
  function resolve3(list4, value, key) {
    id(value, key);
    const exact = list4.find((n) => n.uuid === value);
    if (exact) return exact;
    const matches = list4.filter((n) => n.name === value);
    if (matches.length !== 1) throw Error(`${key}\u300C${value}\u300D\u5339\u914D ${matches.length} \u9879\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216\u6539\u7528 UUID`);
    return matches[0];
  }
  function clock({ start = 0, duration = 1, fps = 24 }, count) {
    number2(start, "start", 0, 1e4);
    number2(duration, "duration", 0.01, 1e4 - start);
    number2(fps, "fps", 1, 120);
    const steps = Math.max(4, Math.ceil(duration * fps));
    if (steps > 3e3 || (steps + 1) * count > 16384) throw Error("\u5173\u952E\u5E27\u9884\u7B97\u8D85\u9650\uFF0C\u8BF7\u7F29\u77ED duration \u6216\u964D\u4F4E fps");
    const grid = Array.from({ length: steps + 1 }, (_, i) => duration * i / steps);
    function keys(value, events = []) {
      const required = [...new Map([...events, 0, duration].map((t) => [round4(t), t])).values()];
      const regular = grid.slice(1, -1).filter((t) => !required.some((e) => Math.abs(e - t) < 1001e-6));
      const times = regular.concat(required).sort((a, b) => a - b);
      return times.map((t) => ({ time: round4(start + t), value: value(t).map(round4) }));
    }
    return { grid, steps, duration, keys };
  }
  function pathValues({ points: points2, interpolation: interpolation2 = "linear" }, duration) {
    const sampled = samplePath({ mode: "path", points: points2, interpolation: interpolation2 });
    const path2 = interpolation2 === "linear" ? points2.filter((p, i) => !i || p.some((x, j) => x !== points2[i - 1][j])) : sampled;
    const distances2 = [0];
    for (let i = 1; i < path2.length; i++) {
      distances2.push(distances2[i - 1] + Math.hypot(...path2[i].map((x, j) => x - path2[i - 1][j])));
    }
    const length3 = number2(distances2.at(-1), "\u8DEF\u5F84\u957F\u5EA6", 1e-8);
    return {
      events: interpolation2 === "linear" ? distances2.slice(1, -1).map((d) => d / length3 * duration) : [],
      value(t) {
        if (t <= 0) return path2[0];
        if (t >= duration) return path2.at(-1);
        const d = length3 * t / duration;
        let l = 0, r = distances2.length - 1;
        while (r - l > 1) {
          const m = l + r >> 1;
          if (distances2[m] < d) l = m;
          else r = m;
        }
        const u = (d - distances2[l]) / (distances2[r] - distances2[l]);
        return path2[l].map((x, i) => x + u * (path2[r][i] - x));
      }
    };
  }
  function follow2(input, timing) {
    const { source, lag = 0.12 } = input;
    fields5(source, "clip bone channel axis start", "source");
    const { channel = "rotation", axis: axis2 = input.axis ?? "y", start = 0 } = source;
    const clip = resolve3(Animation.all, source.clip, "source.clip");
    const bone = resolve3(Group.all, source.bone, "source.bone");
    if (!["position", "rotation"].includes(channel)) throw Error("source.channel \u9700\u4E3A position \u6216 rotation");
    axisIndex(axis2);
    number2(start, "source.start", 0, clip.length);
    number2(lag, "lag", 1e-3, 1e4);
    const rest2 = bone.mesh?.["fix_" + channel];
    if (!rest2) throw Error(`\u9A71\u52A8\u9AA8 ${bone.name} \u5C1A\u672A\u5C31\u7EEA`);
    const factor = channel === "rotation" ? 180 / Math.PI : 1;
    const restore = preservePose(clip);
    let samples;
    try {
      samples = timing.grid.map((t) => {
        evaluatePose(clip, Math.min(clip.length, start + t));
        return number2((bone.mesh[channel][axis2] - rest2[axis2]) * factor, "\u9A71\u52A8\u503C");
      });
    } finally {
      restore();
    }
    const dt = timing.duration / timing.steps;
    const weight = -Math.expm1(-dt / lag);
    let response = samples[0];
    const values = samples.map((x, i) => {
      if (i) response += weight * (samples[i - 1] - response) + (1 - weight * lag / dt) * (x - samples[i - 1]);
      return response - (input.mode === "drag" ? samples[0] : x);
    });
    return (t) => {
      const f = clamp(t / timing.duration) * timing.steps;
      const i = Math.min(timing.steps - 1, Math.floor(f));
      return values[i] + (values[i + 1] - values[i]) * (f - i);
    };
  }
  function signal(input, timing, delay) {
    const { mode, period = timing.duration, phase = 0, damping = 5, seed = 1 } = input;
    if (mode === "drag" || mode === "inertia") return follow2(input, timing);
    if (mode === "stagger") return (t) => smooth(clamp(t / (timing.duration - delay)));
    if (mode === "rotate") return (t) => clamp(t / (timing.duration - delay));
    number2(period, "period", 1e-3);
    if (period * timing.steps < 4 * timing.duration - 1e-8) throw Error("\u6BCF\u5468\u671F\u81F3\u5C11\u9700\u8981 4 \u6BB5\uFF0C\u8BF7\u63D0\u9AD8 fps \u6216\u589E\u5927 period");
    if (mode === "wave") return (t) => Math.sin(tau * (t / period + number2(phase, "phase") / 360));
    if (mode === "noise") {
      if (!Number.isSafeInteger(seed)) throw Error("seed \u9700\u4E3A\u6574\u6570");
      const random = (i) => frac(Math.sin((i + seed) * 12.9898) * 43758.5453) * 2 - 1;
      return (t) => {
        const j = Math.floor(t / period);
        return random(j) + smooth(frac(t / period)) * (random(j + 1) - random(j));
      };
    }
    number2(damping, "damping", 0, 1e4);
    const w = tau / period;
    return (t) => Math.exp(-damping * Math.max(0, t)) * (mode === "recoil" ? t <= 0 ? 0 : Math.sin(w * t) : t <= 0 ? 1 : Math.cos(w * t) + damping / w * Math.sin(w * t));
  }
  function procedural(input) {
    const { mode, bone, bones, controller, phaseDelay = 0 } = input;
    if (typeof mode !== "string" || !Object.hasOwn(modes3, mode)) throw Error(`mode \u53EF\u9009 ${Object.keys(modes3).join("\u3001")}`);
    const path2 = mode === "path";
    fields5(input, `${common2} mode bone bones controller channel phaseDelay ${path2 ? "" : "axis amplitude base"} ${modes3[mode]}`, "generate");
    if ([bone, bones, controller].filter((v) => v !== void 0).length !== 1) throw Error("bone\u3001bones\u3001controller \u4E09\u9009\u4E00");
    const targets = bones === void 0 ? [controller ?? bone] : bones;
    if (!Array.isArray(targets) || !targets.length || targets.length > 64) throw Error("bones \u9700\u4E3A 1\u201364 \u4E2A\u6709\u5E8F\u9AA8\u540D\u6216 UUID");
    targets.forEach((v) => id(v, "\u76EE\u6807"));
    const channel = input.channel ?? (path2 || controller !== void 0 ? "position" : "rotation");
    if (path2 && channel !== "position" || mode === "rotate" && channel !== "rotation") throw Error(`mode:${mode} \u4E0D\u652F\u6301 ${channel}`);
    const timing = clock(input, targets.length);
    const delay = number2(phaseDelay, "phaseDelay", 0) * (targets.length - 1);
    if (delay >= timing.duration && mode !== "wave" && mode !== "noise") throw Error("\u94FE\u672B\u7AEF\u5EF6\u8FDF\u8FBE\u5230\u6216\u8D85\u8FC7 duration");
    const interval2 = timing.duration - delay;
    const curve3 = path2 ? pathValues(input, interval2) : null;
    const value = path2 ? null : signal(input, timing, delay);
    const { base = channel === "scale" ? [1, 1, 1] : [0, 0, 0], amplitude = mode === "rotate" ? 360 : 1 } = input;
    if (!Array.isArray(base) || base.length !== 3 || !base.every(Number.isFinite)) throw Error("base \u9700\u4E3A XYZ \u6570\u503C");
    if (Array.isArray(amplitude) && targets.length !== amplitude.length) throw Error("amplitude \u6570\u7EC4\u957F\u5EA6\u9700\u4E0E\u76EE\u6807\u6570\u91CF\u4E00\u81F4");
    const axis2 = axisIndex(input.axis ?? "y");
    return targets.map((target, i) => {
      const amount = number2(Array.isArray(amplitude) ? amplitude[i] : amplitude, "amplitude");
      const shift2 = i * phaseDelay;
      const events = ["wave", "noise"].includes(mode) ? [] : [shift2];
      if (path2 || mode === "stagger" || mode === "rotate") events.push(shift2 + interval2);
      if (path2) events.push(...curve3.events.map((t) => t + shift2));
      const keyframes = timing.keys((t) => {
        if (path2) return curve3.value(t - shift2);
        const result = base.slice();
        result[axis2] += amount * value(t - shift2);
        return result;
      }, events);
      return { ...controller === void 0 ? { bone: target } : { controller: target }, channel, keyframes };
    });
  }
  function footTarget(leg, fallback) {
    if (leg.foot === void 0 === (leg.controller === void 0)) throw Error("\u6BCF\u8DB3\u9700\u6307\u5B9A foot \u6216 controller\uFF0C\u4E8C\u9009\u4E00");
    const controls2 = globalThis.NullObject?.all ?? [];
    let control;
    if (leg.controller !== void 0) control = resolve3(controls2, leg.controller, "controller");
    else {
      const foot = resolve3([...Group.all, ...globalThis.Locator?.all ?? []], leg.foot, "foot");
      const matches = controls2.filter((n) => n.ik_target === foot.uuid);
      if (matches.length > 1) throw Error(`${foot.name} \u5339\u914D\u591A\u4E2A IK\uFF0C\u8BF7\u660E\u786E\u6307\u5B9A controller`);
      control = matches[0];
      if (!control && fallback && Group.all.includes(foot)) return { node: foot, binding: { bone: foot.uuid } };
    }
    if (!control?.ik_target) throw Error(`\u300C${leg.foot ?? leg.controller}\u300D\u6CA1\u6709 IK \u76EE\u6807\uFF0C\u8BF7\u5148\u7528 rig \u7ED1\u5B9A`);
    const animator = control.constructor.animator;
    if (animator?.getIKChain && !(animator.getIKChain(control)?.bones.length >= 2)) throw Error(`${control.name} \u7684 IK \u94FE\u65E0\u6548`);
    return { node: control, binding: { controller: control.uuid } };
  }
  function gait(input) {
    fields5(input, `${common2} legs stride direction lift stanceRatio ground body sway bob roll allowTranslation`, "gait");
    const { legs, stride = 4, direction: direction2 = [0, -1], lift = 1, stanceRatio = 0.6, ground, body, sway = 0, bob = body === void 0 ? 0 : lift * 0.15, roll = 0, allowTranslation = false } = input;
    if (!Array.isArray(legs) || !legs.length || legs.length > 64) throw Error("legs \u9700\u6307\u5B9A 1\u201364 \u6761\u817F");
    if (typeof allowTranslation !== "boolean") throw Error("allowTranslation \u9700\u4E3A\u5E03\u5C14\u503C");
    number2(stride, "stride", 0);
    number2(lift, "lift", 0);
    number2(stanceRatio, "stanceRatio", 0.01, 0.99);
    number2(sway, "sway");
    number2(bob, "bob");
    number2(roll, "roll");
    if (ground !== void 0) number2(ground, "ground");
    if (!Array.isArray(direction2) || direction2.length !== 2 || !direction2.every(Number.isFinite)) throw Error("direction \u9700\u4E3A [X,Z]");
    const norm = number2(Math.hypot(...direction2), "direction \u957F\u5EA6", 1e-8);
    const [x, z] = direction2.map((v) => v / norm);
    const { keys, duration } = clock(input, legs.length + Number(!!(bob || sway)) + Number(!!roll));
    const driven = /* @__PURE__ */ new Set();
    const tracks = legs.map((leg, i) => {
      fields5(leg, "foot controller phase lift", `legs[${i}]`);
      const { node, binding } = footTarget(leg, allowTranslation);
      const target = node.ik_target || node.uuid;
      if (driven.has(target)) throw Error(`legs[${i}] \u91CD\u590D\u9A71\u52A8\u540C\u4E00\u53EA\u8DB3`);
      driven.add(target);
      const phase = number2(leg.phase === void 0 ? i / legs.length : leg.phase, "phase", 0, 1);
      if (phase === 1) throw Error("phase \u5E94\u5C0F\u4E8E 1");
      const height = number2(leg.lift === void 0 ? lift : leg.lift, "lift", 0);
      const y = ground === void 0 ? 0 : ground - number2((node.position ?? node.origin)?.[1], "\u521D\u59CB\u9AD8\u5EA6");
      if (ground !== void 0 && node.parent && node.parent !== "root") throw Error("\u6307\u5B9A ground \u65F6\u63A7\u5236\u5668\u6216\u6ED1\u52A8\u8DB3\u9700\u76F4\u5C5E\u6839\u7EA7");
      const markers = [0, stanceRatio, (1 + stanceRatio) / 2].map((p) => duration * frac(p - phase));
      const keyframes = keys((t) => {
        const p = frac(phase + t / duration), u = clamp((p - stanceRatio) / (1 - stanceRatio));
        const d = stride * (stanceRatio / 2 - p + smooth(u));
        return [x * d, y + height * 16 * u * u * (1 - u) * (1 - u), z * d];
      }, markers);
      return { ...binding, channel: "position", keyframes };
    });
    if (body !== void 0) {
      id(body, "body");
      const events = Array.from({ length: 7 }, (_, i) => duration * (i + 1) / 8);
      if (bob || sway) tracks.push({ bone: body, channel: "position", keyframes: keys((t) => {
        const a = tau * t / duration, lateral = sway * Math.sin(a);
        return [-z * lateral, -bob * Math.cos(2 * a), x * lateral];
      }, events) });
      if (roll) tracks.push({ bone: body, channel: "rotation", keyframes: keys((t) => [0, 0, roll * Math.sin(tau * t / duration)], events) });
    } else if (bob || sway || roll) throw Error("bob\u3001sway\u3001roll \u9700\u6307\u5B9A body");
    return tracks;
  }
  function generateMotion(kind, args = {}) {
    if (!["generate", "gait"].includes(kind)) throw Error("\u9700\u6307\u5B9A generate \u6216 gait");
    const { op = "plan", name, animation_id, replace = false, loop, offset = 0 } = args;
    if (!["plan", "apply"].includes(op)) throw Error("op \u53EF\u9009 plan\u3001apply");
    if (typeof replace !== "boolean") throw Error("replace \u9700\u4E3A\u5E03\u5C14\u503C");
    if (!Number.isInteger(offset) || offset < 0 || op === "apply" && offset) throw Error("offset \u4EC5\u7528\u4E8E\u9884\u6F14\uFF0C\u9700\u4E3A\u975E\u8D1F\u6574\u6570");
    if (name === void 0 === (animation_id === void 0)) throw Error("name \u6216 animation_id \u4E8C\u9009\u4E00");
    const result = name !== void 0 ? { name: id(name, "name") } : { animation_id: id(animation_id, "animation_id") };
    if (loop !== void 0) result.loop = loop;
    else if (kind === "gait" && name !== void 0 && !args.start) result.loop = "loop";
    const tracks = kind === "gait" ? gait(args) : procedural(args);
    if (tracks.some((t) => t.keyframes.length > 3001) || tracks.reduce((n, t) => n + t.keyframes.length, 0) > 16384) throw Error("\u52A0\u5165\u4E8B\u4EF6\u952E\u540E\u8D85\u8FC7\u5173\u952E\u5E27\u9884\u7B97\uFF0C\u8BF7\u964D\u4F4E fps");
    for (const track of tracks) {
      track.interpolation = "linear";
      if (globalThis.Format?.id === "geckolib_model") track.easing = "linear";
    }
    return { ...result, replace, tracks };
  }
  function gaitSummary({ legs, start = 0, duration = 1, stanceRatio = 0.6 }, index2, node) {
    if (index2 >= legs.length) return {};
    const phase = legs[index2].phase ?? index2 / legs.length;
    const stance = [-phase, 1 - phase].map((p) => [Math.max(0, p), Math.min(1, p + stanceRatio)]).filter(([a, b]) => b > a).map((span) => span.map((p) => round4(start + p * duration)));
    return {
      stance,
      driver: node.ik_target ? "IK" : "\u6ED1\u52A8\u8DB3",
      ...node.parent && node.parent !== "root" && { warning: "\u975E\u6839\u7EA7\u76EE\u6807\uFF0C\u9700\u590D\u6838\u7236\u7EA7\u8FD0\u52A8\u5BF9\u652F\u6491\u7684\u5F71\u54CD" }
    };
  }
  function registerGenerate({ add: add4, info: info2, ops: ops2 }) {
    for (const [kind, help14] of [["generate", generateHelp], ["gait", gaitHelp]]) add4(kind, help14, (args = {}) => {
      const request = generateMotion(kind, args);
      if (args.op === "apply") return ops2.motion.run(request);
      const { target, name, tracks, length: length3, loop } = planMotion(request);
      const offset = args.offset ?? 0;
      const items = tracks.slice(offset, offset + 6).map(({ group, channel, keys }, index2) => ({
        target: group.name,
        channel,
        keys: keys.length,
        replace: keys.filter((k) => k.existing).length,
        ...kind === "gait" && gaitSummary(args, offset + index2, group),
        min: [0, 1, 2].map((i) => Math.min(...keys.map((k) => k.xyz[i]))),
        max: [0, 1, 2].map((i) => Math.max(...keys.map((k) => k.xyz[i]))),
        samples: [keys[0], keys[Math.floor(keys.length / 2)], keys.at(-1)].map((k) => [k.time, k.xyz])
      }));
      return info2({
        op: "plan",
        name: name ?? target.name,
        length: length3,
        loop: loop ?? target?.loop ?? "once",
        ...kind === "gait" && { speed: (args.stride ?? 4) / (args.duration ?? 1) },
        keys: tracks.reduce((n, t) => n + t.keys.length, 0),
        total: tracks.length,
        offset,
        items,
        next: offset + 6 < tracks.length ? offset + 6 : null
      });
    });
  }

  // desktop/contact.js
  var help5 = `\u52A8\u6001 IK \u63A5\u89E6\u9501\u5B9A\u3001\u8DDF\u968F\u4E0E\u6743\u91CD\u8FC7\u6E21\u3002op:plan\uFF08\u9ED8\u8BA4\uFF09\u53EA\u8BFB\u8BD5\u7B97\uFF0Cop:apply \u5199\u5DF2\u6709\u52A8\u753B\u4E2D\u539F\u751F IK \u63A7\u5236\u5668\u7684 position \u6570\u503C\u952E\uFF0C\u53EF\u64A4\u9500\u3002\u793A\u4F8B\uFF1A
{"op":"plan","clip":"animation.reload","fps":30,"items":[{"controller":"left_grip","range":[0.2,0.8],"target":"socket","offset":[0,1,0],"blendIn":0.1,"blendOut":0.1,"weight":1}]}
range \u4E3A\u7247\u6BB5\u5185\u8D77\u6B62\u79D2\uFF0C\u8FC7\u6E21\u5728\u533A\u95F4\u5185\u3002target \u53D6\u72EC\u7ACB\u9AA8\u7EC4\u6216\u5B9A\u4F4D\u5668\uFF08offset \u4E3A\u5176\u5C40\u90E8\u504F\u79FB\uFF09\uFF1B\u6539\u7528 point:[x,y,z] \u9501\u6A21\u578B\u7A7A\u95F4\u56FA\u5B9A\u70B9\uFF1B\u4E24\u8005\u90FD\u7701\u7565\u5219\u9501\u533A\u95F4\u5F00\u59CB\u65F6\u7684\u5B9E\u9645\u94FE\u672B\u7AEF\u3002weight \u4E3A 0\u20131 \u6216\u5347\u5E8F [[\u7EDD\u5BF9\u79D2,\u6743\u91CD],\u2026]\u3002\u540C\u63A7\u5236\u5668\u53EF\u7ED9\u591A\u4E2A\u4E0D\u76F8\u4EA4\u533A\u95F4\u3002\u5DF2\u6709\u533A\u95F4\u5185\u5355\u503C\u952E\u9700 replace:true\uFF1B\u521D\u6B21\u542F\u7528 IK \u5C06\u91C7\u6837\u5168\u6BB5\u539F\u672B\u7AEF\uFF0C\u5173\u8282\u671D\u5411\u9700\u590D\u6838\u3002\u5BFC\u51FA\u968F\u539F\u751F IK \u70D8\u7119\uFF0C\u76EE\u6807\u6539\u52A8\u540E\u9700\u91CD\u7B97\u3002`;
  function check5(condition, message) {
    if (!condition) throw Error(message);
  }
  function fields6(value, allowed2, label5) {
    check5(value && typeof value === "object" && !Array.isArray(value), `${label5} \u9700\u4E3A\u5BF9\u8C61`);
    for (const key of Object.keys(value)) check5(allowed2.includes(key), `${label5} \u672A\u77E5\u5B57\u6BB5 ${key}`);
  }
  function resolve4(list4, id2, field2) {
    check5(typeof id2 === "string" && id2.trim(), `${field2} \u9700\u4E3A\u552F\u4E00\u540D\u79F0\u6216 UUID`);
    const exact = list4.find((node) => node.uuid === id2);
    if (exact) return exact;
    const matches = list4.filter((node) => node.name === id2);
    check5(matches.length === 1, `${field2}\u300C${id2}\u300D${matches.length ? "\u91CD\u540D\uFF0C\u8BF7\u7528 UUID" : "\u4E0D\u5B58\u5728"}`);
    return matches[0];
  }
  var within = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
  var vec3 = (v) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite);
  var smooth2 = (t) => t >= 1 ? 1 : t * t * (3 - 2 * t);
  function interval(item, index2, length3, targets) {
    const label5 = `items[${index2}]`;
    fields6(item, ["controller", "range", "target", "point", "offset", "blendIn", "blendOut", "weight"], label5);
    const { range, point: point4, offset = [0, 0, 0], blendIn = 0, blendOut = 0, weight = 1 } = item;
    check5(
      Array.isArray(range) && range.length === 2 && range.every((t) => within(t, 0, length3)) && range[1] - range[0] >= 1e-3,
      `${label5}.range \u987B\u4E3A 0\u2013${length3}s \u5185\u9012\u589E\u7684 [\u8D77,\u6B62]\uFF0C\u95F4\u9694\u81F3\u5C11 0.001 \u79D2`
    );
    const [start, end] = range;
    check5(
      within(blendIn, 0, length3) && within(blendOut, 0, length3) && blendIn + blendOut <= end - start + 1e-9,
      `${label5}.blendIn / blendOut \u9700\u975E\u8D1F\u4E14\u603B\u548C\u4E0D\u8D85\u8FC7\u533A\u95F4\u957F\u5EA6`
    );
    check5(
      vec3(offset) && (point4 === void 0 || vec3(point4) && item.target === void 0),
      `${label5} \u7684 point\u3001offset \u9700\u4E3A\u6709\u9650 XYZ\uFF0Cpoint \u4E0E target \u4E92\u65A5`
    );
    const target = item.target === void 0 ? null : resolve4(targets, item.target, `${label5}.target`);
    check5(!target || target.mesh, `${label5}.target \u5C1A\u672A\u5C31\u7EEA`);
    const knots = Array.isArray(weight) ? weight : [[start, weight]];
    check5(
      knots.length && knots.length <= 128 && knots.every((pair3, i) => Array.isArray(pair3) && pair3.length === 2 && within(pair3[0], start, end) && within(pair3[1], 0, 1) && (!i || pair3[0] > knots[i - 1][0])),
      `${label5}.weight \u9700\u4E3A 0\u20131 \u6216\u533A\u95F4\u5185\u9012\u589E\u7684 [[\u79D2,0\u20131],\u2026]`
    );
    const marks = [start, end, start + blendIn, end - blendOut, ...knots.map((k) => k[0])];
    function influence(time) {
      const i = knots.findIndex(([t]) => t >= time);
      let value = (i < 0 ? knots.at(-1) : knots[i])[1];
      if (i > 0) {
        const [prev, w] = knots[i - 1];
        value = w + (value - w) * (time - prev) / (knots[i][0] - prev);
      }
      if (blendIn) value *= smooth2((time - start) / blendIn);
      if (blendOut) value *= smooth2((end - time) / blendOut);
      return value;
    }
    return { start, end, marks, target, point: point4, offset, influence, blendIn, blendOut };
  }
  function schedule({ segments, old, control, chain }, clip, fps) {
    const { length: length3 } = clip;
    const times = /* @__PURE__ */ new Set(), grid = /* @__PURE__ */ new Set();
    const originals = old.map((k) => k.time);
    const insert = (t) => {
      const match = originals.find((x) => Math.abs(x - t) < 1e-7);
      times.add(match ?? Math.max(0, Math.min(length3, +t.toFixed(9))));
    };
    function sample2(a, b) {
      check5((b - a) * fps <= 4096, "\u63A5\u89E6\u91C7\u6837\u8D85\u8FC7 4096 \u952E\uFF0C\u8BF7\u964D\u4F4E fps \u6216\u7F29\u77ED\u7247\u6BB5");
      for (let i = 1; i < (b - a) * fps; i++) grid.add(+(a + i / fps).toFixed(9));
    }
    function landmarks(node, a, b) {
      for (let p = node; p && p !== "root"; p = p.parent) {
        for (const key of clip.animators[p.uuid]?.keyframes ?? []) {
          if (within(key.time, a, b)) grid.add(key.time);
        }
      }
    }
    if (!old.length) {
      insert(0);
      insert(length3);
      sample2(0, length3);
      landmarks(chain.target, 0, length3);
      landmarks(control.parent, 0, length3);
    }
    for (const s of segments) {
      for (const t of s.marks) insert(t);
      for (const t of originals) if (within(t, s.start, s.end)) times.add(t);
      if (old.length) {
        sample2(s.start, s.end);
        landmarks(control.parent, s.start, s.end);
      }
      landmarks(s.target, s.start, s.end);
      for (const [t, dir, blend] of [[s.start, -1, s.blendIn], [s.end, 1, s.blendOut]]) {
        if (blend || (dir < 0 ? t === 0 : t === length3)) continue;
        const guard = Math.max(0, Math.min(length3, t + dir / fps));
        if (originals.some((x) => (x - t) * dir > 0 && Math.abs(x - t) < Math.abs(guard - t) + 1e-3)) continue;
        if (segments.some((other) => other !== s && other.start <= Math.max(guard, t) && other.end >= Math.min(guard, t))) continue;
        grid.add(+guard.toFixed(9));
      }
    }
    check5(times.size <= 4096 && grid.size <= 16384, "\u63A5\u89E6\u65F6\u95F4\u70B9\u8FC7\u591A\uFF0C\u8BF7\u5206\u6BB5\u6216\u964D\u4F4E fps");
    const hard = [...times].sort((a, b) => a - b);
    for (let i = 1; i < hard.length; i++) check5(hard[i] - hard[i - 1] >= 1e-3, `${control.name} \u7684\u63A5\u89E6\u8FB9\u754C\u3001\u6743\u91CD\u6216\u65E7\u952E\u76F8\u8DDD\u4E0D\u8DB3 0.001 \u79D2`);
    let previous = -1;
    for (const t of [...grid].sort((a, b) => a - b)) {
      if (t - previous < 1e-3 || hard.some((k) => Math.abs(t - k) < 1e-3) || originals.some((k) => Math.abs(t - k) < 1e-3)) continue;
      times.add(t);
      previous = t;
    }
    return times;
  }
  function worldPoint(node, offset) {
    const local = new THREE.Vector3(...offset);
    if (node.type === "locator") return local.applyQuaternion(node.mesh.getWorldQuaternion(new THREE.Quaternion())).add(node.mesh.getWorldPosition(new THREE.Vector3()));
    return node.mesh.localToWorld(local);
  }
  function sampleFrame(track, time, root, gecko) {
    const { control, old, segments, chain, keyframes } = track;
    const segment2 = segments.find((s) => within(time, s.start - 1e-7, s.end + 1e-7));
    const { position, fix_position: rest2, parent } = control.mesh;
    const pivot = parent.getWorldPosition(new THREE.Vector3());
    const rotation2 = parent.getWorldQuaternion(new THREE.Quaternion());
    const tip = chain.target.mesh.getWorldPosition(new THREE.Vector3());
    const goal = old.length ? position.clone().applyQuaternion(rotation2).add(pivot) : tip.clone();
    if (segment2) {
      const { target, point: point4, offset, influence } = segment2;
      if (!target && !segment2.anchor) {
        const p = point4 ? new THREE.Vector3(...point4) : root.worldToLocal(tip.clone());
        segment2.anchor = p.add(new THREE.Vector3(...offset));
      }
      const anchor = target ? worldPoint(target, offset) : root.localToWorld(segment2.anchor.clone());
      goal.lerp(anchor, influence(Math.max(segment2.start, Math.min(segment2.end, time))));
      let reach = 0, previous, first;
      for (const node of chain.bones) {
        const p = node.mesh.getWorldPosition(new THREE.Vector3());
        if (previous) reach += p.distanceTo(previous);
        else first = p;
        previous = p;
      }
      const excess = goal.distanceTo(first) - reach;
      if (excess > 1e-5 && excess > track.excess) {
        track.excess = excess;
        track.peak = time;
      }
    }
    const value = goal.sub(pivot).applyQuaternion(rotation2.invert()).sub(rest2).toArray();
    check5(vec3(value), `${control.name} \u5728 ${time}s \u7684\u76EE\u6807\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u7236\u7EA7\u7F29\u653E\u4E0E\u8F68\u9053`);
    const key = { time, value, interpolation: "linear" };
    if (gecko) key.easing = "linear";
    keyframes.push(key);
  }
  function contactPlan(args) {
    fields6(args, ["op", "clip", "animation_id", "items", "fps", "replace"], "contact");
    const { op = "plan", items, replace = false } = args;
    check5(op === "plan" || op === "apply", "contact.op \u53EA\u80FD\u4E3A plan \u6216 apply");
    check5(typeof replace === "boolean", "replace \u9700\u4E3A\u5E03\u5C14\u503C");
    check5(args.clip === void 0 || args.animation_id === void 0, "clip \u548C animation_id \u4E8C\u9009\u4E00");
    check5(Array.isArray(items) && items.length && items.length <= 32, "items \u9700\u542B 1\u201332 \u4E2A\u63A5\u89E6\u533A\u95F4");
    const clip = resolve4(Project.animations, args.clip ?? args.animation_id, "clip");
    const fps = args.fps ?? (clip.snapping || 30);
    check5(Number.isInteger(fps) && within(fps, 1, 144), "fps \u9700\u4E3A 1\u2013144 \u7684\u6574\u6570");
    const targets = [...Group.all, ...Project.elements.filter((n) => n.type === "locator")];
    const tracks = /* @__PURE__ */ new Map(), driven = /* @__PURE__ */ new Set();
    for (const [i, item] of items.entries()) {
      const s = interval(item, i, clip.length, targets);
      const control = resolve4(NullObject.all, item.controller, `items[${i}].controller`);
      if (!tracks.has(control)) {
        const chain = control.constructor.animator?.getIKChain?.(control);
        check5(
          !control.locked && control.ik_target && chain?.bones.length >= 2 && chain.target?.mesh && chain.bones.every((n) => n.mesh),
          `${control.name} \u9700\u4E3A\u672A\u9501\u5B9A\u4E14\u5DF2\u7ED1\u5B9A\u6709\u6548\u94FE\u672B\u7AEF\u7684 IK \u63A7\u5236\u5668`
        );
        check5(control.mesh?.fix_position && control.mesh.parent && !clip.animators[control.uuid]?.muted?.position, `${control.name} \u4F4D\u7F6E\u8F68\u9053\u672A\u5C31\u7EEA\u6216\u5DF2\u9759\u97F3`);
        const old = clip.animators[control.uuid]?.position ?? [];
        tracks.set(control, { control, chain, old, segments: [], keyframes: [], excess: 0 });
        for (const node of chain.bones.slice(0, -1)) {
          check5(!driven.has(node), `${node.name} \u4E0D\u80FD\u88AB\u672C\u6279\u6B21\u7684\u591A\u4E2A IK \u63A7\u5236\u5668\u540C\u65F6\u9A71\u52A8`);
          driven.add(node);
        }
      }
      const track = tracks.get(control);
      check5(track.segments.every((t) => t.end < s.start || s.end < t.start), `${control.name} \u63A5\u89E6\u533A\u95F4\u4E0D\u80FD\u91CD\u53E0\u6216\u5171\u7528\u7AEF\u70B9`);
      track.segments.push(s);
    }
    const frames2 = /* @__PURE__ */ new Map(), warnings = [];
    let count = 0;
    for (const track of tracks.values()) {
      const { control, segments, old } = track;
      for (const node of [control, ...segments.map((s) => s.target)]) {
        for (let p = node; p && p !== "root"; p = p.parent) check5(!driven.has(p), `${node.name} \u4F4D\u4E8E\u672C\u6279\u6B21\u9A71\u52A8\u94FE\u5185\uFF0C\u4E0D\u80FD\u7528\u4F5C\u8DDF\u968F\u53C2\u8003`);
      }
      if (!old.length) warnings.push(`${control.name} \u5C06\u5168\u6BB5\u542F\u7528 IK\uFF0C\u975E\u63A5\u89E6\u6BB5\u6309\u539F\u672B\u7AEF\u91C7\u6837\uFF0C\u9700\u590D\u6838\u671D\u5411\u53CA\u5F2F\u66F2\u65B9\u5411`);
      const times = schedule(track, clip, fps);
      count += times.size;
      check5(count <= 4096, "\u63A5\u89E6\u91C7\u6837\u8D85\u8FC7 4096 \u952E\uFF0C\u8BF7\u5206\u6279\u6216\u964D\u4F4E fps");
      for (const time of times) {
        if (!frames2.has(time)) frames2.set(time, []);
        frames2.get(time).push(track);
      }
    }
    const restore = preservePose(clip);
    try {
      for (const time of [...frames2.keys()].sort((a, b) => a - b)) {
        evaluatePose(clip, time);
        Canvas.scene.updateMatrixWorld(true);
        for (const track of frames2.get(time)) sampleFrame(track, time, Project.model_3d, Format.id === "geckolib_model");
      }
    } finally {
      restore();
    }
    const params = { animation_id: clip.uuid, replace, tracks: [...tracks.values()].map(({ control, keyframes }) => ({ controller: control.uuid, channel: "position", keyframes })) };
    planMotion(params);
    const summary2 = [...tracks.values()].map(({ control, segments, keyframes, peak, excess }) => {
      if (excess) warnings.push(`${control.name} \u5728 ${peak}s \u76EE\u6807\u8D85\u8FC7\u94FE\u957F ${+excess.toFixed(4)}\uFF0C\u7F29\u77ED\u76EE\u6807\u8DDD\u79BB\u540E\u590D\u6838`);
      return { controller: control.name, intervals: segments.length, keys: keyframes.length, first: keyframes[0].value, last: keyframes.at(-1).value };
    });
    return { params, report: { clip: clip.name, fps, keys: count, tracks: summary2, warnings } };
  }
  function registerContact({ add: add4, info: info2 }) {
    add4("contact", help5, (args) => {
      const { params, report } = contactPlan(args);
      if (args.op !== "apply") return info2({ op: "plan", ...report });
      const result = motion(params);
      result.data.warnings.push(...report.warnings);
      if (report.warnings.length) result.text += "\n" + report.warnings.slice(0, 4).join("\uFF1B");
      return result;
    });
  }

  // desktop/compose.js
  var help6 = `\u52A8\u753B\u5206\u5C42\u6DF7\u5408\u3001\u975E\u7EBF\u6027\u53D8\u901F\u4E0E\u7B80\u5316\u3002op:plan\uFF08\u9ED8\u8BA4\uFF09\u53EA\u8BFB\u9884\u6F14\uFF0Coffset \u6BCF\u9875 6 \u8F68\uFF1Bop:apply \u628A\u7ED3\u679C\u70D8\u7119\u5230\u65B0\u7247\u6BB5 name\uFF0C\u4E00\u6B21\u64A4\u9500\uFF0C\u4E0D\u6539\u6E90\u3002
\u793A\u4F8B\uFF1A{"name":"mix","layers":[{"clip":"animation.walk","repeat":2},{"clip":"animation.wave","bones":["arm"],"children":true,"start":0.2,"duration":0.8,"mode":"additive","fadeIn":0.1,"fadeOut":0.1,"weight":[[0,0.4],[0.6,1],[1,0.6]],"timeMap":[[0,0],[0.7,0.3],[1,1]]}],"fps":30,"pins":[0.6],"tolerance":{"rotation":0.1}}
layers \u4ECE\u5E95\u5230\u9876\uFF0Cclip \u586B\u5B8C\u6574\u52A8\u753B\u540D\u6216 UUID\u3002enabled:false \u8DF3\u8FC7\u3002bones \u662F\u9AA8\u9ABC\u6216\u63A7\u5236\u5668\u906E\u7F69\uFF0Cchildren:true \u542B\u540E\u4EE3\uFF1Bchannels \u9009 position/rotation/scale\u3002mode:override \u8986\u76D6\uFF08\u9ED8\u8BA4\uFF09\u6216 additive \u53E0\u52A0\u3002weight \u4E3A 0\u20131 \u6216 [\u5168\u5C42\u8FDB\u5EA6,\u6743\u91CD] \u6570\u7EC4\u3002
range:[\u6E90\u8D77\u79D2,\u6E90\u6B62\u79D2]\uFF0Cstart \u8F93\u51FA\u8D77\u79D2\uFF0Cduration \u4E3A repeat \u6B21\u5408\u8BA1\u79D2\u6570\u3002timeMap \u4E3A\u6BCF\u8F6E [\u8F93\u51FA\u8FDB\u5EA6,\u6E90\u8FDB\u5EA6] \u6570\u7EC4\uFF0C\u53EF\u5012\u653E\u6216\u505C\u987F\uFF1B\u4E24\u7C7B\u66F2\u7EBF\u6A2A\u8F74\u5747\u4ECE 0 \u9012\u589E\u81F3 1\u3002fadeIn/fadeOut \u5355\u4F4D\u79D2\u3002length \u9ED8\u8BA4\u6700\u665A\u7ED3\u675F\u79D2\uFF0Cloop:once/hold/loop\u3002
fps \u9ED8\u8BA4 24\uFF081\u2013120\uFF09\uFF0Cpins \u662F\u7B80\u5316\u65F6\u4FDD\u7559\u7684\u8F93\u51FA\u79D2\u6570\u3002tolerance \u4E3A\u6BCF\u8F74\u91C7\u6837\u8BEF\u5DEE\u6216\u5206\u901A\u9053\u9608\u503C\uFF0C\u7701\u7565\u4E0D\u7B80\u5316\u3002\u53EA\u6DF7\u5408\u5C40\u90E8\u6570\u503C\u8F68\u548C\u63A7\u5236\u5668\u4F4D\u7F6E\uFF0C\u4E0D\u590D\u5236\u4E8B\u4EF6\u6216\u9884\u6C42\u89E3 IK\uFF1B\u786C\u5207\u8FD1\u4F3C\u7EBF\u6027\u8FC7\u6E21\u3002\u6700\u591A 32 \u5C42\u30014096 \u4E2A\u91C7\u6837\u65F6\u523B\u300116384 \u8F93\u51FA\u952E\u3002`;
  var channels2 = ["position", "rotation", "scale"];
  var round5 = (x) => +x.toFixed(9);
  var lerp = (a, b, t) => (1 - t) * a + t * b;
  function fields7(obj, keys, label5) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw Error(`${label5} \u9700\u4E3A\u5BF9\u8C61`);
    for (const k of Object.keys(obj)) if (!keys.includes(k)) throw Error(`${label5} \u672A\u77E5\u5B57\u6BB5 ${k}`);
  }
  function number3(value, label5, min = 0, max = 1e4) {
    if (!Number.isFinite(value) || value < min || value > max) throw Error(`${label5} \u9700\u5728 ${min}\u2013${max} \u4E4B\u95F4`);
    return value;
  }
  function resolve5(list4, id2, label5) {
    if (typeof id2 !== "string" || !id2.trim()) throw Error(`${label5} \u9700\u586B\u540D\u79F0\u6216 UUID`);
    const exact = list4.find((node) => node.uuid === id2);
    if (exact) return exact;
    const matches = list4.filter((node) => node.name === id2);
    if (matches.length !== 1) throw Error(`${label5}\u300C${id2}\u300D\u5339\u914D ${matches.length} \u9879\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216\u6539\u7528 UUID`);
    return matches[0];
  }
  function curve2(points2, label5) {
    if (!Array.isArray(points2) || points2.length < 2 || points2.length > 128 || points2[0]?.[0] !== 0 || points2.at(-1)?.[0] !== 1 || points2.some((p, i) => !Array.isArray(p) || p.length !== 2 || !p.every((n) => Number.isFinite(n) && n >= 0 && n <= 1) || i && points2[i - 1][0] >= p[0])) {
      throw Error(`${label5} \u9700 2\u2013128 \u5BF9 [0\u20131 \u8FDB\u5EA6,0\u20131 \u6570\u503C]\uFF0C\u8FDB\u5EA6\u4ECE 0 \u4E25\u683C\u9012\u589E\u5230 1`);
    }
    return points2;
  }
  function at(points2, t) {
    const i = points2.findIndex(([x2]) => x2 >= t);
    if (i <= 0) return points2.at(i)[1];
    const [x, y] = points2[i - 1], [u, v] = points2[i];
    return lerp(y, v, (t - x) / (u - x));
  }
  function layer(args, index2, nodes2, outputs) {
    const label5 = `layers[${index2}]`;
    fields7(args, ["clip", "enabled", "bones", "children", "channels", "mode", "range", "start", "duration", "repeat", "weight", "timeMap", "fadeIn", "fadeOut"], label5);
    const { enabled: enabled2 = true, children = false, bones, mode = "override", repeat = 1, fadeIn = 0, fadeOut = 0, channels: mask = channels2 } = args;
    if (typeof enabled2 !== "boolean" || typeof children !== "boolean") throw Error(`${label5} enabled \u548C children \u987B\u4E3A\u5E03\u5C14\u503C`);
    if (!enabled2) return;
    const clip = resolve5(Project.animations, args.clip, `${label5}.clip`);
    const { range = [0, clip.length], weight = 1, timeMap = [[0, 0], [1, 1]] } = args;
    if (!["override", "additive"].includes(mode)) throw Error(`${label5}.mode \u4EC5\u652F\u6301 override \u6216 additive`);
    if (!Array.isArray(range) || range.length !== 2 || !range.every((n) => Number.isFinite(n) && n >= 0 && n <= clip.length) || range[0] > range[1]) throw Error(`${label5}.range \u9700\u5728\u6E90\u7247\u6BB5 0\u2013${clip.length} \u79D2\u5185\uFF0C\u5012\u653E\u8BF7\u7528 timeMap`);
    if (!Number.isInteger(repeat) || repeat < 1 || repeat > 256) throw Error(`${label5}.repeat \u9700\u4E3A 1\u2013256 \u7684\u6574\u6570`);
    const start = round5(number3(args.start ?? 0, `${label5}.start`));
    const duration = round5(number3(args.duration ?? (range[1] - range[0]) * repeat, `${label5}.duration`, 1e-3));
    const end = number3(round5(start + duration), `${label5} \u7ED3\u675F\u79D2`);
    if (duration / repeat < 1e-3 || number3(fadeIn, `${label5}.fadeIn`) + number3(fadeOut, `${label5}.fadeOut`) > duration + 1e-9) throw Error(`${label5} \u6BCF\u8F6E\u81F3\u5C11 0.001 \u79D2\uFF0C\u6DE1\u5165\u6DE1\u51FA\u5408\u8BA1\u4E0D\u80FD\u8D85\u8FC7 duration`);
    curve2(timeMap, `${label5}.timeMap`);
    const weights = typeof weight === "number" ? [[0, number3(weight, `${label5}.weight`, 0, 1)], [1, weight]] : curve2(weight, `${label5}.weight`);
    if (!Array.isArray(mask) || !mask.length || !mask.every((ch) => channels2.includes(ch)) || new Set(mask).size !== mask.length) throw Error(`${label5}.channels \u9700\u4E3A\u975E\u7A7A\u4E14\u65E0\u91CD\u590D\u7684\u53D8\u6362\u901A\u9053\u6570\u7EC4`);
    if (bones !== void 0 && (!Array.isArray(bones) || !bones.length)) throw Error(`${label5}.bones \u9700\u4E3A\u975E\u7A7A\u6570\u7EC4`);
    const selected = bones && new Set(bones.map((id2) => resolve5(nodes2, id2, `${label5}.bones`)));
    if (weights.every(([, w]) => w === 0)) return;
    const tracks = [];
    for (const node of nodes2) {
      let ancestor = node;
      if (selected && children) while (ancestor && !selected.has(ancestor)) ancestor = ancestor.parent;
      if (selected && !selected.has(ancestor)) continue;
      const animator = clip.animators[node.uuid];
      if (!animator) continue;
      for (const channel of mask) {
        const keys = animator[channel];
        if (!keys?.length || animator.muted?.[channel]) continue;
        const id2 = `${node.uuid}.${channel}`;
        if (channel === "rotation" && animator.rotation_global) throw Error(`${label5} ${node.name} \u4E0D\u652F\u6301\u5168\u5C40\u65CB\u8F6C\uFF0C\u8BF7\u6539\u7528\u5C40\u90E8\u65CB\u8F6C`);
        if (typeof animator.interpolate !== "function") throw Error(`${label5} ${node.name} \u65E0\u6CD5\u6309\u539F\u751F\u8F68\u9053\u91C7\u6837`);
        for (const key of keys) {
          if (!Number.isFinite(key.time) || !key.data_points?.length || key.data_points.some((p) => ["x", "y", "z"].some((a) => !Number.isFinite(Number(p[a]))))) throw Error(`${label5} ${node.name}.${channel} \u4EC5\u652F\u6301\u6570\u503C\u952E\uFF0C\u8BF7\u5148\u5904\u7406\u8868\u8FBE\u5F0F`);
        }
        const output = outputs.get(id2) ?? { node, channel, inputs: [] };
        outputs.set(id2, output);
        tracks.push({ animator, keys, output });
      }
    }
    if (!tracks.length) throw Error(`${label5} \u906E\u7F69\u8303\u56F4\u5185\u6CA1\u6709\u53EF\u7528\u7684\u9AA8\u9ABC\u6216\u63A7\u5236\u5668\u8F68\u9053`);
    const result = { clip, tracks, mode, start, end, duration, repeat, fadeIn, fadeOut, timeMap, weights, range };
    for (const t of tracks) t.output.inputs.push({ layer: result, animator: t.animator });
    return result;
  }
  function schedule2(layers, length3, fps, pins) {
    const locked = /* @__PURE__ */ new Set([0, length3, ...pins]), extra = /* @__PURE__ */ new Set(), guards = /* @__PURE__ */ new Set();
    let work = 0;
    for (const { start, end, duration, repeat, fadeIn, fadeOut, weights, timeMap, tracks, range: [a, b] } of layers) {
      locked.add(start).add(end).add(round5(start + fadeIn)).add(round5(end - fadeOut));
      for (const [x] of weights) locked.add(round5(start + x * duration));
      if (!fadeIn && start > 0) guards.add(round5(start - 2e-3));
      if (!fadeOut && end < length3) guards.add(round5(end + 2e-3));
      const keys = /* @__PURE__ */ new Set(), cuts = /* @__PURE__ */ new Set();
      for (const track of tracks) {
        let step = false;
        for (const k of [...track.keys].sort((x, y) => x.time - y.time)) {
          keys.add(k.time);
          if (step || k.data_points.length > 1) cuts.add(k.time);
          step = k.interpolation === "step";
        }
      }
      work += keys.size * repeat * (timeMap.length - 1);
      if (work > 1e6) throw Error("compose \u65F6\u95F4\u6620\u5C04\u8BA1\u7B97\u91CF\u8FC7\u5927\uFF0C\u8BF7\u7F29\u5C0F\u7247\u6BB5\u3001\u8F6E\u6570\u6216\u906E\u7F69\u8303\u56F4");
      for (let i = 0; i < repeat; i++) {
        const stamp2 = (x) => round5(start + duration * (i + x) / repeat);
        if (i) guards.add(round5(stamp2(0) - 2e-3));
        for (let j = 1; j < timeMap.length; j++) {
          const [x, y] = timeMap[j - 1], [u, v] = timeMap[j];
          locked.add(stamp2(x)).add(stamp2(u));
          if (a === b || y === v) continue;
          for (const key of keys) {
            const s = ((key - a) / (b - a) - y) / (v - y);
            if (s < 0 || s > 1) continue;
            const t = stamp2(lerp(x, u, s));
            extra.add(t);
            if (cuts.has(key)) guards.add(round5(t - 2e-3)).add(round5(t + 2e-3));
          }
        }
      }
    }
    if (length3 * fps > 4096 || extra.size > 4096 || locked.size > 4096) throw Error("compose \u8D85\u8FC7 4096 \u4E2A\u91C7\u6837\u65F6\u523B\uFF0C\u964D\u4F4E fps \u6216\u7F29\u77ED\u7247\u6BB5");
    const times = [...locked].sort((a, b) => a - b);
    if (times.some((t, i) => i && t - times[i - 1] < 1e-3)) throw Error("pins\u3001\u5C42\u8FB9\u754C\u6216\u66F2\u7EBF\u8282\u70B9\u95F4\u9694\u4E0D\u8DB3 0.001 \u79D2\uFF0C\u8BF7\u9519\u5F00");
    function insert(t) {
      if (t <= 0 || t >= length3) return;
      let lo = 0, hi = times.length - 1;
      while (hi - lo > 1) {
        const m = lo + hi >> 1;
        if (times[m] < t) lo = m;
        else hi = m;
      }
      if (t - times[lo] >= 1e-3 && times[hi] - t >= 1e-3) times.splice(hi, 0, t);
      if (times.length > 4096) throw Error("compose \u8D85\u8FC7 4096 \u4E2A\u91C7\u6837\u65F6\u523B\uFF0C\u964D\u4F4E fps \u6216\u7F29\u77ED\u7247\u6BB5");
    }
    for (const t of extra) insert(t);
    for (const t of guards) insert(t);
    for (let i = 1; i < length3 * fps; i++) insert(round5(i / fps));
    return { times, locked };
  }
  function frame2(layer2, time) {
    const { start, end, duration, repeat, timeMap, weights, fadeIn, fadeOut, range } = layer2;
    if (time < start || time > end) return;
    const progress = (time - start) / duration;
    const cycles = progress * repeat;
    const snapped = Math.abs(cycles - Math.round(cycles)) * duration / repeat < 1e-9 ? Math.round(cycles) : cycles;
    const cycle = Math.min(repeat - 1, Math.floor(snapped));
    const phase = time === end ? 1 : snapped - cycle;
    const weight = at(weights, progress) * Math.min(1, fadeIn ? (time - start) / fadeIn : 1, fadeOut ? (end - time) / fadeOut : 1);
    if (weight > 0) return { time: lerp(range[0], range[1], at(timeMap, phase)), weight, cycle };
  }
  function read({ animator, layer: layer2 }, { node, channel }, time) {
    Timeline.time = time;
    const values = animator.interpolate(channel, false);
    if (!Array.isArray(values) || values.length !== 3 || !values.every(Number.isFinite)) throw Error(`${layer2.clip.name} ${node.name}.${channel} ${time}s \u63D2\u503C\u65E0\u6548`);
    return values;
  }
  function sample(output, time) {
    const { node, channel, inputs } = output;
    const value = Array(3).fill(channel === "scale" ? 1 : 0);
    for (const input of inputs) {
      const { layer: layer2 } = input;
      const f = frame2(layer2, time);
      if (!f) continue;
      if (channel === "rotation" && f.cycle && !input.turns) {
        const { range: [a, b], timeMap } = layer2;
        const first = read(input, output, lerp(a, b, timeMap[0][1]));
        const last = read(input, output, lerp(a, b, timeMap.at(-1)[1]));
        input.turns = last.map((n, i) => {
          const delta = n - first[i], turn = 360 * Math.round(delta / 360);
          return Math.abs(delta - turn) < 1e-6 ? turn : 0;
        });
      }
      const values = read(input, output, f.time);
      for (let i = 0; i < 3; i++) {
        const v = values[i] + (input.turns?.[i] ?? 0) * f.cycle;
        if (layer2.mode === "override") value[i] = lerp(value[i], v, f.weight);
        else if (channel === "scale") value[i] *= lerp(1, v, f.weight);
        else value[i] += v * f.weight;
        if (!Number.isFinite(value[i])) throw Error(`${node.name}.${channel} ${time}s \u5408\u6210\u6EA2\u51FA`);
      }
    }
    return { time, value };
  }
  function simplify3(keys, locked, tolerance2) {
    if (tolerance2 === void 0) return keys;
    const keep = /* @__PURE__ */ new Set(), stack = [];
    let prev = 0;
    keys.forEach(({ time }, i) => {
      if (!locked.has(time)) return;
      keep.add(i);
      if (i > prev + 1) stack.push([prev, i]);
      prev = i;
    });
    while (stack.length) {
      const [a, b] = stack.pop(), left = keys[a], right = keys[b];
      let split, worst = tolerance2;
      for (let i = a + 1; i < b; i++) {
        const t = (keys[i].time - left.time) / (right.time - left.time);
        for (let j = 0; j < 3; j++) {
          const err = Math.abs(keys[i].value[j] - lerp(left.value[j], right.value[j], t));
          if (err > worst) {
            worst = err;
            split = i;
          }
        }
      }
      if (split !== void 0) {
        keep.add(split);
        stack.push([a, split], [split, b]);
      }
    }
    return keys.filter((_, i) => keep.has(i));
  }
  function prepare2(args) {
    fields7(args, ["op", "name", "length", "loop", "layers", "fps", "pins", "tolerance", "offset"], "compose");
    const { op = "plan", name, layers: specs, loop = "once", fps = 24, pins = [], tolerance: tolerance2 = {}, offset = 0 } = args;
    if (!["plan", "apply"].includes(op)) throw Error("compose.op \u4EC5\u652F\u6301 plan \u6216 apply");
    if (typeof name !== "string" || !name.trim()) throw Error("name \u9700\u4E3A\u65B0\u52A8\u753B\u540D\u79F0");
    if (!Array.isArray(specs) || !specs.length || specs.length > 32) throw Error("layers \u9700\u4E3A 1\u201332 \u4E2A\u7247\u6BB5");
    if (!Number.isInteger(fps) || fps < 1 || fps > 120) throw Error("fps \u9700\u4E3A 1\u2013120 \u7684\u6574\u6570");
    if (!Number.isSafeInteger(offset) || offset < 0 || op === "apply" && offset) throw Error("offset \u4EC5\u7528\u4E8E plan\uFF0C\u9700\u4E3A\u975E\u8D1F\u6574\u6570");
    if (typeof tolerance2 === "number") number3(tolerance2, "tolerance");
    else {
      fields7(tolerance2, channels2, "tolerance");
      for (const [k, v] of Object.entries(tolerance2)) number3(v, `tolerance.${k}`);
    }
    const controllers2 = new Set(globalThis.NullObject?.all ?? []);
    const nodes2 = [...Group.all, ...controllers2], outputs = /* @__PURE__ */ new Map();
    const layers = specs.map((s, i) => layer(s, i, nodes2, outputs)).filter(Boolean);
    if (!layers.length) throw Error("\u81F3\u5C11\u542F\u7528\u4E00\u4E2A\u52A8\u753B\u5C42");
    const end = Math.max(...layers.map((l) => l.end));
    const length3 = round5(number3(args.length ?? end, "length"));
    if (length3 < end) throw Error(`length \u4E0D\u80FD\u77ED\u4E8E\u6700\u665A\u7ED3\u675F\u65F6\u523B ${end} \u79D2`);
    if (!Array.isArray(pins) || pins.length > 4096 || !pins.every((t) => Number.isFinite(t) && t >= 0 && t <= length3)) throw Error("pins \u5E94\u4E3A\u8F93\u51FA\u7247\u6BB5\u5185\u7684\u79D2\u6570\u6570\u7EC4\uFF0C\u6700\u591A 4096 \u9879");
    const { times, locked } = schedule2(layers, length3, fps, pins.map(round5));
    const cost = layers.reduce((sum, l) => sum + l.tracks.length, 0) * times.length;
    if (cost > 262144) throw Error("compose \u8D85\u8FC7 262144 \u6B21\u8F68\u9053\u91C7\u6837\uFF0C\u8BF7\u7F29\u77ED\u7247\u6BB5\u3001\u51CF\u5C11\u5C42\u6216\u7F29\u5C0F\u906E\u7F69\u8303\u56F4");
    const savedTime = Timeline.time, hadValues = Object.hasOwn(Animator, "_last_values"), savedValues = Animator._last_values;
    const tracks = [];
    let count = 0;
    try {
      Animator._last_values = {};
      for (const output of outputs.values()) {
        const { node, channel } = output;
        const samples = times.map((t) => sample(output, t));
        const keyframes = simplify3(samples, locked, typeof tolerance2 === "number" ? tolerance2 : tolerance2[channel]);
        count += keyframes.length;
        if (count > 16384) throw Error("compose \u8D85\u8FC7 16384 \u4E2A\u8F93\u51FA\u952E\uFF0C\u8BF7\u8C03\u6574 fps\u3001tolerance \u6216\u906E\u7F69");
        tracks.push({ [controllers2.has(node) ? "controller" : "bone"]: node.uuid, channel, keyframes });
      }
    } finally {
      Timeline.time = savedTime;
      if (hadValues) Animator._last_values = savedValues;
      else delete Animator._last_values;
    }
    return { motion: { name, length: length3, loop, tracks }, count, samples: times.length, layers: layers.length };
  }
  function composeMotion(args) {
    return prepare2(args).motion;
  }
  function registerCompose({ add: add4, info: info2, ops: ops2 }) {
    add4("compose", help6, (args) => {
      const { motion: motion2, count, samples, layers } = prepare2(args);
      if (args.op === "apply") return ops2.motion.run(motion2);
      const { name, tracks } = planMotion(motion2);
      const { offset = 0 } = args;
      const items = tracks.slice(offset, offset + 6).map(({ label: label5, keys }) => ({
        track: label5,
        keys: keys.length,
        preview: [.../* @__PURE__ */ new Set([keys[0], keys[Math.floor(keys.length / 2)], keys.at(-1)])].map((k) => [k.time, ...k.xyz])
      }));
      const warning = motion2.tracks.some((t) => t.controller) ? "\u63A7\u5236\u5668\u952E\u4F1A\u542F\u7528\u6574\u6BB5 IK\uFF0C\u5C42\u5916\u96F6\u4F4D\u79FB\u4ECD\u7275\u5F15\uFF1B\u8BF7\u7528 rig:true \u590D\u6838" : void 0;
      return info2({
        name,
        length: motion2.length,
        loop: motion2.loop,
        layers,
        tracks: tracks.length,
        samples,
        keys: count,
        removed: samples * tracks.length - count,
        warning,
        offset,
        next: offset + items.length < tracks.length ? offset + items.length : null,
        items
      });
    });
  }

  // desktop/library.js
  var help7 = `\u59FF\u52BF\u4E0E\u52A8\u4F5C\u7247\u6BB5\u5E93\uFF0C\u6309 owner \u9694\u79BB\uFF0C\u540C\u7A97\u53E3\u8DE8\u5DE5\u7A0B\u590D\u7528\uFF0C\u91CD\u8F7D\u540E\u6E05\u7A7A\u3002op \u9ED8\u8BA4 list\uFF1Bname \u4E3A\u5E93\u5185\u540D\u79F0\uFF0C\u8986\u76D6\u7528 overwrite:true\u3002
pose \u4FDD\u5B58\u5F53\u524D\u53EF\u89C1\u9AA8\u67B6\u59FF\u6001\uFF0C\u6216\u6307\u5B9A clip \u548C time \u79D2\u91C7\u6837 IK/\u7EA6\u675F\u540E\u7684 FK\u3002clip \u63D0\u53D6\u539F\u751F\u9AA8\u9ABC\u53CA IK \u63A7\u5236\u5668\u8F68\u9053\uFF0Crange:[\u8D77\u79D2,\u6B62\u79D2]\uFF0Cfps \u9ED8\u8BA4 30\uFF0C\u91C7\u6837\u4E3A\u6570\u503C\u952E\u3002\u4E24\u8005\u53EF\u9009 bones:[\u540D\u79F0\u6216UUID]\u3001channels:[position/rotation/scale]\u3002
\u4F8B\uFF1A{"op":"pose","name":"ready","clip":"animation.swing","time":0.2,"bones":["arm"]}\uFF1B{"op":"clip","name":"cut","clip":"animation.swing","range":[0.2,0.7]}\u3002
plan \u53EA\u8BFB\u6821\u9A8C\uFF0Cdetails:true \u9644\u62DF\u5199\u8F68\u9053\uFF0C\u6539 apply \u5199\u5165\u3002target \u5DF2\u6709\u52A8\u753B\u6216 newClip \u65B0\u52A8\u753B\uFF0Cat \u8D77\u79D2\uFF0Cspeed \u500D\u901F\uFF0Creplace:true \u53EA\u8986\u76D6\u540C\u523B\u5355\u503C\u952E\u3002bones\u3001channels \u7B5B\u9009\u6E90\uFF1Bmap \u6309\u6E90\u540D\u79F0/UUID \u6620\u5C04\u5230\u76EE\u6807\u540D\u79F0/UUID\uFF0Cnull \u8DF3\u8FC7\uFF0C\u672A\u6307\u5B9A\u540C UUID \u4F18\u5148\u518D\u540C\u540D\uFF1Bmirror:x/y/z \u53CD\u5C04\u8FD0\u52A8\uFF0C\u5DE6\u53F3\u6362\u9AA8\u9700\u663E\u5F0F map\u3002retarget:local\uFF08\u9ED8\u8BA4\uFF09\u6216 bind \u9759\u6B62\u5750\u6807\u7CFB\u91CD\u5B9A\u5411\uFF0Cscale \u4E3A\u4F4D\u79FB\u500D\u7387\u6216 bone \u6309\u7236\u5B50\u8F74\u8DDD\u7F29\u653E\u3002
\u4F8B\uFF1A{"op":"plan","name":"cut","newClip":"other","map":{"arm":"arm_r"},"mirror":"x","retarget":"bind","at":0.1}\u3002
export \u914D bb_call \u9876\u5C42 raw:true \u8FD4\u56DE\u5B8C\u6574 JSON\uFF0Cimport \u7684 data \u586B\u8BE5\u5BF9\u8C61\u3002remove \u5220\u9664\u6307\u5B9A\u6761\u76EE\u3002\u5404\u5199\u64CD\u4F5C\u652F\u6301 preview:true \u4EC5\u6821\u9A8C\u3002`;
  var axes8 = ["x", "y", "z"];
  var channels3 = ["position", "rotation", "scale"];
  var rad5 = Math.PI / 180;
  var maxKeys = 16384;
  var object2 = (v) => v && typeof v === "object" && !Array.isArray(v);
  var text = (v) => typeof v === "string" && v.trim() && v.length <= 256;
  var vector11 = (v, n = 3) => Array.isArray(v) && v.length === n && v.every(Number.isFinite);
  var seconds = (t) => Number.isFinite(t) && t >= 0 && t <= 1e4;
  var check6 = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  var quat2 = (e) => new THREE.Quaternion().setFromEuler(new THREE.Euler(...e));
  var controllers = () => globalThis.NullObject?.all ?? [];
  var application = ["name", "target", "newClip", "bones", "channels", "at", "speed", "scale", "map", "mirror", "retarget", "replace", "loop", "details"];
  var fields8 = {
    list: [],
    pose: ["name", "clip", "time", "bones", "channels", "overwrite"],
    clip: ["name", "clip", "range", "fps", "bones", "channels", "overwrite"],
    import: ["name", "data", "overwrite"],
    export: ["name"],
    remove: ["name"],
    plan: application,
    apply: application
  };
  function select2(all, bones, find2) {
    if (bones === void 0) return all;
    check6(Array.isArray(bones) && bones.length && bones.length <= 512 && bones.every(text), "bones \u9700\u4E3A 1\u2013512 \u4E2A\u540D\u79F0\u6216 UUID");
    const selected = bones.map((id2) => find2(all, id2, "bones"));
    check6(new Set(selected).size === selected.length, "bones \u91CD\u590D\u6307\u5411\u540C\u4E00\u8282\u70B9");
    return selected;
  }
  function rest(node) {
    const angles3 = (bone) => {
      const rotation2 = bone.mesh?.fix_rotation;
      return rotation2 ? [rotation2.x, rotation2.y, rotation2.z, rotation2.order ?? "ZYX"] : [...(bone.rotation ?? [0, 0, 0]).map((v) => v * rad5), "ZYX"];
    };
    const parent = new THREE.Quaternion(), visited = /* @__PURE__ */ new Set([node]);
    for (let p = node.parent; p && p !== "root"; p = p.parent) {
      check6(!visited.has(p), `\u9AA8\u9ABC ${node.name} \u7684\u7236\u7EA7\u6210\u73AF`);
      visited.add(p);
      parent.premultiply(quat2(angles3(p)));
    }
    const point4 = node.position ?? node.origin, base = node.parent?.origin;
    const span = point4 && base ? Math.hypot(...point4.map((v, i) => v - base[i])) : 0;
    return { rotation: angles3(node), parent: parent.toArray(), span };
  }
  function validate4(entry) {
    check6(entry?.version === 1 && ["pose", "clip"].includes(entry.kind), "data \u9700\u4E3A library \u5BFC\u51FA\u7684 version:1 \u59FF\u52BF\u6216\u7247\u6BB5");
    const { kind, duration, nodes: nodes2 } = entry;
    check6(seconds(duration) && (kind === "pose" ? duration === 0 : duration >= 1e-3), "\u52A8\u4F5C\u5E93 duration \u65E0\u6548");
    check6(Array.isArray(nodes2) && nodes2.length && nodes2.length <= 512, "\u52A8\u4F5C\u5E93\u9700\u5305\u542B 1\u2013512 \u4E2A\u9AA8\u9ABC\u6216\u63A7\u5236\u5668");
    let count = 0;
    const ids2 = /* @__PURE__ */ new Set();
    const clean = nodes2.map((node) => {
      check6(object2(node) && text(node.name) && text(node.uuid) && !ids2.has(node.uuid), "\u52A8\u4F5C\u5E93\u8282\u70B9\u540D\u79F0\u6216 UUID \u65E0\u6548\u6216\u91CD\u590D");
      const { name, uuid, type, rotation: rotation2, parent, span, tracks } = node;
      ids2.add(uuid);
      check6(type === "bone" || type === "controller", `${name} \u8282\u70B9\u7C7B\u578B\u65E0\u6548`);
      check6(Array.isArray(rotation2) && rotation2.length === 4 && vector11(rotation2.slice(0, 3)) && ["XYZ", "XZY", "YXZ", "YZX", "ZXY", "ZYX"].includes(rotation2[3]), `${name} \u9759\u6B62\u65CB\u8F6C\u65E0\u6548`);
      check6(vector11(parent, 4) && Math.abs(Math.hypot(...parent) - 1) < 1e-6 && Number.isFinite(span) && span >= 0, `${name} \u9759\u6B62\u5750\u6807\u6216\u8F74\u8DDD\u65E0\u6548`);
      check6(object2(tracks) && Object.keys(tracks).length, `${name} \u7F3A\u5C11\u8F68\u9053`);
      const data = {};
      for (const [channel, keys] of Object.entries(tracks)) {
        check6(channels3.includes(channel) && (type === "bone" || channel === "position"), `${name} \u4E0D\u652F\u6301 ${channel}`);
        check6(Array.isArray(keys) && keys.length && (count += keys.length) <= maxKeys, `\u8F68\u9053\u4E3A\u7A7A\u6216\u603B\u952E\u6570\u8D85\u8FC7 ${maxKeys}`);
        data[channel] = keys.map((key, i) => {
          check6(vector11(key, 4) && seconds(key[0]) && key[0] <= duration && (!i || key[0] > keys[i - 1][0]), `${name}.${channel} \u7B2C ${i + 1} \u952E\u5E94\u4E3A\u5347\u5E8F [\u79D2,x,y,z]`);
          return [...key];
        });
        check6(keys[0][0] === 0 && keys.at(-1)[0] === duration, `${name}.${channel} \u7F3A\u5C11\u8D77\u6B62\u91C7\u6837`);
      }
      return { name, uuid, type, rotation: [...rotation2], parent: [...parent], span, tracks: data };
    });
    return { version: 1, kind, duration, nodes: clean };
  }
  function poseValue(node, channel) {
    const mesh = node.mesh, current = mesh?.[channel], base = mesh?.["fix_" + channel];
    check6(current && (channel === "scale" || base), `${node.name} \u7F3A\u5C11 ${channel} \u9759\u6B62\u59FF\u6001\uFF0C\u8BF7\u5148\u51C6\u5907\u9AA8\u67B6`);
    return axes8.map((axis2) => {
      if (channel === "scale") return current[axis2];
      const delta = current[axis2] - base[axis2];
      return channel === "rotation" ? delta / rad5 : delta;
    });
  }
  function sampleTrack2(track, channel, start, end, fps, remaining) {
    const times = /* @__PURE__ */ new Set([start, end]);
    for (const key of track[channel]) if (key.time > start && key.time < end) times.add(key.time);
    check6(times.size <= remaining && (end - start) * fps <= maxKeys, `\u91C7\u6837\u8D85\u51FA ${maxKeys} \u952E\u9884\u7B97\uFF0C\u7F29\u77ED\u533A\u95F4\u3001\u51CF\u5C11\u9AA8\u9ABC\u6216\u964D\u4F4E fps`);
    const sorted = [...times].sort((a, b) => a - b), keys = [];
    function sample2(time) {
      check6(keys.length < remaining, `\u91C7\u6837\u8D85\u51FA ${maxKeys} \u952E\u9884\u7B97\uFF0C\u7F29\u77ED\u533A\u95F4\u3001\u51CF\u5C11\u9AA8\u9ABC\u6216\u964D\u4F4E fps`);
      Timeline.time = time;
      const values = track.interpolate(channel, false);
      check6(vector11(values), `${track.name}.${channel} \u5728 ${time}s \u672A\u5F97\u5230\u6709\u6548\u6570\u503C`);
      keys.push([time - start, ...values]);
    }
    for (let i = 0; i < sorted.length; i++) {
      const t = sorted[i], next = sorted[i + 1];
      sample2(t);
      for (let j = Math.floor((t - start) * fps) + 1; start + j / fps < next - 1e-3; j++) {
        if (start + j / fps > t + 1e-3) sample2(start + j / fps);
      }
    }
    return keys;
  }
  function capture2(args, find2) {
    const { op, time, fps = 30, channels: mask = channels3 } = args;
    check6(Format.animation_mode, "\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301\u52A8\u753B");
    const pose2 = op === "pose";
    const clip = args.clip !== void 0 ? find2(Project.animations, args.clip, "clip") : !pose2 || time !== void 0 ? Animation.selected : null;
    check6(clip || pose2 && time === void 0, "\u8BF7\u4F20\u5165 clip \u6216\u9009\u4E2D\u6E90\u52A8\u753B");
    const t = time ?? Timeline.time, range = pose2 ? [t, t] : args.range ?? [0, clip.length];
    check6(vector11(range, 2) && range.every(seconds) && (!clip || range[1] <= clip.length) && (pose2 || range[1] - range[0] >= 1e-3), "time \u6216 range \u9700\u5728\u6E90\u52A8\u753B\u8303\u56F4\u5185\uFF0C\u7247\u6BB5\u81F3\u5C11 0.001 \u79D2");
    check6(Number.isInteger(fps) && fps >= 1 && fps <= 120, "fps \u9700\u4E3A 1\u2013120 \u7684\u6574\u6570");
    const all = pose2 ? Group.all : [...Group.all, ...controllers()];
    const selected = select2(all, args.bones, find2);
    const [start, end] = range, nodes2 = [], previousTime = Timeline.time;
    const context = Animator.MolangParser?.context, previousClip = context?.animation;
    const hadClip = context && Object.hasOwn(context, "animation");
    const last = Animator._last_values;
    const restore = pose2 && clip ? preservePose(clip) : null;
    let remaining = maxKeys;
    try {
      if (context && clip) context.animation = clip;
      if (last) Animator._last_values = {};
      if (restore) evaluatePose(clip, start);
      for (const node of selected) {
        const tracks = {}, track = clip?.animators[node.uuid];
        const type = controllers().includes(node) ? "controller" : "bone";
        if (!pose2 && type === "bone") track?.getGroup?.();
        for (const channel of mask) {
          if (pose2) tracks[channel] = [[0, ...poseValue(node, channel)]];
          else if (track?.[channel]?.length) {
            check6(channel !== "rotation" || !track.rotation_global, `${node.name} \u4E3A\u5168\u5C40\u65CB\u8F6C\uFF0C\u9700\u5148\u8F6C\u4E3A\u5C40\u90E8\u65CB\u8F6C\u6216\u4F7F\u7528 pose`);
            tracks[channel] = sampleTrack2(track, channel, start, end, fps, remaining);
          } else continue;
          remaining -= tracks[channel].length;
        }
        if (Object.keys(tracks).length) nodes2.push({ name: node.name, uuid: node.uuid, type, ...rest(node), tracks });
        else check6(!args.bones, `${node.name} \u5728\u6307\u5B9A\u901A\u9053\u6CA1\u6709\u6E90\u8F68\u9053`);
      }
    } finally {
      Timeline.time = previousTime;
      if (context && clip) {
        if (hadClip) context.animation = previousClip;
        else delete context.animation;
      }
      if (last) Animator._last_values = last;
      restore?.();
    }
    return validate4({ version: 1, kind: op, duration: end - start, nodes: nodes2 });
  }
  function transform2(source, target, channel, { mirror, retarget, scale: scale2 = 1 }) {
    const axis2 = axes8.indexOf(mirror);
    const signs = axes8.map((_, i) => axis2 < 0 || channel === "scale" ? 1 : i === axis2 === (channel === "position") ? -1 : 1);
    if (channel === "scale") return (v) => v;
    const moving = channel === "position" && source.tracks.position.some(([, x, y, z]) => x || y || z);
    const ratio = !moving ? 1 : scale2 === "bone" ? target.span / source.span : scale2;
    check6(Number.isFinite(ratio) && ratio > 0, `${source.name} \u7F3A\u5C11\u6709\u6548\u7236\u5B50\u8F74\u8DDD\uFF0C\u8BF7\u6307\u5B9A\u6570\u503C scale`);
    const local = (v) => v.map((n, i) => n * signs[i] * ratio);
    if (retarget !== "bind") return local;
    const from = new THREE.Quaternion(...source.parent), to = new THREE.Quaternion(...target.parent).invert();
    if (channel === "position") return ([x, y, z]) => {
      const p = new THREE.Vector3(x, y, z).applyQuaternion(from);
      if (axis2 >= 0) p[mirror] *= -1;
      p.applyQuaternion(to).multiplyScalar(ratio);
      return p.toArray();
    };
    const a = source.rotation, b = target.rotation;
    const reflect = (q) => {
      axes8.forEach((k, i) => {
        q[k] *= signs[i];
      });
      return q;
    };
    if (a[3] === b[3] && signs.every((s, i) => Math.abs(a[i] * s - b[i]) < 1e-9) && 1 - Math.abs(reflect(from.clone()).dot(to.clone().invert())) < 1e-12) return local;
    const tail = quat2(a).invert().multiply(from.clone().invert()), dest = to.clone().invert().multiply(quat2(b));
    let previous = [0, 0, 0];
    return (v) => {
      const absolute = a.map((angle, i) => i === 3 ? angle : angle + v[i] * rad5);
      const delta = reflect(from.clone().multiply(quat2(absolute)).multiply(tail));
      const e = new THREE.Euler().setFromQuaternion(to.clone().multiply(delta).multiply(dest), b[3]);
      const choices = [false, true].map((alternate) => axes8.map((k, i) => {
        const angle = !alternate ? e[k] : b[3][1] === k.toUpperCase() ? Math.PI - e[k] : e[k] + Math.PI;
        const n = (angle - b[i]) / rad5;
        return n + Math.round((previous[i] - n) / 360) * 360;
      }));
      const distance3 = (v2) => Math.hypot(...v2.map((n, i) => n - previous[i]));
      previous = distance3(choices[0]) <= distance3(choices[1]) ? choices[0] : choices[1];
      return previous;
    };
  }
  function plan5(entry, args, find2) {
    const { target, newClip, at: at2 = 0, speed = 1, scale: scale2 = 1, map = {}, mirror, retarget = "local", replace = false, loop } = args;
    check6(target === void 0 && text(newClip) || newClip === void 0 && text(target), "\u9700\u6307\u5B9A target \u6216 newClip\uFF0C\u4E8C\u9009\u4E00");
    check6(seconds(at2) && Number.isFinite(speed) && speed > 0, "at \u9700\u4E3A\u975E\u8D1F\u79D2\u6570\uFF0Cspeed \u9700\u4E3A\u6B63\u6570");
    check6(scale2 === "bone" || Number.isFinite(scale2) && scale2 > 0, "scale \u9700\u4E3A\u6B63\u6570\u6216 bone");
    check6(mirror === void 0 || axes8.includes(mirror), "mirror \u9700\u4E3A x\u3001y \u6216 z");
    check6(["bind", "local"].includes(retarget), "retarget \u9700\u4E3A bind \u6216 local");
    check6(object2(map) && typeof replace === "boolean", "map \u5E94\u4E3A\u5BF9\u8C61\uFF0Creplace \u5E94\u4E3A\u5E03\u5C14\u503C");
    const mapped = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set(), tracks = [], pairs2 = [];
    for (const [key, value] of Object.entries(map)) {
      const src = find2(entry.nodes, key, "map \u6E90");
      check6(!mapped.has(src) && (value === null || text(value)), `map.${key} \u91CD\u590D\u6216\u65E0\u6548`);
      mapped.set(src, value);
    }
    for (const src of select2(entry.nodes, args.bones, find2)) {
      const selected = Object.entries(src.tracks).filter(([channel]) => !args.channels || args.channels.includes(channel));
      if (!selected.length) continue;
      const list4 = src.type === "bone" ? Group.all : controllers();
      const id2 = mapped.has(src) ? mapped.get(src) : list4.some((n) => n.uuid === src.uuid) ? src.uuid : src.name;
      if (id2 === null) continue;
      const dst = find2(list4, id2, "\u76EE\u6807\u8282\u70B9");
      check6(!used.has(dst) && !dst.locked, `${dst.name} \u5DF2\u9501\u5B9A\u6216\u591A\u4E2A\u6E90\u6620\u5C04\u5230\u540C\u4E00\u8282\u70B9`);
      used.add(dst);
      const bind = rest(dst);
      pairs2.push({ source: src.name, target: dst.name, type: src.type });
      for (const [channel, keys2] of selected) {
        const convert = transform2(src, bind, channel, args);
        const keyframes = keys2.map(([time, ...value]) => ({ time: at2 + time / speed, value: convert(value) }));
        tracks.push({ [src.type]: dst.uuid, channel, interpolation: "linear", ...Format.id === "geckolib_model" && { easing: "linear" }, keyframes });
      }
    }
    const motion2 = { animation_id: target, name: newClip, replace, loop, tracks };
    const checked = planMotion(motion2);
    let keys = 0, replacements = 0, retained = 0;
    for (const track of checked.tracks) {
      const existing = checked.target?.animators[track.group.uuid];
      check6(track.channel !== "rotation" || !existing?.rotation_global, `${track.group.name} \u76EE\u6807\u4E3A\u5168\u5C40\u65CB\u8F6C\uFF0C\u9700\u5148\u8F6C\u4E3A\u5C40\u90E8\u65CB\u8F6C`);
      keys += track.keys.length;
      const replaced = new Set(track.keys.map((k) => k.existing).filter(Boolean));
      replacements += replaced.size;
      retained += existing?.[track.channel]?.filter((k) => !replaced.has(k) && k.time >= at2 && k.time <= at2 + entry.duration / speed).length ?? 0;
    }
    const report = { target: checked.target?.name ?? checked.name, range: [at2, at2 + entry.duration / speed], tracks: tracks.length, keys, replacements, retained, pairs: pairs2 };
    if (args.details) report.proposed = tracks;
    return { motion: motion2, report };
  }
  function summary(name, entry) {
    const tracks = entry.nodes.flatMap((n) => Object.values(n.tracks));
    return { name, kind: entry.kind, duration: entry.duration, nodes: entry.nodes.length, tracks: tracks.length, keys: tracks.reduce((sum, k) => sum + k.length, 0) };
  }
  function registerLibrary({ add: add4, find: find2, info: info2, ops: ops2 }) {
    const libraries = /* @__PURE__ */ new Map();
    add4("library", help7, (args, owner) => {
      const { op = "list", name, preview = false, overwrite = false, channels: mask = channels3 } = args;
      check6(typeof op === "string" && Object.hasOwn(fields8, op), `op \u53EF\u9009 ${Object.keys(fields8).join("\u3001")}`);
      for (const k of Object.keys(args)) check6(k === "op" || k === "preview" || fields8[op].includes(k), `library ${op} \u4E0D\u652F\u6301\u5B57\u6BB5 ${k}`);
      check6(Array.isArray(mask) && mask.length && mask.every((c) => channels3.includes(c)) && new Set(mask).size === mask.length, "channels \u9700\u4E3A\u4E0D\u91CD\u590D\u7684 position\u3001rotation\u3001scale \u6570\u7EC4");
      const library = libraries.get(owner) ?? /* @__PURE__ */ new Map();
      if (op === "list") return info2([...library].map(([k, e]) => summary(k, e)));
      check6(text(name), "name \u9700\u4E3A 1\u2013256 \u5B57\u7B26\u7684\u5E93\u5185\u540D\u79F0");
      check6(typeof preview === "boolean" && typeof overwrite === "boolean", "preview \u548C overwrite \u9700\u4E3A\u5E03\u5C14\u503C");
      if (["pose", "clip", "import"].includes(op)) {
        check6(overwrite || !library.has(name), `${name} \u5DF2\u5B58\u5728\uFF0C\u8986\u76D6\u9700 overwrite:true`);
        const entry2 = op === "import" ? validate4(args.data) : capture2(args, find2);
        const result = summary(name, entry2);
        const others = [...library].filter(([k]) => k !== name);
        check6(others.length < 64 && others.reduce((n, [k, e]) => n + summary(k, e).keys, result.keys) <= 65536, "\u52A8\u4F5C\u5E93\u6BCF\u4E2A owner \u6700\u591A 64 \u9879\u300165536 \u952E\uFF0C\u8BF7\u5148\u5BFC\u51FA\u5E76\u79FB\u9664\u4E0D\u7528\u7684\u6761\u76EE");
        if (!preview) {
          library.set(name, entry2);
          libraries.set(owner, library);
        }
        return info2({ ...result, preview });
      }
      const entry = library.get(name);
      check6(entry, `\u52A8\u4F5C\u5E93\u91CC\u627E\u4E0D\u5230 ${name}\uFF0C\u7528 op:list \u67E5\u770B`);
      if (op === "export") return info2(structuredClone(entry));
      if (op === "remove") {
        if (!preview) {
          library.delete(name);
          if (!library.size) libraries.delete(owner);
        }
        return info2({ name, preview, removed: !preview });
      }
      const { motion: motion2, report } = plan5(entry, args, find2);
      if (op === "plan" || preview) return info2({ name, preview: true, ...report });
      return ops2.motion.run(motion2, owner);
    });
  }

  // desktop/motion-audit.js
  var help8 = `\u53EA\u8BFB\u91C7\u6837 motion_audit\uFF1Aclip \u4E3A\u52A8\u753B\u540D\u6216 UUID\uFF0Crange:[\u8D77\u79D2,\u6B62\u79D2] \u9ED8\u8BA4\u6574\u6BB5\uFF0Cfps \u9ED8\u8BA4 30\uFF081\u2013120\uFF09\uFF0C\u8865\u91C7\u5173\u952E\u5E27\u3001\u63A5\u89E6\u8FB9\u754C\u53CA\u672B\u5E27\uFF0C\u81F3\u591A 1201 \u70B9\u3002bones \u9650\u5B9A\u52A8\u529B\u5B66\u548C\u63A5\u7F1D\u68C0\u67E5\u7684\u9AA8\u9ABC\u6216\u5B9A\u4F4D\u5668\u3002loop \u9ED8\u8BA4\u53EA\u67E5\u5B8C\u6574\u5FAA\u73AF\uFF1BnextClip \u6BD4\u8F83\u672C\u6BB5\u672B\u59FF\u4E0E\u4E0B\u4E00\u7247\u6BB5\u8D77\u59FF\u3001\u901F\u5EA6\u3002\u8DDD\u79BB\u4E3A\u6A21\u578B\u5355\u4F4D\uFF0C\u89D2\u5EA6\u4E3A\u5EA6\u3002
contacts:[{bone,range,point?,target?,targetPoint?,axes?,velocity?,tolerance?}]\u3002point \u662F\u9AA8\u8F74\u5C40\u90E8\u504F\u79FB\uFF1B\u65E0 target \u6D4B\u76F8\u5BF9\u533A\u95F4\u9996\u5E27\u6ED1\u79FB\uFF08\u9ED8\u8BA4 xz\uFF09\uFF0C\u6709 target \u6D4B\u4E0E\u76EE\u6807\u70B9\u95F4\u8DDD\uFF08\u9ED8\u8BA4 xyz\uFF09\uFF1Bvelocity \u4E3A\u6A21\u578B\u7A7A\u95F4\u989D\u5916\u5E73\u79FB\u901F\u5EA6\u3002\u5355\u523B\u547D\u4E2D\u53EF\u7528 [t,t] \u548C target\u3002
\u9ED8\u8BA4\u68C0\u67E5\u5DF2\u6FC0\u6D3B IK\u3001\u4E0D\u540C\u7236\u7EA7\u95F4\u53EF\u89C1\u65B9\u76D2\u7684\u91C7\u6837\u7A7F\u900F\uFF1Bcollisions:false \u5173\u95ED\uFF0Ccubes \u9650\u5B9A\u65B9\u76D2\u96C6\u5408\uFF0CignorePairs:[[\u76D2A,\u76D2B]] \u6392\u9664\u5141\u8BB8\u642D\u63A5\u3002thresholds \u53EF\u8BBE slip\u3001contact\u3001reach\u3001ikGap\u3001penetration\u3001step\u3001speed\u3001angularSpeed\u3001velocityJump\u3001angularJump\u3001acceleration\u3001jerk\u3001position\u3001angle\u3001scale\u3001velocity\u3001angularVelocity\u3002\u8FDE\u7EED\u8D85\u9650\u5408\u5E76\uFF1Bitems \u5217\u51FA\u8D77\u6B62\u3001\u5CF0\u503C\u65F6\u523B\u548C\u5BF9\u8C61\uFF0Coffset/limit \u7FFB\u9875\uFF0CreviewTimes \u7528\u4E8E bb_render \u590D\u67E5\u3002\u91C7\u6837\u95F4\u53EF\u80FD\u6F0F\u68C0\uFF0C\u547D\u4E2D\u53CA\u523B\u610F\u642D\u63A5\u9700\u7ED3\u5408\u52A8\u4F5C\u5224\u65AD\u3002
\u4F8B\uFF1A{"clip":"animation.walk","fps":60,"contacts":[{"bone":"foot_L","range":[0.12,0.31],"point":[0,-1,0]}],"nextClip":"animation.idle","thresholds":{"slip":0.1}}`;
  var defaults = {
    slip: 0.1,
    contact: 0.1,
    reach: 0.01,
    ikGap: 0.05,
    penetration: 0.01,
    step: 120,
    speed: Infinity,
    angularSpeed: Infinity,
    velocityJump: Infinity,
    angularJump: Infinity,
    acceleration: Infinity,
    jerk: Infinity,
    position: 0.01,
    angle: 1,
    scale: 0.01,
    velocity: 1,
    angularVelocity: 30
  };
  var round6 = (n) => +n.toFixed(6);
  var degrees = 180 / Math.PI;
  var check7 = (ok, message) => {
    if (!ok) throw Error(message);
  };
  var tolerance = (n) => Number.isFinite(n) && n >= 0;
  var object3 = (o) => o && typeof o === "object" && !Array.isArray(o);
  var vector12 = (v, key) => {
    check7(Array.isArray(v) && v.length === 3 && v.every(Number.isFinite), `${key} \u9700\u4E3A\u6709\u9650 XYZ \u6570\u7EC4`);
    return new THREE.Vector3(...v);
  };
  function sampleTimes2(clip, start, end, fps, contacts) {
    const intervals = Math.ceil((end - start) * fps - 1e-9) || 1;
    const budget = "\u91C7\u6837\u8D85\u8FC7 1201 \u70B9\uFF0C\u8BF7\u7F29\u77ED range \u6216\u964D\u4F4E fps";
    check7(intervals <= 1200, budget);
    const times = /* @__PURE__ */ new Set([start, end]);
    for (const c of contacts) for (const t of c.range) times.add(t);
    for (const track of Object.values(clip.animators)) for (const { time } of track.keyframes ?? []) {
      if (time > start && time < end) times.add(time);
      check7(times.size <= 2402, budget);
    }
    for (let i = 1; i < intervals; i++) times.add(start + (end - start) * i / intervals);
    const sorted = [...times].sort((a, b) => a - b);
    const result = [];
    for (const t of sorted) {
      if (result.length && t - result.at(-1) < 1e-8) continue;
      result.push(t);
    }
    check7(result.length <= 1201, budget);
    return result;
  }
  function activeIK(clip) {
    const chains = [], driven = /* @__PURE__ */ new Set();
    for (const control of Project.elements) {
      if (control.type !== "null_object" || !control.ik_target || !clip.animators[control.uuid]?.position?.length) continue;
      const bones = control.constructor.animator?.getIKChain?.(control)?.bones;
      check7(bones?.length >= 2, `IK\u300C${control.name}\u300D\u7F3A\u5C11\u6709\u6548\u9AA8\u94FE\uFF0C\u8BF7\u68C0\u67E5 rig`);
      for (const b of bones.slice(0, -1)) driven.add(b);
      if (control.lock_ik_target_rotation && bones.at(-1).type === "group") driven.add(bones.at(-1));
      chains.push({ control, bones });
    }
    return { chains, tracks: [...driven].map((group) => ({ group })) };
  }
  function boxSource(cube3, index2) {
    const positions = cube3.mesh?.geometry?.attributes?.position;
    check7(positions?.count, `\u65B9\u76D2\u300C${cube3.name}\u300D\u7F3A\u5C11\u51E0\u4F55\uFF0C\u4E0D\u80FD\u68C0\u67E5\u7A7F\u900F`);
    const box2 = new THREE.Box3().setFromBufferAttribute(positions);
    return { cube: cube3, index: index2, center: box2.getCenter(new THREE.Vector3()), half: box2.getSize(new THREE.Vector3()).multiplyScalar(0.5) };
  }
  function boxPose({ cube: cube3, index: index2, center, half }, matrix) {
    const p = center.clone().applyMatrix4(matrix);
    const edges2 = ["x", "y", "z"].map((key, i) => new THREE.Vector3().setFromMatrixColumn(matrix, i).multiplyScalar(half[key]));
    const extent = (key) => Math.abs(edges2[0][key]) + Math.abs(edges2[1][key]) + Math.abs(edges2[2][key]);
    const dx = extent("x"), dy = extent("y"), dz = extent("z");
    check7(Number.isFinite(p.x + p.y + p.z + dx + dy + dz), `\u65B9\u76D2\u300C${cube3.name}\u300D\u59FF\u6001\u65E0\u6548`);
    if (Math.abs(matrix.determinant()) * half.x * half.y * half.z < 1e-12) return;
    return { cube: cube3, index: index2, p, edges: edges2, min: p.x - dx, max: p.x + dx, dy, dz };
  }
  function penetration(a, b) {
    const delta = a.p.clone().sub(b.p), axis2 = new THREE.Vector3();
    const radius2 = ({ edges: e }) => Math.abs(axis2.dot(e[0])) + Math.abs(axis2.dot(e[1])) + Math.abs(axis2.dot(e[2]));
    let depth = Infinity;
    function separated(u, v) {
      axis2.crossVectors(u, v);
      if (axis2.lengthSq() < 1e-24) return false;
      axis2.normalize();
      depth = Math.min(depth, radius2(a) + radius2(b) - Math.abs(axis2.dot(delta)));
      return depth <= 1e-8;
    }
    for (const { edges: e } of [a, b]) for (let i = 0; i < 3; i++) if (separated(e[i], e[(i + 1) % 3])) return 0;
    for (const u of a.edges) for (const v of b.edges) if (separated(u, v)) return 0;
    return depth;
  }
  function checkCollisions(boxes, ignore2, measure3, budget) {
    boxes.sort((a, b) => a.min - b.min);
    for (let i = 0; i < boxes.length; i++) {
      const a = boxes[i];
      for (let j = i + 1; j < boxes.length && boxes[j].min < a.max; j++) {
        check7(++budget.pairs <= 3e6, "\u78B0\u649E\u5019\u9009\u8FC7\u591A\uFF0C\u8BF7\u9650\u5B9A cubes\u3001range \u6216\u5173\u95ED collisions");
        const b = boxes[j];
        if (a.cube.parent === b.cube.parent || Math.abs(a.p.y - b.p.y) >= a.dy + b.dy || Math.abs(a.p.z - b.p.z) >= a.dz + b.dz) continue;
        const [left, right] = a.index < b.index ? [a.cube, b.cube] : [b.cube, a.cube];
        if (ignore2.has(`${left.uuid}/${right.uuid}`)) continue;
        const depth = penetration(a, b);
        if (depth > 0) measure3("penetration", left, depth, right);
      }
    }
  }
  function angular(a, b, dt) {
    const q = b.clone().multiply(a.clone().invert()).normalize();
    const v = new THREE.Vector3(q.x, q.y, q.z);
    const angle = 2 * Math.atan2(v.length(), Math.abs(q.w)) * degrees;
    return v.normalize().multiplyScalar((q.w < 0 ? -angle : angle) / dt);
  }
  function dynamics(last, pose2, measure3, bone) {
    const dt = pose2.t - last.t;
    pose2.v = pose2.p.clone().sub(last.p).divideScalar(dt);
    pose2.w = angular(last.q, pose2.q, dt);
    pose2.dt = dt;
    measure3("speed", bone, pose2.v.length());
    measure3("angularSpeed", bone, pose2.w.length());
    measure3("step", bone, pose2.w.length() * dt);
    if (!last.v) return;
    const dv = pose2.v.clone().sub(last.v);
    measure3("velocityJump", bone, dv.length());
    measure3("angularJump", bone, pose2.w.distanceTo(last.w));
    pose2.a = dv.multiplyScalar(2 / (dt + last.dt));
    measure3("acceleration", bone, pose2.a.length());
    if (last.a) measure3("jerk", bone, pose2.a.distanceTo(last.a) * 3 / (dt + last.dt + last.prevDt));
    pose2.prevDt = last.dt;
  }
  function endpoint(samples, atStart) {
    const point4 = atStart ? samples[0] : samples.at(-1);
    if (samples.length < 2) return point4;
    const a = atStart ? samples[1] : samples.at(-1);
    const b = atStart ? samples[2] : samples.at(-2);
    const end = { ...point4 };
    for (const k of ["v", "w"]) end[k] = b?.[k] ? a[k].clone().lerp(b[k], -a.dt / (a.dt + b.dt)) : a[k];
    return end;
  }
  function compare2(left, right, bone, measure3) {
    measure3("position", bone, left.p.distanceTo(right.p));
    measure3("angle", bone, left.q.angleTo(right.q) * degrees);
    measure3("scale", bone, left.s.distanceTo(right.s));
    if (left.v && right.v) {
      measure3("velocity", bone, left.v.distanceTo(right.v));
      measure3("angularVelocity", bone, left.w.distanceTo(right.w));
    }
  }
  function audit2(args, find2) {
    const { clip: id2, fps = 30, thresholds = {}, offset = 0, limit = 12, collisions = true, ignorePairs = [], contacts: requests = [] } = args;
    for (const key of Object.keys(args)) check7(["clip", "range", "fps", "bones", "contacts", "collisions", "cubes", "ignorePairs", "loop", "nextClip", "thresholds", "limit", "offset"].includes(key), `motion_audit \u672A\u77E5\u5B57\u6BB5 ${key}`);
    check7(typeof id2 === "string" && id2.trim(), "clip \u9700\u4E3A\u52A8\u753B\u540D\u6216 UUID");
    const clip = find2(Project.animations, id2, "clip");
    const next = args.nextClip === void 0 ? null : find2(Project.animations, args.nextClip, "nextClip");
    const range = args.range ?? [0, clip.length];
    check7(Array.isArray(range) && range.length === 2 && range.every(tolerance) && range[1] - range[0] >= 1e-6 && range[1] <= clip.length, "range \u9700\u5728\u52A8\u753B\u5185\uFF0C\u8D77\u79D2\u5C0F\u4E8E\u6B62\u79D2\uFF0C\u65F6\u957F\u81F3\u5C11 0.000001 \u79D2");
    const [start, end] = range;
    const loop = args.loop ?? (clip.loop === "loop" && start === 0 && end === clip.length);
    check7(typeof collisions === "boolean" && typeof loop === "boolean", "collisions \u548C loop \u987B\u4E3A\u5E03\u5C14\u503C");
    check7(Number.isInteger(fps) && fps >= 1 && fps <= 120, "fps \u9700\u4E3A 1\u2013120 \u7684\u6574\u6570");
    check7(Number.isInteger(offset) && offset >= 0 && Number.isInteger(limit) && limit >= 1 && limit <= 100, "offset \u4ECE 0 \u8D77\uFF0Climit \u53D6 1\u2013100 \u7684\u6574\u6570");
    check7(object3(thresholds) && Object.entries(thresholds).every(([key, n]) => Object.hasOwn(defaults, key) && tolerance(n)), `thresholds \u53EA\u652F\u6301\u975E\u8D1F\u6570\uFF1A${Object.keys(defaults).join("\u3001")}`);
    const limits = { ...defaults, ...thresholds };
    const nodes2 = [...Group.all, ...Project.elements.filter((n) => ["locator", "armature_bone", "null_object", "cube"].includes(n.type))];
    const select3 = (all, list4, field2) => {
      check7(Array.isArray(list4) && list4.length > 0, `${field2} \u987B\u4E3A\u975E\u7A7A\u540D\u79F0\u6216 UUID \u6570\u7EC4`);
      return [...new Set(list4.map((id3, i) => find2(all, id3, `${field2}[${i}]`)))];
    };
    const bones = args.bones === void 0 ? [...Group.all, ...Project.elements.filter((n) => n.type === "armature_bone")] : select3(nodes2, args.bones, "bones");
    check7(Array.isArray(requests) && requests.length <= 256, "contacts \u9700\u4E3A\u81F3\u591A 256 \u9879\u6570\u7EC4");
    const contacts = requests.map((c, i) => {
      const label5 = `contacts[${i}]`;
      check7(object3(c), `${label5} \u5E94\u4E3A\u5BF9\u8C61`);
      for (const key of Object.keys(c)) check7(["bone", "range", "point", "target", "targetPoint", "axes", "velocity", "tolerance"].includes(key), `${label5} \u672A\u77E5\u5B57\u6BB5 ${key}`);
      const target = c.target === void 0 ? null : find2(nodes2, c.target, `${label5}.target`);
      const interval2 = c.range ?? range;
      check7(Array.isArray(interval2) && interval2.length === 2 && interval2.every(tolerance) && start <= interval2[0] && interval2[0] <= interval2[1] && interval2[1] <= end, `${label5}.range \u9700\u5728\u672C\u6B21\u91C7\u6837\u533A\u95F4\u5185`);
      check7(target || interval2[0] < interval2[1] && c.targetPoint === void 0, `${label5} \u5355\u65F6\u523B\u63A5\u89E6\u6216 targetPoint \u9700\u8981 target`);
      const axes9 = c.axes ?? (target ? "xyz" : "xz");
      check7(typeof axes9 === "string" && /^[xyz]{1,3}$/.test(axes9) && new Set(axes9).size === axes9.length, `${label5}.axes \u9700\u4E3A xyz \u975E\u7A7A\u5B50\u96C6`);
      check7(c.tolerance === void 0 || tolerance(c.tolerance), `${label5}.tolerance \u9700\u4E3A\u975E\u8D1F\u6570`);
      const vec4 = (key) => vector12(c[key] ?? [0, 0, 0], `${label5}.${key}`);
      return { bone: find2(nodes2, c.bone, `${label5}.bone`), range: interval2, axes: axes9, point: vec4("point"), target, targetPoint: vec4("targetPoint"), velocity: vec4("velocity"), tolerance: c.tolerance };
    });
    const times = sampleTimes2(clip, start, end, fps, contacts);
    const allCubes = Project.elements.filter((c) => c.type === "cube");
    const cubes = collisions ? args.cubes === void 0 ? allCubes : select3(allCubes, args.cubes, "cubes") : [];
    check7(Array.isArray(ignorePairs), "ignorePairs \u5E94\u4E3A\u65B9\u76D2\u5BF9\u6570\u7EC4");
    const ignore2 = /* @__PURE__ */ new Set();
    for (const pair3 of ignorePairs) {
      check7(Array.isArray(pair3) && pair3.length === 2, "ignorePairs \u6BCF\u9879\u5E94\u4E3A\u4E24\u4E2A\u65B9\u76D2\u540D\u6216 UUID");
      const [a, b] = pair3.map((id3) => find2(allCubes, id3, "ignorePairs"));
      ignore2.add(`${a.uuid}/${b.uuid}`);
      ignore2.add(`${b.uuid}/${a.uuid}`);
    }
    check7(times.length * (nodes2.length + contacts.length) <= 1e6, "\u91C7\u6837\u91CF\u8FC7\u5927\uFF0C\u8BF7\u7F29\u77ED range \u6216\u964D\u4F4E fps");
    const sources2 = cubes.map(boxSource);
    const counts = /* @__PURE__ */ new Map();
    for (const node of nodes2) counts.set(node.name, (counts.get(node.name) ?? 0) + 1);
    const name = (n) => counts.get(n.name) > 1 ? `${n.name}#${n.uuid}` : n.name;
    const peaks = {}, items = [], ongoing = /* @__PURE__ */ new Map(), budget = { pairs: 0 };
    let frame3 = 0, time = start, phase = "motion";
    function measure3(type, bone, value, other, threshold = limits[type], slot = "") {
      check7(Number.isFinite(value), `${name(bone)} ${time}s ${type} \u6C42\u503C\u65E0\u6548`);
      const metric = phase === "motion" ? type : `${phase}.${type}`;
      if (!peaks[metric] || value > peaks[metric].value) peaks[metric] = { bone: name(bone), ...other && { other: name(other) }, time, value };
      if (value <= threshold + 1e-8) return;
      const key = `${metric}/${bone.uuid}/${other?.uuid}/${slot}`;
      let issue = ongoing.get(key);
      if (!issue || issue.frame !== frame3 - 1) {
        check7(items.length < 1e4, "\u95EE\u9898\u8D85\u8FC7 10000 \u6761\uFF0C\u8BF7\u7F29\u5C0F range \u6216\u9650\u5B9A\u68C0\u67E5\u5BF9\u8C61");
        issue = { type: metric, bone: name(bone), ...other && { other: name(other) }, ...slot !== "" && { contact: slot }, from: time, time, value, threshold };
        items.push(issue);
        ongoing.set(key, issue);
      }
      issue.frame = frame3;
      issue.to = time;
      if (value > issue.value) {
        issue.time = time;
        issue.value = value;
      }
    }
    const restore = preservePose(clip, next);
    try {
      let sample2 = function(animation, t, rig) {
        evaluatePose(animation, t, rig.tracks);
        Canvas.scene.updateMatrixWorld(true);
        const root = Project.model_3d?.matrixWorld;
        check7(!root || root.determinant() !== 0, "\u5DE5\u7A0B\u6839\u53D8\u6362\u4E0D\u53EF\u9006\uFF0C\u8BF7\u68C0\u67E5\u7F29\u653E");
        const inverse2 = root ? root.clone().invert() : new THREE.Matrix4();
        const matrix = (node) => {
          check7(node.mesh?.matrixWorld, `\u300C${node.name}\u300D\u7F3A\u5C11\u53EF\u91C7\u6837\u7684\u53D8\u6362`);
          return new THREE.Matrix4().multiplyMatrices(inverse2, node.mesh.matrixWorld);
        };
        const point4 = (node, local) => local ? local.clone().applyMatrix4(matrix(node)) : new THREE.Vector3().setFromMatrixPosition(matrix(node));
        const poses = bones.map((b) => ({ t, p: point4(b), q: b.mesh.quaternion.clone(), s: b.mesh.scale.clone() }));
        if (phase !== "motion") return poses;
        for (const [i, c] of contacts.entries()) {
          if (t < c.range[0] - 1e-8 || t > c.range[1] + 1e-8) continue;
          const p = point4(c.bone, c.point).addScaledVector(c.velocity, t - c.range[0]);
          const anchor = c.target ? point4(c.target, c.targetPoint) : c.anchor ??= p.clone();
          const gap2 = Math.hypot(...[...c.axes].map((k) => p[k] - anchor[k]));
          measure3(c.target ? "contact" : "slip", c.bone, gap2, c.target, c.tolerance, i);
        }
        for (const { control, bones: chain } of rig.chains) {
          const joints = chain.map((b) => point4(b)), goal = point4(control);
          let length3 = 0;
          for (let i = 1; i < joints.length; i++) length3 += joints[i].distanceTo(joints[i - 1]);
          measure3("reach", control, Math.max(0, goal.distanceTo(joints[0]) - length3), chain.at(-1));
          measure3("ikGap", control, goal.distanceTo(joints.at(-1)), chain.at(-1));
        }
        const boxes = [];
        for (const source of sources2) {
          let hidden = false;
          for (let node = source.cube.mesh; node; node = node.parent) if (node.visible === false) {
            hidden = true;
            break;
          }
          if (hidden || source.cube.visibility === false) continue;
          const box2 = boxPose(source, matrix(source.cube));
          if (box2) boxes.push(box2);
        }
        checkCollisions(boxes, ignore2, measure3, budget);
        return poses;
      };
      const ik = activeIK(clip);
      const first = bones.map(() => []), last = bones.map(() => []);
      for (time of times) {
        const poses = sample2(clip, time, ik);
        poses.forEach((pose2, i) => {
          if (frame3) dynamics(last[i].at(-1), pose2, measure3, bones[i]);
          if (frame3 < 3) first[i].push(pose2);
          last[i].push(pose2);
          if (last[i].length > 3) last[i].shift();
        });
        frame3++;
      }
      const join2 = (head) => bones.forEach((b, i) => compare2(endpoint(last[i], false), endpoint(head[i], true), b, measure3));
      if (loop) {
        phase = "loop";
        join2(first);
      }
      if (next) {
        phase = "transition";
        const nextRig = activeIK(next), head = bones.map(() => []);
        const ts = next.length > 0 ? sampleTimes2(next, 0, Math.min(next.length, 2 / fps), fps, []).slice(0, 3) : [0];
        for (const t of ts) sample2(next, t, nextRig).forEach((pose2, i) => {
          if (head[i].length) dynamics(head[i].at(-1), pose2, () => {
          }, bones[i]);
          head[i].push(pose2);
        });
        join2(head);
      }
      for (const p of Object.values(peaks)) {
        p.value = round6(p.value);
        p.time = round6(p.time);
      }
      const page2 = items.slice(offset, offset + limit).map(({ frame: frame4, ...item }) => {
        for (const k of ["value", "from", "to", "time"]) item[k] = round6(item[k]);
        return item;
      });
      const hints = /* @__PURE__ */ new Set();
      for (const { type } of page2) {
        if (type === "penetration") hints.add("\u5C40\u90E8\u590D\u67E5\u642D\u63A5\uFF0C\u8C03\u6574\u95F4\u9699\u6216\u7528 ignorePairs \u6807\u8BB0\u5141\u8BB8\u7A7F\u63D2");
        else if (type === "slip" || type === "contact") hints.add("\u6838\u5BF9\u5C40\u90E8\u63A5\u89E6\u70B9\u548C\u6839\u8FD0\u52A8\u8865\u507F\uFF0C\u518D\u8C03\u63A5\u89E6\u6BB5\u63A7\u5236\u5668");
        else if (type === "reach" || type === "ikGap") hints.add("\u7528 rig:true \u770B\u76EE\u6807\u3001\u6781\u70B9\u3001\u81C2\u5C55\u548C\u5173\u8282\u9650\u4F4D");
        else if (type.includes(".")) hints.add("\u5BF9\u7167\u4E24\u7AEF\u59FF\u6001\u548C\u5207\u7EBF\uFF0C\u8C03\u6574\u8FC7\u6E21\u65F6\u957F\u4E0E\u7F13\u52A8");
        else hints.add("\u52A0\u5BC6\u91C7\u6837\u590D\u67E5\u8F6C\u5411\u3001\u6025\u505C\u548C\u63D2\u503C");
      }
      return {
        clip: clip.name,
        range,
        fps,
        samples: times.length,
        bones: bones.length,
        contacts: contacts.length,
        activeIK: ik.chains.length,
        collisions,
        cubes: cubes.length,
        loop,
        ...next && { nextClip: next.name },
        total: items.length,
        offset,
        next: offset + page2.length < items.length ? offset + page2.length : null,
        reviewTimes: [...new Set(page2.map((item) => item.time))].sort((a, b) => a - b).slice(0, 16),
        hints: [...hints],
        items: page2,
        peaks
      };
    } finally {
      restore();
    }
  }
  function registerMotionAudit({ add: add4, find: find2, info: info2 }) {
    add4("motion_audit", help8, (args) => info2(audit2(args, find2)));
  }

  // desktop/paint-face.js
  var sides4 = ["north", "south", "east", "west", "up", "down"];
  var help9 = `\u6309\u65B9\u76D2\u8868\u9762\u50CF\u7D20\u7ED8\u5236\uFF0C\u81EA\u52A8\u6362\u7B97 UV\u3001\u7FFB\u8F6C\u3001\u65CB\u8F6C\u548C\u4F4D\u56FE\u5BC6\u5EA6\u3002op:plan\uFF08\u9ED8\u8BA4\uFF09\u8BD5\u7B97\uFF0Cop:apply \u4E00\u6B21\u64A4\u9500\u3002\u4EC5\u672A\u9501\u5B9A\u7684\u5185\u5D4C\u9759\u6001\u5355\u5C42\u8D34\u56FE\u3002
\u4F8B\uFF1A{"op":"plan","cube":"head","face":"north","strokes":[{"rect":[1,2,2,1],"color":"#332211"}]}\u3002cube \u586B\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF0Cface \u4E3A north/south/east/west/up/down\u3002\u9762\u5DE6\u4E0A\u89D2\u4E3A [0,0]\uFF0C\u5411\u53F3\u4E0B\u9012\u589E\uFF0C\u8D8A\u754C\u88C1\u526A\u3002
strokes \u6BCF\u7B14\u9009 rect:[x,y,\u5BBD,\u9AD8]\u3001points:[[x,y],\u2026] \u8FDE\u7EBF\uFF08size \u9ED8\u8BA4 1\uFF09\u6216 fill:true\uFF1Bcolor:#RRGGBB \u6216 #RRGGBBAA \u76F4\u63A5\u66FF\u6362\uFF0Cerase:true \u64E6\u9664\u3002faces \u6570\u7EC4\u4EE3\u66FF face \u53EF\u91CD\u590D\u56FE\u6848\uFF0Clayout:"strip" \u4ECE\u5DE6\u81F3\u53F3\u62FC\u63A5\u8FDE\u7EED\u7ED8\u5236\u3002\u591A\u76D2\u7528 items:[{cube,faces,strokes},\u2026]\u3002\u547D\u4E2D\u5171\u4EAB UV \u9ED8\u8BA4\u963B\u6B62\uFF0C\u6838\u5BF9 shared \u540E\u53EF\u5728\u9876\u5C42\u4F20 allowShared:true\u3002`;
  function checkFields(value, names2, label5) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw Error(`${label5} \u9700\u4E3A\u5BF9\u8C61`);
    for (const key of Object.keys(value)) if (!names2.includes(key)) throw Error(`${label5} \u672A\u77E5\u5B57\u6BB5 ${key}`);
  }
  function textureOf(face2) {
    if (face2.texture === null || face2.enabled === false) return;
    return face2.getTexture?.() || Texture.all.find((t) => t.uuid === face2.texture) || Format.single_texture && !face2.texture && Texture.getDefault?.();
  }
  function density(texture) {
    const w = Format.per_texture_uv_size ? texture.uv_width : Project.texture_width;
    const h = Format.per_texture_uv_size ? texture.uv_height : Project.texture_height;
    const { width, height } = texture.canvas;
    if (![w, h, width, height].every((v) => Number.isFinite(v) && v > 0)) throw Error(`${texture.name} \u4F4D\u56FE\u6216\u903B\u8F91 UV \u5C3A\u5BF8\u65E0\u6548`);
    return [width / w, height / h];
  }
  function projection(face2, texture, label5, offset) {
    const rotation2 = face2.rotation ?? 0;
    if (![0, 90, 180, 270].includes(rotation2)) throw Error(`${label5} \u4E0D\u652F\u6301\u65CB\u8F6C ${rotation2}\xB0`);
    if (!Array.isArray(face2.uv) || face2.uv.length !== 4 || !face2.uv.every(Number.isFinite)) throw Error(`${label5} UV \u65E0\u6548`);
    const scale2 = density(texture);
    const edges2 = face2.uv.map((v2, i) => v2 * scale2[i % 2]);
    const { width, height } = texture.canvas;
    if (edges2.some((v2, i) => v2 < -1e-7 || v2 > (i % 2 ? height : width) + 1e-7)) throw Error(`${label5} UV \u8D85\u51FA\u8D34\u56FE\u8303\u56F4\uFF0C\u8BF7\u5148\u8C03\u6574\u5E03\u5C40`);
    const [u, v, r, b] = edges2.map((n) => Math.ceil(n - 0.5));
    const w = Math.abs(r - u), h = Math.abs(b - v);
    if (!w || !h) throw Error(`${label5} \u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u50CF\u7D20\u4E2D\u5FC3\uFF0C\u8BF7\u68C0\u67E5 UV \u5C3A\u5BF8`);
    const [sx, sy] = rotation2 % 180 ? [h, w] : [w, h];
    const map = (x, y) => {
      x -= offset;
      if (rotation2 === 90) [x, y] = [y, h - x];
      if (rotation2 === 180) [x, y] = [w - x, h - y];
      if (rotation2 === 270) [x, y] = [w - y, x];
      return [u + Math.sign(r - u) * x, v + Math.sign(b - v) * y];
    };
    return { offset, size: [sx, sy], rotation: rotation2, map };
  }
  function vector13(v, n) {
    return Array.isArray(v) && v.length === n && v.every((x) => Number.isInteger(x) && Math.abs(x) <= 1e6);
  }
  function strokeRects(s, label5, width, height, emit) {
    checkFields(s, ["fill", "rect", "points", "size", "color", "erase"], label5);
    if (s.erase !== void 0 && typeof s.erase !== "boolean") throw Error(`${label5}.erase \u9700\u4E3A\u5E03\u5C14\u503C`);
    if (s.erase ? s.color !== void 0 : typeof s.color !== "string" || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(s.color)) {
      throw Error(`${label5} \u7528 color:#RRGGBB\u3001#RRGGBBAA \u6216 erase:true\uFF0C\u4E8C\u9009\u4E00`);
    }
    if (["fill", "rect", "points"].filter((k) => s[k] !== void 0).length !== 1 || s.size !== void 0 && !s.points) {
      throw Error(`${label5} \u8BF7\u9009 fill:true\u3001rect \u6216 points\uFF08\u53EF\u5E26 size\uFF09\u4E4B\u4E00`);
    }
    if (s.fill !== void 0) {
      if (s.fill !== true) throw Error(`${label5}.fill \u9700\u4E3A true`);
      return emit(0, 0, width, height);
    }
    if (s.rect !== void 0) {
      if (!vector13(s.rect, 4) || s.rect[2] <= 0 || s.rect[3] <= 0) throw Error(`${label5}.rect \u9700\u4E3A\u6574\u6570 [x,y,\u6B63\u5BBD,\u6B63\u9AD8]`);
      return emit(...s.rect);
    }
    const { points: points2, size: size2 = 1 } = s;
    if (!Array.isArray(points2) || !points2.length || points2.length > 8192 || !points2.every((p) => vector13(p, 2))) throw Error(`${label5}.points \u9700\u4E3A 1\u20138192 \u4E2A\u6574\u6570\u70B9 [x,y]`);
    if (!Number.isInteger(size2) || size2 < 1 || size2 > 4096) throw Error(`${label5}.size \u9700\u4E3A 1\u20134096 \u7684\u6574\u6570`);
    const d = Math.floor((size2 - 1) / 2);
    let [x, y] = points2[0];
    emit(x - d, y - d, size2, size2);
    for (const [a, b] of points2.slice(1)) {
      const steps = Math.max(Math.abs(a - x), Math.abs(b - y));
      for (let i = 1; i <= steps; i++) emit(Math.round(x + (a - x) * i / steps) - d, Math.round(y + (b - y) * i / steps) - d, size2, size2);
      x = a;
      y = b;
    }
  }
  function sharedFaces(targets, textures2) {
    const shared = /* @__PURE__ */ new Set();
    let budget = 4e6;
    for (const element of [...Cube.all, ...globalThis.Mesh?.all ?? []]) {
      for (const [side, face2] of Object.entries(element.faces)) {
        const texture = textureOf(face2);
        if (!textures2.has(texture)) continue;
        const [sx, sy] = textures2.get(texture);
        const uv = Array.isArray(face2.uv) ? face2.uv : Object.values(face2.uv ?? {}).flat();
        let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
        for (let i = 0; i < uv.length; i += 2) {
          const x = uv[i] * sx, y = uv[i + 1] * sy;
          l = Math.min(l, x);
          r = Math.max(r, x);
          t = Math.min(t, y);
          b = Math.max(b, y);
        }
        if (!(r > l && b > t)) continue;
        for (const target of targets) {
          if (target.tile === face2 || target.texture !== texture) continue;
          const [x0, y0, x1, y1] = target.bounds;
          if (l >= x1 || t >= y1 || r <= x0 || b <= y0) continue;
          if (target.writes.some(({ rect: [x, y, w, h] }) => {
            if (--budget < 0) throw Error("\u5171\u4EAB UV \u68C0\u67E5\u91CF\u8FC7\u5927\uFF0C\u8BF7\u62C6\u5206\u7ED8\u5236");
            return x < r - 1e-7 && x + w > l + 1e-7 && y < b - 1e-7 && y + h > t + 1e-7;
          })) {
            shared.add(`${element.name}.${side} (${element.uuid})`);
            break;
          }
        }
      }
    }
    return [...shared];
  }
  function plan6(args, find2) {
    const itemKeys = ["cube", "face", "faces", "layout", "strokes", "space"];
    checkFields(args, ["op", "allowShared", ...args.items === void 0 ? itemKeys : ["items"]], "paint_face");
    const { op = "plan", allowShared = false, items = [args] } = args;
    if (!["plan", "apply"].includes(op)) throw Error("op \u9700\u4E3A plan \u6216 apply");
    if (typeof allowShared !== "boolean") throw Error("allowShared \u9700\u4E3A\u5E03\u5C14\u503C");
    if (!Array.isArray(items) || !items.length || items.length > 128) throw Error("items \u9700\u4E3A 1\u2013128 \u9879");
    const targets = [], textures2 = /* @__PURE__ */ new Map();
    let budget = 65536, clipped = 0, count = 0, area2 = 0;
    for (const [i, item] of items.entries()) {
      const label5 = `items[${i}]`;
      if (item !== args) checkFields(item, itemKeys, label5);
      const { cube: id2, face: face2, faces: faces2 = [face2], layout: layout3 = "repeat", strokes, space = "face_pixel" } = item;
      if (space !== "face_pixel") throw Error(`${label5}.space \u4EC5\u652F\u6301 face_pixel`);
      if (typeof id2 !== "string" || !id2.trim()) throw Error(`${label5}.cube \u9700\u4E3A\u540D\u79F0\u6216 UUID`);
      const cube3 = find2(Cube.all, id2, `${label5}.cube`);
      if (cube3.locked) throw Error(`${cube3.name} \u5DF2\u9501\u5B9A`);
      if (!Array.isArray(faces2) || !faces2.length || face2 !== void 0 && item.faces !== void 0 || !faces2.every((k) => sides4.includes(k)) || new Set(faces2).size !== faces2.length) {
        throw Error(`${label5} \u7528 face \u6216\u4E0D\u91CD\u590D\u7684 faces \u6570\u7EC4\uFF0C\u65B9\u5411\u53EF\u9009 ${sides4.join("/")}`);
      }
      if (!["repeat", "strip"].includes(layout3)) throw Error(`${label5}.layout \u9700\u4E3A repeat \u6216 strip`);
      if (!Array.isArray(strokes) || !strokes.length || strokes.length > 4096) throw Error(`${label5}.strokes \u9700\u4E3A 1\u20134096 \u7B14`);
      let width = 0, height = 0;
      const group = faces2.map((side) => {
        const name = `${cube3.name}.${side}`, tile = cube3.faces[side];
        const texture = tile && textureOf(tile);
        if (!texture || !Texture.all.includes(texture)) throw Error(`${name} \u672A\u7ED1\u5B9A\u6709\u6548\u8D34\u56FE`);
        if (texture.locked || !texture.internal || texture.layers_enabled || texture.frameCount > 1) throw Error(`${name} \u4EC5\u652F\u6301\u672A\u9501\u5B9A\u7684\u5185\u5D4C\u9759\u6001\u5355\u5C42\u8D34\u56FE`);
        const projected = projection(tile, texture, name, layout3 === "strip" ? width : 0);
        width = Math.max(width, projected.offset + projected.size[0]);
        height = Math.max(height, projected.size[1]);
        const target = { ...projected, cube: cube3.uuid, name, tile, texture, writes: [], bounds: [Infinity, Infinity, -Infinity, -Infinity] };
        targets.push(target);
        return target;
      });
      for (const [j, s] of strokes.entries()) strokeRects(s, `${label5}.strokes[${j}]`, width, height, (x, y, w, h) => {
        if ((budget -= group.length) < 0) throw Error("\u5355\u6B21\u6700\u591A 65536 \u4E2A\u9762\u7B14\u89E6\uFF0C\u8BF7\u62C6\u5206\u7ED8\u5236");
        let cropped = x < 0 || y < 0 || x + w > width || y + h > height;
        for (const target of group) {
          const { offset, size: size2, map, bounds: bounds5, texture } = target;
          const left = Math.max(x, offset), top = Math.max(y, 0), right = Math.min(x + w, offset + size2[0]), bottom = Math.min(y + h, size2[1]);
          if (layout3 === "repeat" && x + w > size2[0] || right > left && y + h > size2[1]) cropped = true;
          if (right <= left || bottom <= top) continue;
          const [u, v] = map(left, top), [r, b] = map(right, bottom);
          const rect = [Math.min(u, r), Math.min(v, b), Math.abs(r - u), Math.abs(b - v)];
          bounds5[0] = Math.min(bounds5[0], u, r);
          bounds5[1] = Math.min(bounds5[1], v, b);
          bounds5[2] = Math.max(bounds5[2], u, r);
          bounds5[3] = Math.max(bounds5[3], v, b);
          area2 += rect[2] * rect[3];
          if (area2 > 64e6) throw Error("\u7D2F\u8BA1\u7ED8\u5236\u8D85\u8FC7 6400 \u4E07\u50CF\u7D20\uFF0C\u8BF7\u62C6\u5206\u7ED8\u5236");
          target.writes.push({ rect, color: s.color });
          if (!textures2.has(texture)) textures2.set(texture, density(texture));
          count++;
        }
        if (cropped && !s.fill) clipped++;
      });
    }
    const shared = sharedFaces(targets, textures2);
    const blockers = [];
    if (!count) blockers.push("\u5168\u90E8\u7B14\u89E6\u5728\u9762\u5916\uFF0C\u8BF7\u8C03\u6574\u5750\u6807");
    if (shared.length && !allowShared) blockers.push(`\u547D\u4E2D\u5171\u4EAB UV\uFF1A${shared[0]}\uFF0C\u6838\u5BF9\u540E\u53EF\u4F20 allowShared:true`);
    const report = {
      op,
      canApply: !blockers.length,
      blockers,
      writes: count,
      clipped,
      sharedCount: shared.length,
      shared: shared.slice(0, 16),
      targets: targets.map(({ name, cube: cube3, texture, size: size2, rotation: rotation2, offset, writes, bounds: bounds5 }) => ({ name, cube: cube3, texture: texture.uuid, size: size2, rotation: rotation2, offset, writes: writes.length, bounds: writes.length ? bounds5 : null }))
    };
    return { report, targets, textures: [...textures2.keys()] };
  }
  function registerPaintFace({ add: add4, change: change2, find: find2, info: info2 }) {
    add4("paint_face", help9, (args) => {
      const { report, targets, textures: textures2 } = plan6(args, find2);
      if (report.op === "plan") return info2(report);
      if (!report.canApply) throw Error(report.blockers.join("\uFF1B"));
      return change2({ textures: textures2, bitmap: true }, "Paint cube faces", () => {
        for (const { texture, writes } of targets) {
          if (!writes.length) continue;
          const ctx = texture.ctx;
          ctx.save();
          try {
            ctx.resetTransform();
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = "source-over";
            for (const { rect, color: color2 } of writes) {
              if (!color2 || color2.length === 9) ctx.clearRect(...rect);
              if (color2) {
                ctx.fillStyle = color2;
                ctx.fillRect(...rect);
              }
            }
          } finally {
            ctx.restore();
          }
        }
        for (const texture of textures2) texture.updateChangesAfterEdit();
        return info2(report);
      }, true);
    });
  }

  // desktop/uv.js
  var help10 = `\u65B9\u76D2 UV \u5BA1\u67E5\u4E0E\u56FE\u96C6\u91CD\u6392\u3002op:audit\uFF08\u9ED8\u8BA4\uFF09\u67E5\u5360\u7528\u3001\u900F\u660E\u3001\u8D8A\u754C\u3001\u96F6\u9762\u79EF\u3001\u91CD\u53E0\u3001\u62C9\u4F38\u548C\u6BCF16\u6A21\u578B\u5355\u4F4D\u7EB9\u7D20\u5BC6\u5EA6\uFF1Bplan \u53EA\u8BFB\u8BD5\u7B97\uFF1Bapply \u6216 pack \u6309\u76F8\u540C\u53C2\u6570\u91CD\u65B0\u89C4\u5212\u540E\u4E00\u6B21\u64A4\u9500\u63D0\u4EA4\u3002\u591A\u7EB9\u7406\u6307\u5B9A texture \u540D\u6216 UUID\u3002\u793A\u4F8B\uFF1A{"op":"plan","texture":"skin","ids":["arm"],"lock":["badge"],"padding":1,"rotate":true,"shared":"split"}\u3002
ids \u6307\u5B9A\u65B9\u76D2\u6216\u7EC4\uFF08\u9ED8\u8BA4\u5168\u90E8\uFF09\uFF0C\u5176\u4F59\u3001lock \u548C\u7F16\u8F91\u5668\u9501\u5B9A\u9879\u56FA\u5B9A\u3002padding \u662F\u5C9B\u95F4\u50CF\u7D20\uFF0Crotate \u53EF\u8F6C\u9010\u9762\u5C9B90\xB0\uFF0Cshared:keep\uFF08\u9ED8\u8BA4\uFF09\u4FDD\u7559\u5B8C\u5168\u91CD\u5408\u7684\u540C\u7C7B\u5C9B\uFF0Csplit \u62C6\u5F00\u3002migrate \u9ED8\u8BA4 true\uFF0C\u4ECE\u539F\u56FE\u5FEB\u7167\u642C\u79FB\u50CF\u7D20\uFF0C\u76EE\u6807\u533A\u57DF\u4F1A\u88AB\u8986\u76D6\uFF1Bfalse \u53EA\u6539 UV\u3002\u4EC5\u91CD\u6392\u73B0\u6709\u753B\u5E03\uFF1B\u76D2\u5F0F UV \u6574\u76D2\u5E73\u79FB\u3002density \u53EF\u6307\u5B9A\u671F\u671B\u5BC6\u5EA6\uFF0Ctolerance \u76F8\u5BF9\u5BB9\u5DEE\u9ED8\u8BA40.1\uFF0Coffset\u3001limit \u5206\u9875\u770B\u95EE\u9898\u6216\u89C4\u5212\u3002\u5148\u68C0\u67E5 canApply \u548C blockers\u3002`;
  var eps2 = 1e-6;
  var round7 = (n) => +n.toFixed(5);
  var closeInt = (n) => Math.abs(n - Math.round(n)) < eps2;
  var bounds4 = ([u, v, s, t]) => [Math.min(u, s), Math.min(v, t), Math.max(u, s), Math.max(v, t)];
  var overlaps = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  var contains2 = (a, b) => a[0] <= b[0] && a[1] <= b[1] && a[2] >= b[2] && a[3] >= b[3];
  var sides5 = { north: [0, 1], south: [0, 1], east: [2, 1], west: [2, 1], up: [0, 2], down: [0, 2] };
  function options4(input) {
    const args = { op: "audit", migrate: true, rotate: false, shared: "keep", padding: 0, tolerance: 0.1, offset: 0, limit: 8, ...input };
    for (const field2 of Object.keys(input)) if (!["op", "texture", "ids", "lock", "padding", "rotate", "migrate", "shared", "density", "tolerance", "offset", "limit"].includes(field2)) throw Error(`uv \u672A\u77E5\u53C2\u6570 ${field2}`);
    if (!["audit", "plan", "apply", "pack"].includes(args.op)) throw Error("op \u53EF\u9009 audit\u3001plan\u3001apply\u3001pack");
    for (const [key, min, max] of [["padding", 0, 64], ["limit", 1, 100], ["offset", 0, Number.MAX_SAFE_INTEGER]]) {
      if (!Number.isInteger(args[key]) || args[key] < min || args[key] > max) throw Error(`${key} \u9700\u4E3A ${min}\u2013${max} \u7684\u6574\u6570`);
    }
    for (const key of ["rotate", "migrate"]) if (typeof args[key] !== "boolean") throw Error(`${key} \u9700\u4E3A\u5E03\u5C14\u503C`);
    if (!["keep", "split"].includes(args.shared)) throw Error("shared \u9700\u4E3A keep \u6216 split");
    if (args.density !== void 0 && !(Number.isFinite(args.density) && args.density > 0)) throw Error("density \u9700\u4E3A\u6B63\u6570");
    if (!Number.isFinite(args.tolerance) || args.tolerance < 0) throw Error("tolerance \u9700\u4E3A\u975E\u8D1F\u6570");
    return args;
  }
  function collect(args, find2) {
    const textures2 = Texture.all;
    if (textures2.length > 1 && args.texture === void 0) throw Error("\u5B58\u5728\u591A\u5F20\u7EB9\u7406\uFF0C\u8BF7\u6307\u5B9A texture \u540D\u79F0\u6216 UUID");
    const t = args.texture === void 0 ? textures2[0] : find2(textures2, args.texture, "texture");
    const logical = Format.per_texture_uv_size && t ? [t.uv_width || t.width, t.uv_height || t.height] : [Project.texture_width, Project.texture_height];
    const size2 = t ? [t.width, t.display_height || t.height] : logical;
    if (![...logical, ...size2].every((n) => Number.isInteger(n) && n > 0 && n <= 4096)) throw Error("UV \u548C\u4F4D\u56FE\u5404\u8FB9\u9700\u4E3A 1\u20134096 \u7684\u6574\u6570");
    const scale2 = size2.map((n, i) => n / logical[i]);
    const elements = Project.elements ?? globalThis.Outliner?.elements ?? Cube.all;
    const cubes = elements.filter((c) => c.type === "cube");
    const targets = [...cubes, ...Project.groups ?? globalThis.Group?.all ?? []];
    const resolve6 = (key) => {
      const ids3 = args[key];
      if (ids3 === void 0) return /* @__PURE__ */ new Set();
      if (!Array.isArray(ids3) || key === "ids" && !ids3.length) throw Error(`${key} \u9700\u4E3A\u65B9\u76D2\u6216\u7EC4\u7684\u540D\u79F0/UUID \u6570\u7EC4\uFF0Cids \u4E0D\u80FD\u4E3A\u7A7A`);
      return new Set(ids3.map((id2, i) => {
        if (typeof id2 !== "string" || !id2.trim()) throw Error(`${key}[${i}] \u9700\u8981\u540D\u79F0\u6216 UUID`);
        return find2(targets, id2, `${key}[${i}]`);
      }));
    };
    const ids2 = resolve6("ids"), lock = resolve6("lock"), rows = [], mixed = /* @__PURE__ */ new Set();
    const matches = (face2) => {
      const key = face2.getTexture?.()?.uuid ?? face2.texture?.uuid ?? face2.texture;
      return key === t?.uuid || !key && (!t || Format.single_texture);
    };
    for (const cube3 of cubes) {
      let selected = !ids2.size, fixed = false;
      for (let p = cube3; p && p !== "root"; p = p.parent) {
        if (ids2.has(p)) selected = true;
        if (p.locked || lock.has(p)) fixed = true;
      }
      for (const [side, face2] of Object.entries(cube3.faces)) {
        if (face2.texture === null || !Object.hasOwn(sides5, side)) continue;
        if (!matches(face2)) {
          mixed.add(cube3);
          continue;
        }
        const row = { cube: cube3, side, face: face2, label: `${cube3.name}.${side}`, fixed: fixed || !selected };
        rows.push(row);
        if (!Array.isArray(face2.uv) || face2.uv.length !== 4 || !face2.uv.every(Number.isFinite)) continue;
        const px = face2.uv.map((v, i) => v * scale2[i % 2]);
        if (!px.every(Number.isFinite)) continue;
        row.rect = bounds4(px).map((v) => closeInt(v) ? Math.round(v) : v);
        const [x, y, r, b] = row.rect;
        const axes9 = [...sides5[side]];
        if (face2.rotation % 180) axes9.reverse();
        const lengths = axes9.map((i) => Math.abs(cube3.to[i] - cube3.from[i]));
        if (lengths.every((v) => v > 0)) row.density = [(r - x) * 16 / lengths[0], (b - y) * 16 / lengths[1]];
      }
    }
    return { t, logical, size: size2, scale: scale2, rows, mixed, mappedOther: elements.some((e) => e.type !== "cube" && Object.values(e.faces ?? {}).some((f) => f.texture !== null && matches(f))) };
  }
  function coverage(rects, [w, h], pixels) {
    const lines = Array.from({ length: h }, () => []);
    for (const [x, y, r, b] of rects) lines[Math.floor(y)].push([Math.floor(x), Math.ceil(r), Math.ceil(b)]);
    let active = [], used = 0, transparent = 0;
    for (let y = 0; y < h; y++) {
      active = active.filter((v) => v[2] > y);
      if (lines[y].length) active = active.concat(lines[y]).sort((a, b) => a[0] - b[0]);
      let end = 0;
      for (const [left, right] of active) {
        const start = Math.max(left, end);
        if (right <= start) continue;
        used += right - start;
        if (pixels) {
          for (let i = (w * y + start) * 4 + 3; i < (w * y + right) * 4; i += 4) if (!pixels[i]) transparent++;
        }
        end = right;
      }
    }
    return { usedPixels: used, usage: round7(used / (w * h)), transparentPixels: pixels ? transparent : null };
  }
  function analyze({ size: size2, t, rows, mappedOther }, args, bitmap) {
    const [w, h] = size2, unique = /* @__PURE__ */ new Map(), levels = /* @__PURE__ */ new Map(), items = [];
    const counts = { invalid: 0, zero: 0, outside: 0, fractional: 0, stretched: 0, offDensity: 0, sharedPairs: 0, partialPairs: 0 };
    let total = 0;
    const issue = (kind, row, other) => {
      if (total++ >= args.offset && items.length < args.limit) items.push({ kind, face: row.label, uuid: row.cube.uuid, other: other?.label, otherUUID: other?.cube.uuid, density: row.density?.map(round7) });
    };
    for (const row of rows) {
      const { rect, density: density2, face: face2 } = row;
      if (!rect || ![0, 90, 180, 270].includes(face2.rotation ?? 0)) {
        counts.invalid++;
        issue("invalid", row);
        continue;
      }
      const [x, y, r, b] = rect;
      if (x === r || y === b) {
        counts.zero++;
        issue("zero", row);
        continue;
      }
      if (x < 0 || y < 0 || r > w || b > h) {
        counts.outside++;
        issue("outside", row);
        continue;
      }
      if (args.op !== "audit") continue;
      if (!rect.every(Number.isInteger)) {
        counts.fractional++;
        issue("fractional", row);
      }
      if (density2) {
        const [u, v] = density2, key = density2.map(round7).join("\xD7");
        levels.set(key, (levels.get(key) ?? 0) + 1);
        if (Math.max(u, v) > Math.min(u, v) * (1 + args.tolerance) + eps2) {
          counts.stretched++;
          issue("stretched", row);
        }
        if (args.density && density2.some((n) => Math.abs(n - args.density) > args.tolerance * args.density + eps2)) {
          counts.offDensity++;
          issue("offDensity", row);
        }
      }
      const prev = unique.get(rect.join());
      if (prev) {
        counts.sharedPairs += prev.count;
        prev.count++;
        issue("shared", row, prev.row);
      } else unique.set(rect.join(), { rect, row, count: 1 });
    }
    if (args.op !== "audit") return counts;
    const sorted = [...unique.values()].sort((a, b) => a.rect[0] - b.rect[0]);
    for (let i = 0; i < sorted.length; i++) {
      const a = sorted[i];
      for (let j = i + 1; j < sorted.length && sorted[j].rect[0] < a.rect[2]; j++) {
        const b = sorted[j];
        if (overlaps(a.rect, b.rect)) {
          counts.partialPairs += a.count * b.count;
          issue("partial", a.row, b.row);
        }
      }
    }
    const values = [...levels].sort((a, b) => b[1] - a[1]);
    return {
      texture: t?.uuid ?? null,
      faces: rows.length,
      mappedOther,
      ...coverage(sorted.map((a) => a.rect), size2, bitmap?.data),
      ...counts,
      densityLevels: values.length,
      densityTop: Object.fromEntries(values.slice(0, 5)),
      total,
      items,
      next: args.offset + items.length < total ? args.offset + items.length : null
    };
  }
  function reserve(free, [x, y, r, b], padding) {
    x -= padding;
    y -= padding;
    r += padding;
    b += padding;
    const next = [], cuts = [];
    for (const a of free) {
      const [l, t, u, v] = a;
      if (!overlaps(a, [x, y, r, b])) {
        next.push(a);
        continue;
      }
      if (x > l) cuts.push([l, t, x, v]);
      if (y > t) cuts.push([l, t, u, y]);
      if (r < u) cuts.push([r, t, u, v]);
      if (b < v) cuts.push([l, b, u, v]);
    }
    for (const c of cuts) if (!next.some((a) => contains2(a, c))) {
      for (let i = next.length - 1; i >= 0; i--) if (contains2(c, next[i])) next.splice(i, 1);
      next.push(c);
    }
    return next;
  }
  function islands(ctx, args) {
    const parts = /* @__PURE__ */ new Map(), joined = /* @__PURE__ */ new Map();
    for (const row of ctx.rows) {
      const key = row.cube.box_uv ? row.cube : row;
      if (!parts.has(key)) parts.set(key, []);
      parts.get(key).push(row);
    }
    for (const rows of parts.values()) {
      const box2 = !!rows[0].cube.box_uv, fixed = rows[0].fixed;
      const rect = rows.map((row) => row.rect).reduce(([x, y, r, b], [u, v, s, t]) => [Math.min(x, u), Math.min(y, v), Math.max(r, s), Math.max(b, t)]);
      const key = args.shared === "split" ? rows : `${box2}:${rows.map((row) => row.rect.join()).sort().join(";")}`;
      if (!joined.has(key)) joined.set(key, { box: box2, rect, fixed, rows: [] });
      const part = joined.get(key);
      part.fixed ||= fixed;
      part.rows.push(...rows);
    }
    return [...joined.values()];
  }
  function layout2(ctx, args, parts) {
    const [w, h] = ctx.size;
    let free = [[0, 0, w, h]];
    const moves = [];
    const area2 = ({ rect: [x, y, r, b] }) => (r - x) * (b - y);
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const grid = ctx.size.map((n, i) => n / gcd(n, ctx.logical[i]));
    for (const part of parts) if (part.fixed) free = reserve(free, part.rect, args.padding);
    for (const part of parts.filter((p) => !p.fixed).sort((a, b) => area2(b) - area2(a))) {
      const [x, y, r, b] = part.rect;
      let best;
      for (const turn2 of args.rotate && !part.box ? [false, true] : [false]) {
        const width = turn2 ? b - y : r - x, height = turn2 ? r - x : b - y;
        for (const [u, v, s, t] of free) {
          const left = part.box ? x + Math.ceil((u - x) / grid[0]) * grid[0] : Math.ceil(u);
          const top = part.box ? y + Math.ceil((v - y) / grid[1]) * grid[1] : Math.ceil(v);
          const dst2 = [left, top, left + width, top + height];
          if (dst2[2] > s || dst2[3] > t) continue;
          const score = (top + height) * (w + 1) + left;
          if (!best || score < best.score) best = { dst: dst2, turn: turn2, score };
        }
      }
      if (!best) return { error: `${part.rows[0].label}\uFF08${r - x}\xD7${b - y}\uFF09\u672A\u627E\u5230\u7A7A\u4F4D\uFF0C\u5C1D\u8BD5\u51CF\u5C11 padding\u3001\u542F\u7528 rotate \u6216\u8C03\u6574\u9501\u5B9A\u8303\u56F4` };
      const { dst, turn } = best;
      free = reserve(free, dst, args.padding);
      const dx = dst[0] - x, dy = dst[1] - y;
      if (!turn && !dx && !dy) continue;
      for (const row of part.rows) {
        const to = turn ? dst : row.rect.map((n, i) => n + (i % 2 ? dy : dx));
        moves.push({ row, to, turn });
      }
    }
    return { moves };
  }
  function migrate(t, bitmap, moves) {
    const w = bitmap.width;
    const result = t.ctx.createImageData(w, bitmap.height);
    result.data.set(bitmap.data);
    const visited = /* @__PURE__ */ new Set();
    for (const { row, to, turn } of moves) {
      const key = to.join();
      if (visited.has(key)) continue;
      visited.add(key);
      const [x, y, r, b] = row.rect;
      for (let v = y; v < b; v++) {
        const i = (v * w + x) * 4;
        if (!turn) result.data.set(bitmap.data.subarray(i, i + 4 * (r - x)), ((to[1] + v - y) * w + to[0]) * 4);
        else for (let u = x; u < r; u++) {
          const a = (v * w + u) * 4, d = ((to[1] + u - x) * w + to[0] + b - 1 - v) * 4;
          for (let k = 0; k < 4; k++) result.data[d + k] = bitmap.data[a + k];
        }
      }
    }
    return result;
  }
  function remap({ row, to, turn }, scale2) {
    const { face: face2, rect } = row, uv = face2.uv;
    const delta = [(to[0] - rect[0]) / scale2[0], (to[1] - rect[1]) / scale2[1]];
    if (!turn) return { uv: uv.map((n, i) => n + delta[i % 2]), rotation: face2.rotation ?? 0, delta };
    const [x, y, r, b] = to, flipU = uv[3] < uv[1], flipV = uv[2] < uv[0];
    const mapped = [flipU ? r : x, flipV ? b : y, flipU ? x : r, flipV ? y : b];
    return { uv: mapped.map((n, i) => n / scale2[i % 2]), rotation: ((face2.rotation ?? 0) + 270) % 360 };
  }
  function registerUV({ add: add4, change: change2, find: find2, info: info2, fullPlan = false }) {
    add4("uv", help10, (input = {}) => {
      const args = options4(input), ctx = collect(args, find2);
      const { t, logical, size: size2, rows, mappedOther, mixed, scale: scale2 } = ctx;
      let bitmap;
      if (t && (args.op === "audit" || args.migrate)) {
        try {
          bitmap = t.ctx.getImageData(0, 0, ...size2);
        } catch {
        }
      }
      const audit3 = analyze(ctx, args, bitmap);
      const base = { op: args.op, size: size2, logical };
      if (args.op === "audit") return info2({ ...base, ...audit3 });
      const blockers = [];
      if (!rows.length) blockers.push("\u76EE\u6807\u56FE\u96C6\u6CA1\u6709\u53EF\u89C4\u5212\u7684\u65B9\u76D2\u9762");
      if (args.rotate && Format.uv_rotation === false) blockers.push("\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301 UV \u65CB\u8F6C\uFF0C\u8BF7\u5173\u95ED rotate");
      if (audit3.invalid || audit3.zero || audit3.outside) blockers.push("\u5B58\u5728\u65E0\u6548\u3001\u96F6\u9762\u79EF\u6216\u8D8A\u754C UV\uFF0C\u5148\u7528 audit \u5B9A\u4F4D\u5E76\u4FEE\u6B63");
      if (mappedOther) blockers.push("\u5176\u4ED6\u7C7B\u578B\u5143\u7D20\u4F7F\u7528\u6B64\u56FE\u96C6\uFF0C\u8BF7\u5148\u5206\u79BB\u7EB9\u7406");
      if (t?.locked) blockers.push("\u7EB9\u7406\u5DF2\u9501\u5B9A");
      if (args.migrate && t) {
        if (t.layers_enabled || !t.internal || t.frameCount > 1 || t.height !== size2[1]) blockers.push("\u50CF\u7D20\u8FC1\u79FB\u4EC5\u652F\u6301\u5185\u5D4C\u3001\u975E\u52A8\u753B\u3001\u672A\u542F\u7528\u56FE\u5C42\u7684\u7EB9\u7406");
        if (!bitmap || bitmap.width !== size2[0] || bitmap.height !== size2[1] || t.canvas?.width !== size2[0] || t.canvas?.height !== size2[1]) blockers.push("\u7EB9\u7406\u753B\u5E03\u4E0D\u53EF\u8BFB\u6216\u5C3A\u5BF8\u4E0D\u4E00\u81F4");
      }
      if (rows.some((r) => !r.fixed && r.cube.box_uv && (mixed.has(r.cube) || !Array.isArray(r.cube.uv_offset) || r.cube.uv_offset.length !== 2 || !r.cube.uv_offset.every(Number.isFinite)))) blockers.push("\u65E0\u6CD5\u5E73\u79FB\u591A\u7EB9\u7406\u6216\u65E0\u6709\u6548 uv_offset \u7684\u76D2\u5F0F UV");
      if (rows.some((r) => !r.fixed && r.rect && !r.rect.every(Number.isInteger))) blockers.push("\u5F85\u79FB\u52A8\u9762\u672A\u843D\u5728\u5B8C\u6574\u50CF\u7D20\u8FB9\u754C\uFF0C\u8BF7\u5148\u5BF9\u9F50\u6216\u9501\u5B9A");
      const parts = blockers.length ? [] : islands(ctx, args);
      const { error, moves = [] } = blockers.length ? {} : layout2(ctx, args, parts);
      if (error) blockers.push(error);
      const commit = args.op === "apply" || args.op === "pack";
      const destinations = new Map(moves.map((m) => [m.row, m.to]));
      const footprint = blockers.length ? null : rows.reduce(([w, h], row) => {
        const [, , r, b] = destinations.get(row) ?? row.rect;
        return [Math.max(w, Math.ceil(r)), Math.max(h, Math.ceil(b))];
      }, [0, 0]);
      const packed = {
        ...base,
        canApply: !blockers.length,
        blockers,
        applied: false,
        texture: t?.uuid ?? null,
        migrate: !!t && args.migrate,
        footprint,
        islands: parts.length,
        fixed: parts.filter((p) => p.fixed).length,
        rotated: moves.filter((m) => m.turn).length,
        moved: moves.length,
        items: (fullPlan ? moves : moves.slice(args.offset, args.offset + args.limit)).map(({ row, to, turn }) => ({ face: row.label, uuid: row.cube.uuid, from: row.rect, to, turn })),
        next: args.offset + args.limit < moves.length ? args.offset + args.limit : null
      };
      if (!commit) return info2(packed);
      if (blockers.length) throw Error(`UV \u91CD\u6392\u672A\u63D0\u4EA4\uFF1A${blockers.join("\uFF1B")}`);
      if (!moves.length) return info2(packed);
      const image = packed.migrate && migrate(t, bitmap, moves);
      const elements = [...new Set(moves.map((m) => m.row.cube))];
      return change2({ elements, ...image && { textures: [t], bitmap: true } }, "Pack UV", () => {
        const shifted = /* @__PURE__ */ new Set();
        for (const move of moves) {
          const { cube: cube3, face: face2 } = move.row;
          const { uv, rotation: rotation2, delta } = remap(move, scale2);
          if (cube3.box_uv && !shifted.has(cube3)) {
            cube3.uv_offset = cube3.uv_offset.map((n, i) => n + Math.round(delta[i]));
            shifted.add(cube3);
          }
          cube3.autouv = 0;
          face2.uv = uv;
          if (move.turn) face2.rotation = rotation2;
        }
        if (image) {
          t.ctx.putImageData(image, 0, 0);
          t.updateChangesAfterEdit();
        }
        for (const cube3 of elements) cube3.preview_controller?.updateUV?.(cube3);
        return info2({ ...packed, applied: true });
      }, true);
    });
  }

  // desktop/strand.js
  var strandHelp = `strand \u7EAF Cube \u67D4\u6027\u9020\u578B\uFF1A\u5C3E\u5DF4\u3001\u89E6\u624B\u3001\u98D8\u5E26\u3001\u679D\u6761\u3001\u5F2F\u89D2\u3002\u4E00\u6B21\u751F\u6210\u53D8\u622A\u9762\u66F2\u7EBF\u3001\u53EF\u9009 FK \u9AA8\u94FE\u4E0E\u8DDF\u968F\u5FAA\u73AF\u3001\u53EF\u9009\u72EC\u7ACB\u50CF\u7D20\u7EB9\u7406\u3002op:plan \u9ED8\u8BA4\u53EA\u8BFB\uFF1B\u539F\u53C2\u6570\u52A0 op:apply \u548C\u5916\u5C42 revision \u76F4\u63A5\u63D0\u4EA4\uFF0C\u4E00\u6B21\u64A4\u9500\u3002
\u4F8B {"op":"apply","name":"tail","points":[[0,8,0,3],[5,6,0,2.6],[10,7,0,1.8],[14,11,0,0.35]],"sway":22}
points \u4E3A 2\u201332 \u4E2A [x,y,z,\u5BBD,\u539A?]\uFF0C\u539A\u9ED8\u8BA4\u7B49\u4E8E\u5BBD\uFF0C\u672B\u70B9\u53EF\u6536\u81F3 0\u3002\u7ED1\u5B9A\u59FF\u6001\u5750\u6807\uFF0C\u53EF\u9009 parent \u540D\u6216 UUID\uFF1Bsegments \u4ECE\u70B9\u6570\u51CF\u4E00\u5230 64\uFF0C\u9ED8\u8BA4\u6309\u5F27\u957F\u548C\u5BBD\u539A\u53D8\u5316\u5206\u6BB5\uFF1Btwist \u4E3A\u5168\u957F\u7D2F\u8BA1\u626D\u89D2\uFF08\u5EA6\uFF09\u3002\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F\uFF0C\u975E\u95ED\u73AF\u3002\u9996\u6BB5\u5BBD\u6CBF XY \u5185\u5782\u76F4\u5207\u7EBF\u65B9\u5411\uFF0C\u8FD1 Z \u6539\u7528 XZ\u3002\u9759\u6001\u7701\u7565 sway\u3002
sway \u4E3A\u672B\u6BB5\u76F8\u5BF9\u6574\u6761\u94FE\u57FA\u5EA7\u7684\u6700\u5927\u6446\u89D2 0\u201360\xB0\uFF1B\u53EF\u9009 axis:x/y/z\uFF08\u9ED8\u8BA4\u6309\u8D70\u5411\u9009\u6A2A\u5411\u8F74\uFF09\u3001period:1.6 \u79D2\u3001lag:0.32 \u5468\u671F\u3001phase:0 \u5EA6\u3001clip:\u65B0\u52A8\u753B\u540D\uFF08\u9ED8\u8BA4 name_sway\uFF09\u3002\u4E0D\u8986\u76D6\u5DF2\u6709\u52A8\u753B\uFF0C\u4E0D\u9002\u7528\u4E8E\u56FA\u5B9A\u843D\u70B9\u3002\u6839\u90E8\u951A\u5B9A\uFF0C\u6CBF\u7A0B\u5EF6\u8FDF\uFF0C\u672B\u7AEF\u653E\u5927\u3002\u9AA8\u540D name_01 \u8D77\u3002
texture \u5F15\u7528\u5DF2\u6709\u8D34\u56FE\uFF1B\u6216\u5728\u65E0\u7EB9\u7406\u7684\u9010\u9762 UV \u5DE5\u7A0B\u4F20 colors:["#184569","#44C7AB","#FFF2AE"]\uFF082\u20138 \u8272\uFF09\uFF0C\u6309\u5B9E\u9645\u5C55\u5F00\u4ECE\u6839\u5230\u5C16\u7ED8\u5236\u3002\u7A7A\u5DE5\u7A0B\u9ED8\u8BA4\u5206\u914D 64\xD764\u3002\u9884\u6F14\u548C\u63D0\u4EA4\u5747\u8FD4\u56DE\u63A5\u7F1D\u3001\u7A7A\u95F4\u4E0D\u8DB3\u7B49\u63D0\u793A\u3002`;
  var check8 = (ok, msg) => {
    if (!ok) throw Error(`strand: ${msg}`);
  };
  var distance2 = (a, b) => Math.hypot(...a.map((x, k) => x - b[k]));
  var lerp2 = (a, b, t) => a + (b - a) * t;
  var unit4 = (a, b) => a.map((v, k) => (b[k] - v) / distance2(a, b));
  var label4 = (name, i) => `${name}_${String(i + 1).padStart(2, "0")}`;
  function segment(points2, budget) {
    const centers = points2.map((p) => p.slice(0, 3));
    const normals = centers.map((p, i) => {
      const prev = centers[i - 1], next = centers[i + 1];
      if (!prev) return unit4(p, next);
      if (!next) return unit4(prev, p);
      const incoming = unit4(prev, p), outgoing = unit4(p, next);
      const bisector = incoming.map((v, k) => v + outgoing[k]);
      const n = Math.hypot(...bisector);
      check8(n >= 1, `points[${i}] \u8F6C\u89D2\u8D85\u8FC7 120\xB0\uFF0C\u907F\u514D\u6298\u8FD4`);
      return bisector.map((v) => v / n);
    });
    let total = 0;
    const spans = centers.slice(1).map((b, i) => {
      const a = centers[i], d = distance2(a, b) / 3;
      const c = a.map((v, k) => v + normals[i][k] * d), e = b.map((v, k) => v - normals[i + 1][k] * d);
      const samples = samplePath({ mode: "path", points: [a, c, e, b], interpolation: "bezier" });
      const arc = [0];
      for (let j = 1; j < samples.length; j++) arc.push(arc[j - 1] + distance2(samples[j], samples[j - 1]));
      const length3 = arc.at(-1), start = total;
      total += length3;
      const size2 = (idx) => [points2[idx][3], points2[idx][4] ?? points2[idx][3]];
      const from = size2(i), to = size2(i + 1);
      const weight = length3 + distance2(from, to) + d * distance2(normals[i], normals[i + 1]);
      return { from, to, samples, arc, length: length3, start, weight, count: 1 };
    });
    const count = budget ?? Math.min(64, Math.max(spans.length, Math.ceil(spans.reduce((sum, s) => sum + s.weight, 0) / 2.4)));
    for (let i = spans.length; i < count; i++) {
      const best = spans.reduce((a, b) => a.weight / (a.count + 0.5) >= b.weight / (b.count + 0.5) ? a : b);
      best.count++;
    }
    const parts = [];
    for (const { samples, arc, start, length: length3, count: count2, from, to } of spans) {
      let a = samples[0], k = 1;
      for (let i = 1; i <= count2; i++) {
        const s = length3 * i / count2;
        while (k < arc.length - 1 && arc[k] < s) k++;
        const b = i === count2 ? samples.at(-1) : samples[k].map((v, j) => lerp2(samples[k - 1][j], v, (s - arc[k - 1]) / (arc[k] - arc[k - 1])));
        const [w, h] = from.map((v, j) => lerp2(v, to[j], (i - 0.5) / count2));
        check8(Math.min(distance2(a, b), w, h) > 1e-4, "\u6BB5\u957F\u6216\u622A\u9762\u8FC7\u5C0F\uFF0C\u653E\u5927\u5C3A\u5BF8\u6216\u51CF\u5C11 segments");
        parts.push({ a, b, w, h, mid: (start + (i - 0.5) * length3 / count2) / total });
        a = b;
      }
    }
    return parts;
  }
  function follow3(parts, { name, sway, axis: axis2, period = 1.6, phase = 0, lag = 0.32, clip = `${name}_sway` }) {
    const choices = [2, 1, 0];
    const travel = (k) => parts.reduce((sum, p) => sum + Math.abs(p.a[k] - p.b[k]), 0);
    const index2 = axis2 === void 0 ? choices.sort((a, b) => travel(a) - travel(b))[0] : "xyz".indexOf(axis2);
    check8(travel(index2) < parts.reduce((sum, p) => sum + distance2(p.a, p.b), 0) - 1e-7, "\u6446\u52A8\u8F74\u4E0E\u6574\u6761\u8DEF\u5F84\u5E73\u884C\uFF0C\u8BF7\u6362 axis");
    const steps = 32;
    const headings = parts.map((p) => {
      const u = parts.length === 1 ? 1 : (p.mid - parts[0].mid) / (parts.at(-1).mid - parts[0].mid);
      return Array.from({ length: steps }, (_, j) => sway * (0.18 + 0.82 * u) * Math.sin(2 * Math.PI * (j / steps - lag * u + phase / 360)));
    });
    const swings = [];
    const tracks = headings.map((angles3, i) => {
      const relative = angles3.map((v, j) => +(v - (headings[i - 1]?.[j] ?? 0)).toFixed(5));
      const peak = Math.max(...relative.map(Math.abs));
      check8(i === 0 || peak < 90, "\u76F8\u90BB\u5173\u8282\u6446\u89D2\u8FC7\u5927\uFF0C\u589E\u52A0 segments \u6216\u51CF\u5C0F lag/sway");
      swings.push(peak);
      const keyframes = [...relative, relative[0]].map((v, j) => {
        const value = [0, 0, 0];
        value[index2] = v;
        return { time: period * j / steps, value };
      });
      return { bone: label4(name, i), channel: "rotation", keyframes };
    });
    return { motion: { name: clip, length: period, loop: "loop", tracks }, swings, axis: "xyz"[index2] };
  }
  function strandSpec(args, format) {
    const { name, points: points2, segments, parent, texture, colors, sway = 0, twist = 0 } = args;
    const allowed2 = ["name", "points", "segments", "parent", "texture", "colors", "sway", "twist", "phase", "lag", "period", "clip", "axis"];
    for (const key of Object.keys(args)) check8(allowed2.includes(key), `\u672A\u77E5\u53C2\u6570 ${key}`);
    check8(format.rotate_cubes !== false && !format.rotation_limit && !format.integer_size && !["java_block", "java_item"].includes(format.id), "\u9700\u8981\u5141\u8BB8\u81EA\u7531\u65CB\u8F6C\u548C\u5C0F\u6570\u5C3A\u5BF8\u7684\u683C\u5F0F");
    check8(typeof name === "string" && /^[a-zA-Z_][a-zA-Z_0-9]{0,55}$/.test(name), "name \u7528\u82F1\u6587\u3001\u6570\u5B57\u548C\u4E0B\u5212\u7EBF\uFF0C\u975E\u6570\u5B57\u5F00\u5934\uFF0C\u6700\u591A 56 \u5B57\u7B26");
    for (const k of ["parent", "texture", "clip"]) if (args[k] !== void 0) check8(typeof args[k] === "string" && args[k].trim(), `${k} \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32`);
    check8(Array.isArray(points2) && points2.length >= 2 && points2.length <= 32, "points \u9700 2\u201332 \u4E2A\u622A\u9762");
    points2.forEach((p, i) => {
      check8(Array.isArray(p) && [4, 5].includes(p.length) && p.every((v) => Number.isFinite(v) && Math.abs(v) <= 65536), `points[${i}] \u586B [x,y,z,\u5BBD,\u539A?]\uFF0C\u6570\u503C\u7EDD\u5BF9\u503C\u226465536`);
      check8(p.slice(3).every((v) => i === points2.length - 1 ? v >= 0 : v > 0), "\u4EC5\u672B\u622A\u9762\u5141\u8BB8\u5BBD\u539A\u6536\u81F3\u96F6");
      if (i) check8(distance2(p.slice(0, 3), points2[i - 1]) > 1e-3, "\u76F8\u90BB\u622A\u9762\u4E2D\u5FC3\u4E0D\u80FD\u91CD\u5408");
    });
    check8(distance2(points2[0].slice(0, 3), points2.at(-1)) > 1e-3, "\u4E0D\u652F\u6301\u95ED\u5408\u8DEF\u5F84");
    check8(segments === void 0 || Number.isInteger(segments) && segments >= points2.length - 1 && segments <= 64, `segments \u9700 ${points2.length - 1}\u201364 \u7684\u6574\u6570`);
    check8(Number.isFinite(twist) && Math.abs(twist) <= 720, "twist \u6700\u5927 \xB1720\xB0");
    check8(Number.isFinite(sway) && sway >= 0 && sway <= 60, "sway \u9700 0\u201360\xB0");
    for (const k of ["period", "lag", "phase", "clip", "axis"]) if (args[k] !== void 0) check8(sway, `${k} \u9700\u8981\u6B63\u7684 sway`);
    for (const [k, min, max] of [["period", 0.1, 120], ["lag", 0, 1], ["phase", -360, 360]]) if (args[k] !== void 0) check8(Number.isFinite(args[k]) && args[k] >= min && args[k] <= max, `${k} \u9700 ${min}\u2013${max}`);
    check8(args.axis === void 0 || ["x", "y", "z"].includes(args.axis), "axis \u53EF\u9009 x/y/z");
    if (colors !== void 0) {
      check8(!texture && Array.isArray(colors) && colors.length >= 2 && colors.length <= 8 && colors.every((s) => typeof s === "string" && /^#[\da-f]{6}$/i.test(s)), "colors \u9700 2\u20138 \u4E2A #RRGGBB\uFF0C\u4E0E texture \u4E92\u65A5");
      check8(!format.box_uv || format.optional_box_uv, "\u81EA\u52A8\u7ED8\u8272\u9700\u8981\u9010\u9762 UV");
    }
    const parts = segment(points2, segments), warnings = /* @__PURE__ */ new Set();
    const { motion: motion2, swings = [], axis: axis2 } = sway ? follow3(parts, args) : {};
    const groups = parts.map(({ a }, i) => ({ name: label4(name, i), origin: a, parent: i ? label4(name, i - 1) : parent }));
    const cubes = strandBoxes(parts, twist, swings, warnings).map((box2, i) => ({ ...box2, name: `${name}_part_${i + 1}`, group: sway ? groups[i].name : parent, texture }));
    const edit2 = { cubes, ...sway && { groups } };
    return { edit: edit2, motion: motion2, axis: axis2, parts, warnings: [...warnings] };
  }
  function paintStrand(geometry, parts, colors) {
    const palette = colors.map((s) => s.slice(1).match(/../g).map((v) => parseInt(v, 16)));
    const rectangles = [];
    for (const [i, { spec }] of geometry.plans.entries()) {
      check8(spec.faces, "\u81EA\u52A8\u7ED8\u8272\u9700\u8981\u9010\u9762 UV");
      const t = parts[i].mid * (palette.length - 1), k = Math.floor(t);
      const base = palette[k].map((c, j) => lerp2(c, palette[k + 1][j], t - k));
      for (const [face2, { uv }] of Object.entries(spec.faces)) {
        const [u, v, r, b] = uv, x = Math.min(u, r), y = Math.min(v, b), w = Math.abs(r - u), h = Math.abs(b - v);
        const tint = { up: 1.12, down: 0.77, north: 1, south: 1, east: 1.05, west: 0.89 }[face2];
        for (let row = 0; row < h; row++) {
          const side = face2 === "north" || face2 === "south";
          const shade = tint * (side && h >= 3 ? row === 0 ? 1.08 : row === h - 1 ? 0.88 : 1 : 1);
          const color2 = "#" + base.map((c) => Math.min(255, Math.round(c * shade)).toString(16).padStart(2, "0")).join("");
          rectangles.push({ uv: [x, y + row, x + w, y + row + 1], color: color2 });
        }
      }
    }
    geometry.texture.rectangles = rectangles;
  }

  // desktop/workflow.js
  var help11 = `\u539F\u5B50\u4E8B\u52A1 transaction\uFF0C\u72EC\u7ACB\u8C03\u7528\u3002op:plan\uFF08\u9ED8\u8BA4\uFF0C\u53EA\u8BFB\uFF09+ steps:[{name,args}]\uFF0C\u6309\u5F53\u524D\u7ED1\u5B9A\u59FF\u6001\u9884\u8BA1\u7B97\u3001\u5217\u53D8\u66F4\u548C\u63A5\u89E6\uFF0C\u786E\u8BA4 canApply \u540E\u4F20\u6700\u65B0 revision \u4E0E {op:"apply",planId} \u4E00\u6B21\u63D0\u4EA4\u3001\u4E00\u6B21\u64A4\u9500\u3002{op:"show",planId,offset:0,limit:10} \u7FFB\u9875\u3002\u8BA1\u5212\u6309\u5DE5\u7A0B\u3001\u6240\u6709\u8005\u3001\u7248\u672C\u9694\u79BB\uFF0C\u63D2\u4EF6\u91CD\u8F7D\u6216\u7248\u672C\u53D8\u5316\u540E\u91CD\u505A plan\u3002
\u4F8B {"steps":[{"name":"edit","args":{"groups":[{"name":"pivot"}],"cubes":[{"name":"bar","group":"pivot","from":[0,0,0],"to":[4,1,1]}]}},{"name":"motion","args":{"name":"open","tracks":[{"bone":"pivot","channel":"rotation","keyframes":[{"time":0,"value":0},{"time":1,"value":[0,0,60]}]}]}}]}
\u652F\u6301 edit\u3001curve\uFF08\u7701\u7565 op\uFF09\u3001spatial\uFF08\u4EC5\u4EA7\u751F\u65B9\u76D2\u8865\u4E01\uFF09\u3001pattern\uFF08\u4E00\u6B21\u6027\u65E0\u5173\u8054\u9635\u5217\uFF09\uFF0C\u5408\u5E76\u4E3A\u4E00\u4E2A\u7F16\u8F91\u8BA1\u5212\uFF1B\u4E5F\u53EF\u6539\u4E3A\u4E00\u4E2A csg\u3001uv \u91CD\u6392\u6216 paint_face\u3002\u53EF\u53E0\u52A0 motion\u3001generate\u3001gait\u3001contact\u3001compose\uFF0C\u6BCF\u4E2A\u7247\u6BB5\u9650\u4E00\u6B65\u3002\u8F93\u5165\u5747\u6309\u63D0\u4EA4\u524D\u5FEB\u7167\u89E3\u7B97\uFF0C\u540E\u4E00\u6B65\u4E0D\u4F1A\u770B\u5230\u524D\u4E00\u6B65\u7684\u6548\u679C\uFF1B\u666E\u901A motion \u53EF\u5F15\u7528\u540C\u6279\u65B0\u9AA8\u7EC4\u3002\u4E0D\u540C\u6B65\u4FEE\u6539\u540C\u4E00\u5BF9\u8C61\u3002\u9700\u6301\u4E45\u9635\u5217\u7528 pattern.create\u3002\u5176\u4ED6\u64CD\u4F5C\u4ECD\u7528 batch\u3002`;
  var nativeStages = { uv: registerUV, csg: registerCsg, paint_face: registerPaintFace };
  var check9 = (v, message) => {
    if (!v) throw Error(message);
  };
  function fields9(obj, allowed2, label5) {
    check9(obj && typeof obj === "object" && !Array.isArray(obj), `${label5} \u9700\u4E3A\u5BF9\u8C61`);
    for (const k of Object.keys(obj)) check9(allowed2.includes(k), `${label5} \u4E0D\u652F\u6301 ${k}`);
  }
  function mergeEdit(edit2, args) {
    fields9(args, Object.keys(editSchema.properties), "edit");
    for (const [key, value] of Object.entries(args)) {
      if (["texture", "uvSize"].includes(key)) {
        check9(!Object.hasOwn(edit2, key), `\u4E8B\u52A1\u4EC5\u63A5\u53D7\u4E00\u7EC4 ${key}`);
        edit2[key] = value;
      } else {
        check9(Array.isArray(value) && value.length <= 2048, `${key} \u9700\u4E3A\u4E0D\u8D85\u8FC7 2048 \u9879\u7684\u6570\u7EC4`);
        const list4 = edit2[key] ??= [];
        check9(list4.length + value.length <= 2048, `${key} \u5355\u6B21\u4E8B\u52A1\u8D85\u8FC7 2048 \u9879`);
        list4.push(...value);
      }
    }
  }
  function expand(steps) {
    check9(Array.isArray(steps) && steps.length >= 1 && steps.length <= 32, "steps \u9700\u8981 1\u201332 \u9879");
    const edit2 = {}, motions = [], warnings = [];
    let keys = 0;
    let single;
    for (const [i, step] of steps.entries()) {
      try {
        fields9(step, ["name", "args"], "step");
        const { name, args } = step;
        check9(typeof name === "string" && name, "name \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32");
        const before = motions.length;
        check9(args && typeof args === "object" && !Array.isArray(args), "args \u9700\u4E3A\u5BF9\u8C61");
        check9(args.apply === void 0 && !["create", "apply", "pack", "bake"].includes(args.op), "\u4E8B\u52A1\u6B65\u9AA4\u4F7F\u7528\u9884\u6F14\u53C2\u6570\uFF0C\u7701\u7565\u63D0\u4EA4\u6807\u8BB0");
        if (name === "edit") {
          for (const key of ["groups", "cubes", "modify"]) if (Array.isArray(args[key])) {
            const allowed2 = Object.keys(editSchema.properties[key].items.properties);
            for (const item of args[key]) fields9(item, allowed2, key);
          }
          if (args.texture) fields9(args.texture, Object.keys(editSchema.properties.texture.properties), "texture");
          mergeEdit(edit2, args);
        } else if (name === "curve") mergeEdit(edit2, { curves: [args] });
        else if (name === "spatial") mergeEdit(edit2, spatialEdit(args));
        else if (name === "pattern") mergeEdit(edit2, patternEdit(args));
        else if (name === "motion") {
          fields9(args, Object.keys(motionSchema.properties), "motion");
          check9(args.replace === void 0 || typeof args.replace === "boolean", "replace \u9700\u4E3A\u5E03\u5C14\u503C");
          motions.push(args);
        } else if (name === "generate" || name === "gait") motions.push(generateMotion(name, args));
        else if (name === "compose") motions.push(composeMotion(args));
        else if (name === "contact") {
          const { params, report } = contactPlan(args);
          motions.push(params);
          warnings.push(...report.warnings);
        } else if (Object.hasOwn(nativeStages, name)) {
          check9(!single, "csg\u3001uv\u3001paint_face \u5728\u540C\u4E00\u4E8B\u52A1\u4E2D\u9650\u9009\u4E00\u6B65");
          check9(name === "csg" || args.op === void 0 || args.op === "plan", "uv\u3001paint_face \u4EC5\u63A5\u53D7 plan");
          single = step;
        } else throw Error(`\u6682\u4E0D\u652F\u6301 ${name}\uFF0C\u53EF\u5355\u72EC\u8C03\u7528\u6216\u4F7F\u7528 batch`);
        if (motions.length > before) {
          const tracks = motions.at(-1).tracks;
          check9(Array.isArray(tracks), "tracks \u9700\u4E3A\u6570\u7EC4");
          for (const track of tracks) keys += track?.keyframes?.length ?? 0;
          check9(keys <= 32768, "\u4E8B\u52A1\u8D85\u8FC7 32768 \u4E2A\u5173\u952E\u5E27\uFF0C\u8BF7\u5206\u6BB5");
        }
      } catch (error) {
        throw Error(`steps[${i}] ${error.message}`);
      }
    }
    check9(!single || !Object.keys(edit2).length, "\u51E0\u4F55\u7F16\u8F91\u4E0E csg\u3001uv\u3001paint_face \u5FC5\u987B\u5206\u5F00\u9884\u6F14\uFF0C\u907F\u514D\u4F7F\u7528\u5931\u6548\u7684\u9762\u6216\u50CF\u7D20\u5F15\u7528");
    return { edit: edit2, motions, single, keys, warnings };
  }
  function stageSingle({ name, args }, find2, commit) {
    let run;
    nativeStages[name]({
      add: (key, help14, fn) => {
        if (key === name) run = fn;
      },
      find: find2,
      info: (data) => data,
      fullPlan: true,
      change: (aspects, label5, write) => ({ aspects, write })
    });
    const preview = run(name === "csg" ? args : { ...args, op: "plan" });
    const { items, parts, targets, next, ...summary2 } = preview;
    const blockers = [...preview.blockers];
    if (preview.unchanged || preview.moved === 0 && !blockers.length) blockers.push(`${name} \u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u4FEE\u6539`);
    const stage = commit && !blockers.length ? run(name === "csg" ? { ...args, apply: true } : { ...args, op: "apply" }) : {};
    if (commit && !blockers.length) check9(stage.write, `${name} \u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u4FEE\u6539`);
    return { ...stage, summary: summary2, items: items ?? parts ?? targets, blockers };
  }
  function prepare3(spec, find2, commit, fitted = false) {
    const { edit: edit2, motions, single, keys: keyCount, warnings } = spec;
    const geometry = Object.keys(edit2).length ? planEdit(edit2, true, fitted) : null;
    const stage = single ? stageSingle(single, find2, commit) : null;
    const aspects = geometry?.aspects ?? stage?.aspects ?? {};
    const placeholders = (geometry?.groups ?? []).map(({ name }, i) => ({ name, uuid: `pending:${i}` }));
    const groups = motions.length ? [...Group.all, ...placeholders] : [];
    const seen = /* @__PURE__ */ new Set(), clips = [], items = stage?.items ?? [];
    for (const request of motions) {
      const clip = planMotion(request, groups);
      const id2 = clip.target?.uuid ?? clip.name;
      check9(!seen.has(id2), "\u540C\u4E00\u52A8\u753B\u9650\u4E00\u6B65\uFF0C\u5408\u5E76\u8F68\u9053\u540E\u91CD\u8BD5");
      seen.add(id2);
      for (const { group, channel, keys } of clip.tracks) {
        check9(!group.locked, `\u9AA8\u9ABC ${group.name} \u5DF2\u9501\u5B9A`);
        items.push({ clip: clip.target?.name ?? clip.name, bone: group.name, channel, keys: keys.length, replace: keys.filter((k) => k.existing).length, range: [keys[0].time, keys.at(-1).time] });
      }
      clips.push(clip);
    }
    if (clips.length) aspects.animations = clips.map((c) => c.target).filter(Boolean);
    if (geometry) {
      for (const group of geometry.groups) items.push({ addGroup: group.name, parent: group.parent ?? "root" });
      for (const { spec: spec2, data, target, materials } of geometry.plans) {
        const changes = target ? Object.keys(data).filter((k) => JSON.stringify(data[k]) !== JSON.stringify(target[k])).map((field2) => [field2, target[field2], data[field2]]) : void 0;
        if (target) for (const [side, face2] of Object.entries(target.faces)) {
          for (const field2 of ["uv", "rotation", "texture"]) {
            const next = field2 === "texture" ? materials[side]?.uuid ?? materials[side]?.name : spec2.faces?.[side]?.[field2];
            if (next !== void 0 && JSON.stringify(face2[field2]) !== JSON.stringify(next)) changes.push([`${side}.${field2}`, face2[field2], next]);
          }
        }
        items.push({ cube: spec2.name ?? target.name, uuid: target?.uuid, action: target ? "modify" : "add", from: data.from, to: data.to, changes, faces: spec2.faces && Object.keys(spec2.faces), texture: spec2.texture });
      }
    }
    const summary2 = {
      groups: placeholders.length,
      added: (geometry?.plans.length ?? 0) - (geometry?.targets.size ?? 0),
      modified: geometry?.targets.size ?? 0,
      texture: geometry?.texture?.name,
      uvSize: geometry?.uvSize,
      unwrapped: geometry?.plans.filter((p) => p.spec.blockout).length,
      clips: clips.length,
      keys: keyCount,
      contacts: geometry?.reviewContacts,
      operation: stage?.summary,
      blockers: geometry?.fit?.blockers ?? stage?.blockers ?? [],
      warnings
    };
    if (stage) {
      delete summary2.added;
      delete summary2.modified;
      if (single.name === "csg" && !stage.blockers.length) {
        summary2.modified = single.args.ids.length - stage.summary.removed.length;
        summary2.added = stage.summary.count - summary2.modified;
      }
    }
    return { geometry, stage, aspects, placeholders, clips, summary: summary2, items };
  }
  function apply({ geometry, stage, aspects, placeholders, clips, summary: summary2 }) {
    check9(!Undo.current_save, "\u7F16\u8F91\u5668\u6709\u672A\u5B8C\u6210\u7684\u4FEE\u6539");
    const created = [], warnings = summary2.warnings;
    const rollbackAnimations = animationRollback(aspects.animations ?? []);
    Undo.initEdit(aspects);
    try {
      if (geometry) writeEdit(geometry);
      if (stage) {
        const { items, parts, targets, next, ...result } = stage.write();
        summary2.operation = { ...result, applied: true };
      }
      for (const clip of clips) {
        for (const track of clip.tracks) {
          const index2 = placeholders.indexOf(track.group);
          if (index2 >= 0) {
            track.group = aspects.groups[index2];
            check9(track.group?.name === placeholders[index2].name, `\u683C\u5F0F\u4FEE\u6539\u4E86\u65B0\u9AA8\u7EC4\u540D ${placeholders[index2].name}`);
          }
        }
        const result = writeMotion(clip, aspects.animations);
        created.push({ clip: result.target.name, uuid: result.target.uuid });
        warnings.push(...result.warnings);
      }
      if (stage) Canvas.updateAll();
      Undo.finishEdit("Blockbench-new: \u63D0\u4EA4\u4E8B\u52A1", aspects);
    } catch (error) {
      try {
        Undo.cancelEdit(true);
        rollbackAnimations();
      } catch (rollback) {
        throw Error(`${error.message}\uFF0C\u64A4\u9500\u5931\u8D25\uFF1A${rollback.message}`);
      }
      throw error;
    }
    return { applied: true, ...summary2, animations: created, warnings };
  }
  function registerTransaction({ add: add4, find: find2, info: info2 }) {
    add4("strand", strandHelp, ({ op = "plan", ...args }) => {
      check9(op === "plan" || op === "apply", "strand \u4EC5\u652F\u6301 plan \u6216 apply");
      const { edit: edit2, motion: motion2, parts, axis: axis2, warnings } = strandSpec(args, Format);
      const empty = !Outliner.elements.length && !Texture.all.length;
      if (empty) edit2.uvSize = [Math.max(64, Project.texture_width || 0), Math.max(64, Project.texture_height || 0)];
      if (args.colors) {
        check9(!Texture.all.length, "\u5DF2\u6709\u7EB9\u7406\uFF0C\u8BF7\u7528 texture \u6307\u5B9A\u5DF2\u6709\u8D34\u56FE\u6216\u7701\u7565 colors");
        const [width, height] = edit2.uvSize ?? [Project.texture_width, Project.texture_height];
        edit2.texture = { name: `${args.name}.png`, width, height };
      }
      const steps = [{ name: "edit", args: edit2 }];
      if (motion2) steps.push({ name: "motion", args: motion2 });
      const prepared = prepare3(expand(steps), find2, op === "apply", true);
      const { summary: summary2, geometry } = prepared;
      summary2.warnings.push(...warnings);
      if (summary2.unwrapped) summary2.blockers.push(`\u672A\u5C55\u5F00 ${summary2.unwrapped} \u4E2A\u76D2\uFF0C\u8BF7\u589E\u52A0 UV \u7A7A\u95F4\u6216\u51CF\u5C11 segments`);
      if (summary2.contacts?.coplanar) summary2.blockers.push("\u5B58\u5728\u540C\u5411\u91CD\u9762\uFF0C\u8BF7\u8C03\u6574\u622A\u9762\u3001\u4F4D\u7F6E\u6216\u5206\u6BB5");
      if (args.colors) paintStrand(geometry, parts, args.colors);
      const canApply = !summary2.blockers.length;
      const chain = { axis: axis2, root: edit2.groups?.[0].name, tip: edit2.groups?.at(-1).name };
      if (op === "plan") return info2({ canApply, ...summary2, ...chain });
      check9(canApply, summary2.blockers.join("\uFF1B"));
      return info2({ ...apply(prepared), ...chain });
    });
    const plans2 = /* @__PURE__ */ new Map();
    add4("transaction", help11, (args, owner, shared, raw, meta) => {
      check9(meta?.revision, "transaction \u9700\u5355\u72EC\u8C03\u7528\uFF0C\u4E0D\u80FD\u5D4C\u5165 batch");
      const { op = "plan", offset = 0, limit = 10 } = args;
      check9(["plan", "show", "apply"].includes(op), "op \u9700\u4E3A plan\u3001show \u6216 apply");
      fields9(args, op === "apply" ? ["op", "planId"] : ["op", op === "plan" ? "steps" : "planId", "offset", "limit"], "transaction");
      check9(Number.isInteger(offset) && offset >= 0 && Number.isInteger(limit) && limit > 0 && limit <= 100, "offset \u4ECE 0 \u5F00\u59CB\uFF0Climit \u4E3A 1\u2013100");
      let id2 = args.planId, entry;
      if (op === "plan") {
        const json = JSON.stringify(expand(args.steps));
        check9(json.length <= 4 * 1024 * 1024, "\u8BA1\u5212\u8D85\u8FC7 4M \u5B57\u7B26\uFF0C\u8BF7\u62C6\u5206");
        id2 = crypto.randomUUID();
        entry = { owner, project: new WeakRef(Project), revision: meta.revision, json };
      } else {
        entry = plans2.get(id2);
        check9(entry && entry.owner === owner && entry.project.deref() === Project, "\u8BA1\u5212\u4E0D\u5B58\u5728\u3001\u5DF2\u63D0\u4EA4\u3001\u5DF2\u8FC7\u671F\u6216\u4E0D\u5C5E\u4E8E\u672C\u5DE5\u7A0B\u4E0E\u667A\u80FD\u4F53");
        check9(entry.revision === meta.revision, "\u5DE5\u7A0B\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u91CD\u65B0 plan");
      }
      const prepared = prepare3(JSON.parse(entry.json), find2, op === "apply");
      const { items, summary: summary2 } = prepared, canApply = !summary2.blockers.length;
      if (op === "apply") {
        check9(canApply, `\u4E8B\u52A1\u672A\u63D0\u4EA4\uFF1A${summary2.blockers.join("\uFF1B")}`);
        const result = apply(prepared);
        plans2.delete(id2);
        return info2(result);
      }
      if (op === "plan" && canApply) {
        plans2.set(id2, entry);
        while (plans2.size > 16 || [...plans2.values()].reduce((n, p) => n + p.json.length, 0) > 8 * 1024 * 1024) plans2.delete(plans2.keys().next().value);
      }
      return info2({ planId: canApply ? id2 : void 0, canApply, revision: meta.revision, ...summary2, total: items.length, offset, next: offset + limit < items.length ? offset + limit : null, items: items.slice(offset, offset + limit) });
    });
  }

  // desktop/pendulum.js
  var help12 = `pendulum \u5E73\u9762\u5B9A\u957F\u94FE\u81EA\u7531\u7529\u52A8\u3001\u91CD\u9524\u548C\u540A\u5760\u3002op:plan \u9ED8\u8BA4\u53EA\u8BFB\uFF0Capply \u65B0\u5EFA\u4E00\u6B21\u6027\u52A8\u753B\u3002\u793A\u4F8B {"name":"cast","anchor":"root","tip":"weight","drive":[[0,0,30],[0.4,6,33],[1,2,28]],"angle":-35,"speed":-130,"gravity":160,"floor":5}\u3002\u7528 animation_id \u66FF\u4EE3 name \u53EF\u91CD\u7B97\u540C\u7F51\u683C\u7684\u5DF2\u6709\u524D\u6BB5\uFF0C\u4FDD\u7559\u540E\u6BB5\u548C\u5FAA\u73AF\u8BBE\u7F6E\u3002
anchor \u4E3A\u6839\u7EC4\uFF0C\u4E0E\u7B2C\u4E00\u8282\u540C\u8F74\uFF1B\u6CBF tip \u5411\u4E0A\u81EA\u52A8\u8BFB\u76F4\u94FE\uFF0C\u6BCF\u8282\u9759\u6B62\u5411 -Y\uFF0Ctip \u4E3A\u91CD\u7269\u8D28\u5FC3\uFF0C\u4EC5\u4F5C\u672B\u7AEF\u6D4B\u70B9\u3002\u7ED1\u5B9A\u65E0\u65CB\u8F6C\u3001\u65E0\u5176\u4ED6\u9A71\u52A8\uFF0C\u6309 XY \u5E73\u9762\u6C42\u89E3\u3002drive \u586B 2\u201348 \u4E2A [\u79D2,\u8F74\u5FC3X,\u8F74\u5FC3Y]\uFF08\u7EDD\u5BF9\u4F4D\u7F6E\uFF0C\u4ECE 0 \u8D77\uFF09\uFF1B\u53EF\u4F20 handle \u6307\u5B9A anchor \u4E0B\u72EC\u7ACB\u540C\u8F74\u624B\u67C4\u9AA8\uFF0C\u5E76\u5728\u6BCF\u884C\u8FFD\u52A0\u624B\u67C4 Z \u89D2\u5EA6\u3002angle \u521D\u59CB\u504F\u79BB\u5782\u7EBF\u89D2\u5EA6\uFF0Cspeed \u521D\u59CB\u89D2\u901F\u5EA6\xB0/s\uFF0Cmass \u672B\u7AEF\u76F8\u5BF9\u8D28\u91CF\u9ED8\u8BA4 12\uFF0Cgravity \u9ED8\u8BA4 160 \u5355\u4F4D/s\xB2\uFF0Cfloor \u53EF\u9009\u8D28\u5FC3\u6700\u4F4E Y\uFF0Cbounce \u9ED8\u8BA4 0.22\u3002\u4EC5\u91CD\u7269\u4E0E\u6C34\u5E73\u9762\u78B0\u649E\uFF0C\u4E0D\u89E3\u81EA\u78B0\u649E\u6216\u6307\u5B9A\u76EE\u6807\u3002\u8FD4\u56DE\u9996\u649E\u3001\u94FE\u6761\u6700\u5927\u7F29\u8DDD\u53CA\u91C7\u6837\u8F68\u8FF9\u3002\u7528 bb_render \u590D\u6838\u5B9E\u9645\u51C0\u7A7A\u3002`;
  var rad6 = Math.PI / 180;
  var check10 = (ok, msg) => {
    if (!ok) throw Error(`pendulum: ${msg}`);
  };
  var dist2 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  var round8 = (n) => +n.toFixed(5);
  var wrap = (a) => a - 360 * Math.round(a / 360);
  function driver(rows, time) {
    const i = rows.findIndex((r, k) => k > 0 && r[0] >= time) - 1;
    if (i < 0) return rows.at(-1).slice(1);
    const a = rows[i], b = rows[i + 1], dt = b[0] - a[0], u = (time - a[0]) / dt;
    return a.slice(1).map((v, k) => {
      const slope = (j) => (rows[j + 1][k + 1] - rows[j][k + 1]) / (rows[j + 1][0] - rows[j][0]);
      function tangent(j) {
        if (!j || j === rows.length - 1) return 0;
        const l = slope(j - 1), r = slope(j);
        return l * r <= 0 ? 0 : 2 * l * r / (l + r);
      }
      return v + (b[k + 1] - v) * u * u * (3 - 2 * u) + dt * u * (1 - u) * ((1 - u) * tangent(i) - u * tangent(i + 1));
    });
  }
  function simulate(lengths, { drive, gravity = 160, mass = 12, angle = 0, speed = 0, bounce = 0.22, floor = -Infinity, handle }) {
    check10(Array.isArray(drive) && drive.length >= 2 && drive.length <= 48, "drive \u9700 2\u201348 \u4E2A\u70B9");
    drive.forEach((row, i) => check10(Array.isArray(row) && row.length === (handle ? 4 : 3) && row.every((x) => Number.isFinite(x) && Math.abs(x) <= 1e4) && (i ? row[0] - drive[i - 1][0] >= 0.015 : row[0] === 0), "drive \u4ECE 0 \u8D77\uFF0C\u6309\u65F6\u95F4\u9012\u589E\uFF0C\u624B\u67C4\u5B58\u5728\u65F6\u586B\u7B2C 4 \u9879\u89D2\u5EA6"));
    for (const [v, key, min, max] of [[mass, "mass", 1, 50], [gravity, "gravity", 0, 4096], [angle, "angle", -360, 360], [speed, "speed", -1440, 1440], [bounce, "bounce", 0, 1]])
      check10(Number.isFinite(v) && v >= min && v <= max, `${key} \u9700\u5728 ${min}\u2013${max}`);
    check10(floor === -Infinity || Number.isFinite(floor), "floor \u5FC5\u987B\u4E3A\u6570\u503C");
    const fps = 60, substeps = 4, duration = drive.at(-1)[0], ticks = Math.round(duration * fps) * substeps;
    check10(ticks <= 2400 && Math.abs(duration * fps - Math.round(duration * fps)) < 1e-6, "\u65F6\u957F\u9700\u4E0D\u8D85\u8FC7 10 \u79D2\u5E76\u5BF9\u9F50 60 fps");
    const dt = 1 / (fps * substeps), n = lengths.length, total = lengths.reduce((a, b) => a + b, 0);
    const weights = [0, ...lengths.map((_, i) => i === n - 1 ? 1 / mass : 1)];
    function init(deg) {
      const points2 = [drive[0].slice(1, 3)];
      for (const l of lengths) {
        const [x, y] = points2.at(-1);
        points2.push([x + l * Math.sin(deg * rad6), y - l * Math.cos(deg * rad6)]);
      }
      return points2;
    }
    let p = init(angle), prev = init(angle - speed * dt), impact, maxSlack = 0, peak = 0;
    check10(p[n][1] >= floor - 1e-6, "\u521D\u59CB\u91CD\u7269\u4F4E\u4E8E floor");
    const frames2 = [];
    for (let tick = 0; tick <= ticks; tick++) {
      const time = tick / (fps * substeps), [x, y, grip] = driver(drive, time);
      if (tick) {
        const old = p;
        p = old.map(([a, b], j) => [a + (a - prev[j][0]) * 0.9994, b + (b - prev[j][1]) * 0.9994 - gravity * dt * dt]);
        prev = old;
        p[0] = [x, y];
        const incoming = (p[n][1] - prev[n][1]) / dt;
        const hit = p[n][1] < floor && incoming < 0;
        for (let iteration = 0; iteration < 48; iteration++) {
          for (let j = 0; j < n; j++) {
            const i = iteration % 2 ? n - 1 - j : j, a = p[i], b = p[i + 1], len = dist2(a, b);
            check10(len > 1e-9, "\u94FE\u8282\u6298\u53E0\uFF0C\u8BF7\u653E\u6162\u9A71\u52A8\u6216\u589E\u52A0\u94FE\u957F");
            const fraction = (len - lengths[i]) / len / (weights[i] + weights[i + 1]);
            for (let k = 0; k < 2; k++) {
              const correction2 = (b[k] - a[k]) * fraction;
              a[k] += weights[i] * correction2;
              b[k] -= weights[i + 1] * correction2;
            }
          }
          p[n][1] = Math.max(floor, p[n][1]);
        }
        if (hit && p[n][1] === floor) {
          if (!impact && incoming < -1) impact = { time: round8(time), vy: round8(incoming) };
          prev[n][1] = floor + Math.min(0, incoming + 1) * bounce * dt;
          prev[n][0] = p[n][0] + (prev[n][0] - p[n][0]) * 0.9;
        }
      }
      if (tick % substeps && impact?.time !== round8(time)) continue;
      let heading = 0, tx = x, ty = y;
      const angles3 = lengths.map((l, i) => {
        const a = p[i], b = p[i + 1], theta = Math.atan2(b[0] - a[0], a[1] - b[1]) / rad6;
        const previous = frames2.at(-1)?.angles[i] ?? (i ? 0 : angle);
        const delta = previous + wrap(theta - heading - previous);
        if (i) peak = Math.max(peak, Math.abs(wrap(delta)));
        heading = theta;
        tx += l * Math.sin(theta * rad6);
        ty -= l * Math.cos(theta * rad6);
        return round8(delta);
      });
      check10(ty >= floor - 0.03, "\u5F53\u524D\u9A71\u52A8\u65E0\u6CD5\u4FDD\u6301\u672B\u7AEF\u6700\u4F4E\u9AD8\u5EA6\uFF0C\u8BF7\u8C03\u9AD8\u8F74\u5FC3\u6216\u964D\u4F4E floor");
      const reach = dist2([tx, ty], [x, y]);
      maxSlack = Math.max(maxSlack, total - reach);
      frames2.push({ time, x, y, grip, angles: angles3, tip: [tx, ty], reach });
    }
    return { frames: frames2, impact, maxSlack: round8(maxSlack), peak: round8(peak), total };
  }
  function registerPendulum({ add: add4, info: info2 }) {
    add4("pendulum", help12, ({ op = "plan", name, animation_id, anchor, tip, ...options5 }) => {
      check10(["plan", "apply"].includes(op), "\u4EC5\u652F\u6301 plan \u548C apply");
      for (const k of Object.keys(options5)) check10(["drive", "angle", "speed", "mass", "gravity", "handle", "bounce", "floor"].includes(k), `\u672A\u77E5\u53C2\u6570 ${k}`);
      function bone(id2) {
        const matches = Group.all.filter((g) => g.name === id2 || g.uuid === id2);
        check10(typeof id2 === "string" && id2 && matches.length === 1, `\u627E\u4E0D\u5230\u552F\u4E00\u9AA8\u7EC4 ${id2}`);
        return matches[0];
      }
      const base = bone(anchor), end = bone(tip), handle = options5.handle === void 0 ? null : bone(options5.handle);
      check10(!base.parent || base.parent === "root", "anchor \u5FC5\u987B\u4F4D\u4E8E\u6839\u7EA7");
      const chain = [];
      for (let g = end; g !== base; g = g.parent) {
        check10(g && g !== "root" && chain.length < 18, "tip \u9700\u4F4D\u4E8E anchor \u4E0B\u65B9\uFF0C\u6700\u591A 17 \u8282");
        chain.unshift(g);
      }
      const same = (a, b) => a.origin.every((v, i) => v === b.origin[i]);
      check10(chain.length >= 2 && same(base, chain[0]), "\u9996\u8282\u4E0E anchor \u5E94\u540C\u8F74\uFF0Ctip \u4E3A\u672B\u8282\u70B9");
      if (handle) check10(handle.parent === base && !chain.includes(handle) && same(base, handle), "\u624B\u67C4\u987B\u4E3A\u72EC\u7ACB\u540C\u8F74\u5B50\u7EC4");
      const rig = [base, ...chain, ...handle ? [handle] : []];
      for (const g of rig) check10(!g.locked && !g.rotation.some(Boolean), "\u8BF7\u4F7F\u7528\u65E0\u9759\u6001\u65CB\u8F6C\u4E14\u672A\u9501\u5B9A\u7684\u9AA8\u7EC4");
      check10(!listConstraints().some((c) => rig.some((g) => c.bone === g.uuid)), "\u94FE\u6761\u5DF2\u53D7\u5176\u4ED6\u7EA6\u675F\u63A7\u5236");
      const lengths = chain.slice(1).map((g, i) => {
        const [x, y, z] = chain[i].origin, [u, v, w] = g.origin;
        check10(x === u && z === w && y - v >= 0.1, "\u6BCF\u8282\u987B\u6CBF -Y \u81F3\u5C11 0.1 \u5355\u4F4D");
        return y - v;
      });
      const { frames: frames2, impact, maxSlack, peak, total } = simulate(lengths, options5);
      const track = (g, channel, value) => ({ bone: g.uuid, channel, keyframes: frames2.map((f) => ({ time: f.time, value: value(f).map(round8) })) });
      const tracks = [
        track(base, "position", (f) => [f.x - base.origin[0], f.y - base.origin[1], 0]),
        ...lengths.map((_, i) => track(chain[i], "rotation", (f) => [0, 0, f.angles[i]]))
      ];
      if (handle) tracks.push(track(handle, "rotation", (f) => [0, 0, f.grip]));
      const spec = animation_id ? { name, animation_id, tracks, replace: true } : { name, tracks, loop: "hold" };
      const plan7 = planMotion(spec);
      if (animation_id) for (const { keys, group, channel } of plan7.tracks) {
        const existing = plan7.target.animators[group.uuid]?.[channel] ?? [];
        check10(keys.every((k) => k.existing) && existing.filter((k) => k.time <= frames2.at(-1).time + 1e-6).length === keys.length, "\u5DF2\u6709\u952E\u4E0D\u5339\u914D\uFF0C\u8BF7\u7528 name \u65B0\u5EFA");
        check10(!keys.some((k) => k.existing.interpolation !== "linear" || k.existing.easing && k.existing.easing !== "linear"), "\u91CD\u7B97\u4EC5\u652F\u6301\u672A\u52A0\u7F13\u52A8\u7684\u7EBF\u6027\u952E");
      }
      const sample2 = frames2.filter((f, i) => i % 12 === 0 || i === frames2.length - 1 || round8(f.time) === impact?.time).map((f) => [f.time, ...f.tip, f.reach].map((a) => +a.toFixed(2)));
      const stats = { length: plan7.length, total, impact, maxSlack, peak, sample_t_x_y_reach: sample2 };
      if (op === "plan") return info2(stats);
      const result = motion(spec);
      return info2({ ...result.data, ...stats });
    });
  }

  // desktop/surface.js
  var help13 = `surface \u7070\u6A21\u9010\u9762\u5C55\u5F00\u5E76\u6309\u6750\u8D28\u7ED8\u5236\u72EC\u7ACB\u50CF\u7D20\u5C9B\u3002\u4EC5\u7528\u4E8E\u6CA1\u6709\u8D34\u56FE\u7684\u9010\u9762 UV \u65B9\u76D2\u5DE5\u7A0B\uFF0C\u91CD\u6392\u6240\u6709\u65B9\u76D2\uFF0Cop:plan \u9ED8\u8BA4\u9884\u6F14\uFF1B\u786E\u8BA4\u540E op:apply \u4E00\u6B21\u64A4\u9500\u3002\u4F8B {"name":"brass.png","density":16,"base":["metal","#526677"],"items":[{"ids":["hilt"],"style":["wrap","#993B24"]}]}\u3002ids \u7528\u65B9\u76D2\u6216\u9AA8\u7EC4\u540D/UUID\uFF08\u542B\u5B50\u6811\uFF09\uFF0C\u540E\u9879\u8986\u76D6\u524D\u9879\u3002style:[\u6750\u8D28,#RRGGBB]\uFF0C\u6750\u8D28 metal \u91D1\u5C5E\u3001wrap \u659C\u7F20\u5E26\u3001gem \u5B9D\u77F3\u3001matte \u54D1\u5149\u3002density \u6BCF16\u5355\u4F4D\u7EB9\u7D20 16/32/64\uFF0C\u9ED8\u8BA416\u3002\u6309\u5DE5\u7A0B UV \u7A7A\u95F4\u5E03\u5C40\u3002`;
  var check11 = (v, msg) => {
    if (!v) throw Error(`surface: ${msg}`);
  };
  function style(s) {
    check11(Array.isArray(s) && s.length === 2 && ["metal", "wrap", "gem", "matte"].includes(s[0]) && typeof s[1] === "string" && /^#[a-f\d]{6}$/i.test(s[1]), "style \u9700 [metal/wrap/gem/matte,#RRGGBB]");
    return [s[0], s[1].slice(1).match(/../g).map((c) => parseInt(c, 16))];
  }
  function paint(rectangles, faces2, [kind, rgb]) {
    for (const [side, { uv: [a, b, c, d] }] of Object.entries(faces2)) {
      const u = Math.min(a, c), v = Math.min(b, d), w = Math.abs(c - a), h = Math.abs(d - b);
      const shade = { up: 1.15, down: 0.72, west: 0.93, east: 0.88 }[side] ?? 1;
      for (let y = 0; y < h; y++) {
        let last;
        for (let x = 0; x < w; x++) {
          const edge = Math.min(x, y, w - 1 - x, h - 1 - y);
          const lit = x === 0 || y === 0, mid = (x + y) / Math.max(1, w + h - 2);
          let tint = 1, light = 0;
          if (kind === "metal") {
            if (edge === 0 && Math.max(w, h) > 2) {
              tint = lit ? 1.12 : 0.62;
              if (lit && mid < 0.42) light = 0.23;
            } else if (mid < 0.41) tint = 1.16;
            else if (mid < 0.57) tint = 0.86;
            if (w === 1 || h === 1) {
              tint = mid < 0.14 ? 1.45 : mid > 0.78 ? 0.66 : 1;
              light = mid < 0.14 ? 0.2 : 0;
            }
          } else if (kind === "wrap") {
            tint = [0.45, 1.23, 1, 0.84][(y + Math.floor(x / 2)) % 4] * (x === w - 1 ? 0.74 : 1);
          } else if (kind === "gem") {
            tint = edge === 0 ? 0.68 : 1.08;
            light = x === 1 && y === 1 ? 0.85 : mid < 0.5 ? 0.3 : 0.06;
          }
          const color2 = "#" + rgb.map((ch) => Math.min(255, Math.round(ch * shade * tint * (1 - light) + 255 * light)).toString(16).padStart(2, "0")).join("");
          if (last?.color === color2) last.uv[2]++;
          else {
            check11(rectangles.length < 65536, "\u7EB9\u7406\u8FC7\u5927\uFF0C\u8BF7\u964D\u4F4E density");
            last = { uv: [u + x, v + y, u + x + 1, v + y + 1], color: color2 };
            rectangles.push(last);
          }
        }
      }
    }
  }
  function registerSurface({ add: add4, info: info2 }) {
    add4("surface", help13, (options5) => {
      const { op = "plan", name, density: density2 = 16, base, items = [] } = options5;
      check11(Object.keys(options5).every((k) => ["op", "name", "density", "base", "items"].includes(k)) && ["plan", "apply"].includes(op), "\u68C0\u67E5\u53C2\u6570\u53CA op");
      check11(!Texture.all.length && Cube.all.length > 0 && Cube.all.every((c) => !c.box_uv && Object.values(c.faces).every((f) => f.texture === false && !f.rotation)), "\u4EC5\u5904\u7406\u672A\u8D34\u56FE\u3001\u65E0 UV \u65CB\u8F6C\u7684\u9010\u9762\u65B9\u76D2");
      check11([16, 32, 64].includes(density2) && Array.isArray(items), "density \u9009 16/32/64\uFF0Citems \u9700\u6570\u7EC4");
      const styles = new Map(Cube.all.map((c) => [c, style(base)]));
      for (const item of items) {
        check11(item && Array.isArray(item.ids) && item.ids.length && Object.keys(item).every((k) => ["ids", "style"].includes(k)), "\u6BCF\u9879\u9700 ids \u4E0E style");
        const palette = style(item.style);
        for (const id2 of item.ids) {
          const found = [...Group.all, ...Cube.all].filter((g) => g.uuid === id2 || g.name === id2);
          check11(typeof id2 === "string" && found.length === 1, `\u627E\u4E0D\u5230\u552F\u4E00\u5BF9\u8C61 ${id2}`);
          let count = 0;
          for (const c of Cube.all) for (let g = c; g && g !== "root"; g = g.parent) {
            if (g === found[0]) {
              styles.set(c, palette);
              count++;
              break;
            }
          }
          check11(count, `${id2} \u5185\u65E0\u65B9\u76D2`);
        }
      }
      const width = Project.texture_width, height = Project.texture_height;
      const dims = (c) => c.to.map((v2, k) => Math.max(1, Math.round((v2 - c.from[k]) * density2 / 16)));
      const layout3 = Cube.all.map((c) => ({ c, size: dims(c) })).sort((a, b) => b.size[1] + b.size[2] - a.size[1] - a.size[2]);
      const modify = [], rectangles = [];
      let u = 0, v = 0, row = 0;
      for (const { c, size: size2 } of layout3) {
        const [x, y, z] = size2, w = (x + z) * 2, h = y + z;
        if (u + w > width) {
          u = 0;
          v += row;
          row = 0;
        }
        check11(w <= width && v + h <= height, "\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u964D\u4F4E density \u6216\u589E\u52A0\u5DE5\u7A0B UV \u5C3A\u5BF8");
        const faces2 = unwrap([u, v], size2);
        modify.push({ uuid: c.uuid, texture: name, faces: faces2 });
        row = Math.max(row, h);
        u += w;
      }
      const args = { modify, texture: { name, width, height, rectangles } };
      const plan7 = planEdit(args);
      for (const { spec, target } of plan7.plans) paint(rectangles, spec.faces, styles.get(target));
      const summary2 = { name, width, height, density: density2, cubes: modify.length, usedRows: v + row, strokes: rectangles.length };
      if (op === "apply") edit(args);
      return info2({ ...summary2, applied: op === "apply" });
    });
  }

  // desktop/intent.js
  var routes = [
    ["motion_audit", /滑步|滑移|穿模|穿透|断链|超距|跳帧|接缝|循环检查|foot slid|penetration|loop seam/, "\u67E5\u6ED1\u79FB\u3001\u7A7F\u900F\u548C\u5FAA\u73AF\uFF1B\u6309 reviewTimes \u56DE\u770B"],
    ["constraint", /反向传动|齿轮联动|同步旋转|限位|行程限制|传动比|永久跟随|gear ratio|joint limit/, "\u6301\u7EED\u590D\u5236\u6216\u9650\u4F4D\uFF0C\u53EA\u7ED9\u9A71\u52A8\u8F74\u6253\u952E"],
    ["rig", /抓握|握住|踩地|锁脚|落点|命中目标|逆运动学|\bik\b|foot lock|grasp/, "\u6307\u5B9A\u672B\u7AEF\u843D\u70B9\u5148\u5EFA\u6216\u590D\u7528 IK"],
    ["contact", /抓握|握住|踩地|锁脚|命中目标|接触段|跟随目标|挂点跟随|foot lock|grasp|moving target/, "\u5DF2\u6709 IK \u4E0E\u7247\u6BB5\uFF0C\u6307\u5B9A\u65F6\u6BB5\u8DDF\u968F\u76EE\u6807"],
    ["gait", /步态|走路|行走|多足|迈步|跑步|四足|\b(?:walk|walking|gait|quadruped)\b/, "\u6309\u817F\u76F8\u4F4D\u751F\u6210\u6B65\u6001\uFF0C\u5148\u6838\u5BF9\u811A\u90E8 IK"],
    ["library", /姿势库|动作库|复用动作|动作复用|重定向|跨工程复用|retarget|pose library/, "\u63D0\u53D6\u3001\u590D\u7528\u6216\u91CD\u5B9A\u5411\u59FF\u52BF\u548C\u7247\u6BB5"],
    ["compose", /混合动作|动作混合|叠加|分层动画|变速|时间重映射|blend clips|retim(?:e|ing)/, "\u5DF2\u6709\u7247\u6BB5\u5206\u5C42\u3001\u6DF7\u5408\u3001\u53D8\u901F"],
    ["pendulum", /流星锤|钟摆|吊坠|链锤|重力链|(?:锁链|链条|重锤|定长链|吊灯|铁链|重物).{0,12}(?:重力|甩|摆|回拉|反弹|拉扯)|(?:甩动|摆动|重力).{0,10}(?:锁链|链条|重物|铁链)|\b(?:flail|pendulum|swinging chain)\b/, "\u81EA\u7531\u91CD\u529B\u6446\u52A8\uFF1A\u9759\u59FF\u5782\u76F4\u5B9A\u957F\u94FE\u3001XY \u5E73\u9762\uFF0C\u4E0D\u9501\u76EE\u6807"],
    ["generate", /(?:已有|既有|现有|原有|现成).{0,8}(?:骨链|尾巴|触手|飘带|骨骼)|波动|波浪摆动|摆尾|拖尾|惯性|回弹|后坐力|阻尼|震动|匀速旋转|沿路径运动|recoil|inertia|spring motion|tail wag|existing (?:chain|tail)/, "\u73B0\u6709\u9AA8\u9ABC\u505A\u5468\u671F\u3001\u5F39\u7C27\u3001\u62D6\u5C3E\u6216\u8DEF\u5F84\u8FD0\u52A8"],
    ["strand", /尾巴|触手|飘带|兽角|弯角|枝条|变截面|渐细骨链|\b(?:tail|ribbon|tentacles?|horns?)\b/, "\u65B0\u5EFA\u53D8\u622A\u9762\u65B9\u76D2\uFF1B\u53EF\u9644\u5E26\u9AA8\u94FE\u3001\u6446\u52A8\u548C\u914D\u8272"],
    ["reference", /参考图|对图|描轮廓|轮廓偏差|reference image|trace silhouette/, "\u7528 PNG \u6821\u51C6\u6BD4\u4F8B\u3001\u63D0\u8F6E\u5ED3\u6216\u6BD4\u504F\u5DEE"],
    ["feature", /局部重建|重建阵列|修改阵列|改阵列|调整阵列|rebuild pattern/, "\u4FEE\u6539\u5DF2\u8BB0\u5F55\u7684\u53C2\u6570\u5316\u9635\u5217"],
    ["pattern", /阵列|等距|成排|批量复制|环形分布|左右对称|镜像复制|沿.{0,8}(?:排|分布|复制)|排一圈|radial array|mirror cop/, "\u4ECE\u539F\u4EF6\u955C\u50CF\u3001\u6CBF\u7EBF\u6216\u73AF\u5F62\u590D\u5236"],
    ["spatial", /测距|吸附|对齐|换父|坐标转换|世界坐标|装配|reparent|snap to/, "\u6D4B\u91CF\u3001\u5438\u9644\u3001\u5750\u6807\u6362\u7B97\u6216\u4FDD\u59FF\u6362\u7236"],
    ["csg", /挖槽|打孔|开孔|镂空|空心壳|切槽|倒角|布尔|boolean|cutout|drill hole/, "\u65B9\u76D2\u5E03\u5C14\u5207\u524A\u3001\u8584\u58F3\u6216\u9636\u68AF\u5012\u89D2"],
    ["uv", /图集|纹素密度|像素迁移|重排.{0,5}uv|uv.{0,8}(?:重叠|展开|排版|密度)|atlas|texel density/, "\u68C0\u67E5\u56FE\u96C6\uFF0C\u6309\u9700\u91CD\u6392\u5E76\u8FC1\u79FB\u50CF\u7D20"],
    ["paint_face", /局部上色|补色|逐面|画花纹|按面|只画|已有贴图|涂装细节|face paint/, "\u6309\u9762\u5C40\u90E8\u5750\u6807\u7ED8\u5236\uFF0C\u4FDD\u7559\u5176\u4ED6\u533A\u57DF"],
    ["surface", /灰模.{0,8}(?:上色|材质|贴图)|金属质感|整模上色|未贴图|untextured|shade graybox/, "\u4EC5\u672A\u8D34\u56FE\u7684\u9010\u9762\u7070\u6A21\uFF0C\u91CD\u6392 UV \u518D\u4E0A\u8272"],
    ["first_person", /第一人称|准星遮挡|first.person/, "\u6620\u5C04\u81C2\u3001\u6301\u63E1\u4E0E\u51C6\u661F\u6821\u51C6"],
    ["third_person", /第三人称|玩家层|肩轴|third.person/, "\u73A9\u5BB6\u5C42\u3001\u80A9\u8F74\u4E0E\u6839\u8F68\u9A71\u52A8"],
    ["context", /增量|局部查询|子树|改了什么|subtree|changed since/, "\u6309\u5B50\u6811\u6216\u7248\u672C\u589E\u91CF\u67E5\u8BE2"],
    ["transaction", /原子提交|一起撤销|整批撤销|一起提交|全部回滚|atomic commit/, "\u652F\u6301\u7684\u6B65\u9AA4\u5148\u9884\u6F14\uFF0C\u6309 planId \u539F\u5B50\u63D0\u4EA4"]
  ];
  function taskHints(query) {
    const hints = routes.filter(([, pattern]) => pattern.test(query)).map(([name, , hint]) => ({ name, hint }));
    if (hints[0]?.name === "rig" && hints[1]?.name === "contact" && /(?:已有|现有|已绑|已建)\s*ik\b|existing ik/.test(query)) {
      return [hints[1], hints[0], ...hints.slice(2)];
    }
    return hints;
  }

  // desktop/native.js
  function find(list4, id2, field2 = "\u76EE\u6807") {
    const matches = list4.filter((o) => o.uuid === id2 || o.name === id2);
    if (!matches.length) throw Error(`${field2}=${id2} \u672A\u5339\u914D\u5230\u5BF9\u8C61\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216 UUID`);
    if (matches.length > 1) throw Error(`${field2}=${id2} \u5339\u914D\u591A\u4E2A\u5BF9\u8C61\uFF0C\u8BF7\u6539\u7528 UUID`);
    return matches[0];
  }
  function change(aspects, label5, fn, revert) {
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit(aspects);
    try {
      const value = fn();
      Undo.finishEdit(label5);
      Canvas.updateAll();
      return value;
    } catch (e) {
      if (Undo.current_save) Undo.cancelEdit(revert);
      throw e;
    }
  }
  var ops = {};
  function add3(name, help14, run, shared = false) {
    ops[name] = { help: help14, run, shared };
  }
  var api = { add: add3, change, find, info, ops };
  for (const register of [
    registerExtensions,
    registerGeometry,
    registerSpatial,
    registerPattern,
    registerCsg,
    registerReference,
    registerGenerate,
    registerContact,
    registerCompose,
    registerLibrary,
    registerMotionAudit,
    registerPaintFace,
    registerUV,
    registerContext,
    registerTransaction,
    registerPendulum,
    registerSurface
  ]) register(api);
  add3("edit", editHelp, edit);
  add3("curve", curveHelp, curve);
  add3("motion", motionHelp, motion);
  add3("constraint", constraintHelp, changeConstraints);
  for (const [name, help14] of Object.entries(mappingHelp)) add3(name, help14, ({ op, ...input }, owner, shared, raw) => {
    if (op === "show") return info(mappingInfo(resolveMapping(), name === "third_person", input));
    if (op === "code") return { text: mappingCode(resolveMapping(), input), code: true };
    if (op === "preview") {
      const third = name === "third_person";
      const { adjust, matrices, ...options5 } = input;
      for (const key of Object.keys(options5)) if (![third ? "firstPerson" : "thirdPerson", "hand", "mainArm", "animation_id", "times", "views", "width", "height", "columns", "background", "rig"].includes(key)) throw Error(`\u8BD5\u6446\u672A\u77E5\u5B57\u6BB5 ${key}\uFF0C\u6821\u51C6\u53C2\u6570\u653E\u5165 adjust`);
      if (matrices !== void 0 && typeof matrices !== "boolean") throw Error("matrices \u9700\u4E3A\u5E03\u5C14\u503C");
      if (matrices && !third) throw Error("\u8981\u6838\u5BF9\u73A9\u5BB6\u5C42\u77E9\u9635\uFF0C\u8BF7\u7528 third_person \u7684 preview");
      if (matrices && options5.times?.length > 3) throw Error("\u77E9\u9635\u5BF9\u7167\u6BCF\u6B21\u6700\u591A 3 \u4E2A\u65F6\u95F4\u70B9");
      return render({ ...options5, [third ? "thirdPerson" : "firstPerson"]: true, [third ? "thirdAdjust" : "firstAdjust"]: adjust, matrices, compact: !raw });
    }
    return changeMapping(op, input, name === "third_person", raw);
  });
  add3("render", renderHelp, render);
  add3("audit", auditHelp, audit);
  add3("close_draft", "\u5173\u95ED\u81EA\u5DF1\u521B\u5EFA\u4E14\u72EC\u5360\u7684\u8349\u7A3F\uFF0C\u4E22\u5F03\u672A\u4FDD\u5B58\u7684\u8349\u7A3F\u4FEE\u6539\uFF1B\u5DF2\u5BFC\u51FA\u5DE5\u7A0B\u987B\u4E0E\u6587\u4EF6\u4E00\u81F4\uFF0C\u624B\u52A8\u53E6\u5B58\u540E\u4E0D\u53EF\u7528\u3002\u5355\u72EC\u8C03\u7528\uFF0Cname \u586B\u5B8C\u6574\u5DE5\u7A0B\u540D\uFF0Cconfirm \u586B\u5DE5\u7A0B UUID\u3002", () => {
    throw Error("close_draft \u4E0D\u80FD\u653E\u5728 batch \u4E2D\uFF0C\u8BF7\u5355\u72EC\u8C03\u7528");
  }, true);
  add3("environment", "\u67E5\u770B Blockbench \u7248\u672C\u3001\u683C\u5F0F ID\u3001\u6253\u5F00\u7684\u5DE5\u7A0B\u6570\u548C\u5B9E\u4F8B ID\u3002", () => info({ version: Blockbench.version, projects: ModelProject.all.length, formats: Object.keys(Formats), instance: instanceId }));
  add3("script", "code \u4E3A\u53EF\u4FE1\u7684\u5F02\u6B65 JS \u51FD\u6570\u4F53\uFF081\u20134000 \u5B57\u7B26\uFF09\uFF0Cproject \u6307\u5411\u5F53\u524D\u5DE5\u7A0B\u3002\u6BCF\u6B21\u9700\u672C\u673A\u786E\u8BA4\uFF0C\u4FEE\u6539\u6A21\u578B\u987B\u81EA\u884C\u5904\u7406 Undo\u3002", async ({ code }) => {
    if (typeof code !== "string" || !code.trim() || code.length > 4e3) throw Error("code \u9700\u4E3A\u975E\u7A7A JS \u5B57\u7B26\u4E32\uFF0C\u6700\u591A 4000 \u5B57\u7B26");
    if (!window.confirm(`\u811A\u672C\u80FD\u8BBF\u95EE\u6574\u4E2A Blockbench \u7A97\u53E3\u548C\u5176\u4ED6\u5DE5\u7A0B\u3002\u4EC5\u8FD0\u884C\u4F60\u4FE1\u4EFB\u7684\u5185\u5BB9\u3002
\u5F53\u524D\u5DE5\u7A0B ${Project.name}

${code}

\u786E\u8BA4\u8FD0\u884C\u6B64\u811A\u672C\uFF1F`)) throw Error("\u672C\u673A\u5DF2\u53D6\u6D88\uFF0C\u811A\u672C\u672A\u6267\u884C");
    const execute = new Function("project", `"use strict";return (async()=>{
${code}
})()`);
    return { text: JSON.stringify(await execute(Project)) ?? "\u5B8C\u6210" };
  }, true);
  add3("window", "\u622A\u56FE target\uFF1Aviewport \u5F53\u524D\u89C6\u53E3\uFF08\u9ED8\u8BA4\uFF09\u3001app \u6574\u4E2A\u7A97\u53E3\u3001texture \u8D34\u56FE\u7F16\u8F91\u5668\u3002\u56FE\u7247\u53EF\u80FD\u5305\u542B\u5176\u4ED6\u5DE5\u7A0B\u4FE1\u606F\u3002", ({ target = "viewport" }) => new Promise((resolve6, reject) => {
    const timer = setTimeout(() => reject(Error(`\u622A\u56FE\u8D85\u65F6\uFF088 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5 target=${target} \u5BF9\u5E94\u7684\u89C6\u56FE\u662F\u5426\u53EF\u7528`)), 8e3);
    const output = (url) => {
      clearTimeout(timer);
      resolve6({ text: target, image: url.split(",")[1], mimeType: url.slice(5, url.indexOf(";")) });
    };
    if (target === "app") Screencam.fullScreen({}, output);
    else if (target === "texture") Screencam.screenshot2DEditor({}, output);
    else Screencam.screenshotPreview(Preview.selected, {}, output);
  }), true);
  add3("viewport", "\u8BFB\u53D6\u6240\u6709\u89C6\u53E3\u3002\u53EF\u8C03\u6574\u6D3B\u52A8\u89C6\u89D2\uFF1Aposition \u548C target \u5747\u4E3A [x,y,z]\uFF0Czoom>0\uFF0C0<fov<180\uFF08\u5EA6\uFF09\u3002", ({ position, target, zoom, fov }) => {
    const view = Preview.selected;
    if (position) view.camera.position.fromArray(position);
    if (target) view.controls.target.fromArray(target);
    if (zoom > 0) view.camera.zoom = zoom;
    if (fov > 0 && fov < 180) view.camera.fov = fov;
    if (position || target || zoom || fov) {
      view.camera.updateProjectionMatrix();
      view.controls.update();
    }
    return info(Preview.all.map((p) => [p.id, p === view, p.width, p.height, p.camera?.position?.toArray(), p.controls?.target?.toArray()]));
  }, true);
  add3("click", "\u70B9\u51FB CSS selector \u9996\u4E2A\u5339\u914D\u63A7\u4EF6\uFF08\u9ED8\u8BA4\u53D6\u4E2D\u5FC3\uFF09\uFF0C\u6216\u6309\u7A97\u53E3\u5750\u6807 x\u3001y \u70B9\u51FB\u3002\u9ED8\u8BA4\u5DE6\u952E\uFF0Cright:true \u53F3\u952E\u3002\u4EC5\u9650\u72EC\u5360\u7F16\u8F91\u5668\u65F6\u4F7F\u7528\u3002", ({ selector, x, y, right }) => {
    const item = selector ? document.querySelector(selector) : document.elementFromPoint(x, y);
    if (!item || !item.getClientRects().length || item.disabled) throw Error("\u8BF7\u7528 selector \u6216 x\u3001y \u6307\u5411\u53EF\u89C1\u4E14\u5DF2\u542F\u7528\u7684\u63A7\u4EF6");
    const box2 = item.getBoundingClientRect();
    const init = { clientX: x ?? box2.left + box2.width / 2, clientY: y ?? box2.top + box2.height / 2, button: right ? 2 : 0, bubbles: true, cancelable: true };
    for (const event of ["mousedown", "mouseup", right ? "contextmenu" : "click"]) item.dispatchEvent(new MouseEvent(event, init));
    return info(item.id || item.tagName);
  }, true);
  add3("molang", "\u8BFB\u53D6\u9884\u89C8\u53D8\u91CF\u540D\u548C\u5360\u4F4D\u8868\u8FBE\u5F0F\u3002\u4F20 text \u66FF\u6362\u5168\u90E8\u8868\u8FBE\u5F0F\uFF0C\u7A7A\u5B57\u7B26\u4E32\u6E05\u7A7A\u3002", ({ text: text2 }) => {
    if (text2 !== void 0) {
      if (typeof text2 !== "string") throw Error("text \u9700\u4E3A\u5B57\u7B26\u4E32\uFF1B\u53EA\u8BFB\u65F6\u7701\u7565 text");
      Project.variable_placeholders = text2;
      const panel = Panels.variable_placeholders?.inside_vue;
      if (panel) panel.text = text2;
    }
    return info({ text: Project.variable_placeholders, variables: Object.keys(Animator.MolangParser?.global_variables ?? {}) });
  }, true);
  add3("checkpoint", "\u5217\u51FA\u672C\u5DE5\u7A0B\u68C0\u67E5\u70B9 [\u540D\u79F0,\u64A4\u9500\u4F4D\u7F6E]\u3002name \u4FDD\u5B58\u6216\u8986\u76D6\u68C0\u67E5\u70B9\uFF0Crestore \u586B\u540D\u79F0\uFF0C\u6CBF\u5F53\u524D\u5206\u652F\u64A4\u9500\u5230\u8BE5\u4F4D\u7F6E\u3002", ({ name, restore }, owner) => {
    const pref = preferences(owner), marks = pref.marks ??= /* @__PURE__ */ new Map();
    if (name) marks.set(name, { index: Undo.index, last: Undo.history[Undo.index - 1] });
    if (restore) {
      const mark = marks.get(restore);
      if (!mark) throw Error(`\u672A\u627E\u5230\u68C0\u67E5\u70B9 restore=${restore}\uFF0C\u4E0D\u4F20\u53C2\u6570\u53EF\u5217\u51FA\u540D\u79F0`);
      if (Undo.index < mark.index || Undo.history[mark.index - 1] !== mark.last) throw Error(`restore=${restore} \u65E0\u6CD5\u56DE\u9000\uFF0C\u8BF7\u9009\u5F53\u524D\u5206\u652F\u4E0A\u4E0D\u665A\u4E8E\u5F53\u524D\u4F4D\u7F6E\u7684\u68C0\u67E5\u70B9`);
      const steps = Undo.index - mark.index;
      for (let i = 0; i < steps; i++) Undo.undo();
    }
    return info([...marks].map(([name2, m]) => [name2, m.index]));
  }, true);
  add3("selection", "\u5217\u51FA\u5F53\u524D\u9009\u4E2D\u7684\u5143\u7D20\u548C\u7EC4\uFF0C\u8FD4\u56DE [\u540D\u79F0,UUID] \u6570\u7EC4\u3002", () => info([...Outliner.selected, ...Group.all.filter((g) => g.selected)].map((x) => [x.name, x.uuid])));
  add3("select", "\u7528 ids \u6570\u7EC4\u66FF\u6362\u5F53\u524D\u9009\u62E9\u3002\u6BCF\u9879\u4E3A\u5143\u7D20\u6216\u7EC4\u7684\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF0C[] \u6E05\u7A7A\u9009\u62E9\u3002", ({ ids: ids2 }) => {
    const items = ids2.map((id2, i) => find([...Outliner.elements, ...Group.all], id2, `ids[${i}]`));
    unselectAll();
    for (const item of items) item.selectLow?.() ?? (item.selected = true);
    updateSelection();
    return info(items.map((i) => i.uuid));
  }, true);
  add3("objects", "\u6279\u91CF\u4FEE\u6539\u5143\u7D20\u6216\u7EC4\u3002items \u6BCF\u9879\u542B id\uFF08\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF09\uFF0C\u53EF\u6539 name\u3001parent\uFF08\u7EC4\u540D\u3001UUID \u6216 root\uFF09\u3001rotation:[x,y,z]\uFF08\u5EA6\uFF09\u3001origin:[x,y,z]\u3001visibility\uFF08\u5E03\u5C14\uFF09\u3002duplicate:true \u5148\u590D\u5236\u518D\u6539\u526F\u672C\uFF0Cremove:true \u76F4\u63A5\u5220\u9664\u539F\u5BF9\u8C61\u3002", ({ items }) => {
    const objects = items.map((x, i) => find([...Outliner.elements, ...Group.all], x.id, `items[${i}].id`));
    const aspects = { outliner: true, elements: [...Outliner.elements], groups: [...Group.all] };
    return change(aspects, "Batch objects", () => {
      const verifyIK = items.some((s) => s.parent || s.remove || s.duplicate) && watchIK();
      const ids2 = items.map((s, i) => {
        let o = objects[i];
        if (o.locked) throw Error(`items[${i}].id \u5BF9\u5E94\u7684\u5BF9\u8C61 ${o.name} \u5DF2\u9501\u5B9A\uFF0C\u8BF7\u5148\u89E3\u9501`);
        if (s.remove) {
          o.remove();
          return o.uuid;
        }
        if (s.duplicate) {
          o = o.duplicate();
          (o instanceof Group ? aspects.groups : aspects.elements).push(o);
        }
        if (s.parent) o.addTo(s.parent === "root" ? "root" : find(Group.all, s.parent, `items[${i}].parent`));
        for (const key of ["name", "origin", "rotation", "visibility"]) if (s[key] !== void 0) o[key] = s[key];
        return o.uuid;
      });
      if (verifyIK) verifyIK();
      return info(ids2);
    }, true);
  });
  add3("history", "\u67E5\u770B\u64A4\u9500\u4F4D\u7F6E\u548C\u6700\u8FD1 10 \u6761\u8BB0\u5F55\u3002action \u7528 undo \u64A4\u9500\u6216 redo \u91CD\u505A\uFF0Csteps \u4E3A 1\u2013100 \u7684\u6574\u6570\uFF08\u9ED8\u8BA4 1\uFF09\u3002", ({ action, steps = 1 }) => {
    if (action) {
      if (!["undo", "redo"].includes(action)) throw Error("action \u53EA\u80FD\u662F undo \u6216 redo\uFF1B\u53EA\u8BFB\u65F6\u7701\u7565 action");
      if (!Number.isInteger(steps) || steps < 1 || steps > 100) throw Error("steps \u9700\u4E3A 1\u2013100 \u7684\u6574\u6570");
      for (let i = 0; i < steps; i++) Undo[action]();
    }
    return info({ index: Undo.index, recent: Undo.history.slice(-10).map((x) => x.action) });
  }, true);
  add3("modes", "\u67E5\u770B\u5F53\u524D\u6A21\u5F0F active \u548C\u53EF\u7528\u6A21\u5F0F available\u3002\u4F20 id \u5207\u6362\u6A21\u5F0F\u3002", ({ id: id2 }) => {
    if (id2) {
      if (!Object.hasOwn(Modes.options, id2) || !Condition(Modes.options[id2].condition)) throw Error(`\u6A21\u5F0F id=${id2} \u4E0D\u53EF\u7528\uFF0C\u7701\u7565 id \u67E5\u770B available`);
      Modes.options[id2].trigger();
    }
    return info({ active: Modes.selected?.id, available: Object.keys(Modes.options).filter((k) => Condition(Modes.options[k].condition)) });
  }, true);
  registerControls({ add: add3, info });
  add3("timeline", "\u8BFB\u53D6\u5F53\u524D\u52A8\u753B\u7247\u6BB5\u548C\u65F6\u95F4\u3002clip \u6309\u552F\u4E00\u540D\u79F0\u6216 UUID \u9009\u7247\u6BB5\uFF0Ctime \u5B9A\u4F4D\u5230\u6307\u5B9A\u79D2\uFF0Cplay:true \u64AD\u653E\u3001false \u6682\u505C\u3002", ({ time, clip, play }) => {
    if (clip) find(Project.animations, clip, "clip").select();
    if (time != null) {
      Timeline.setTime(time);
      Animator.preview();
    }
    if (play === true) Timeline.start();
    if (play === false) Timeline.pause();
    return info({ time: Timeline.time, clip: Animation.selected?.name });
  }, true);
  add3("texture", "\u6309 id\uFF08\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF09\u8BFB\u53D6\u8D34\u56FE\u56FE\u50CF\uFF0C\u7701\u7565\u65F6\u53D6\u9ED8\u8BA4\u8D34\u56FE\u3002list:true \u6539\u4E3A\u5217\u51FA [UUID,\u540D\u79F0,\u5BBD,\u9AD8]\u3002", ({ id: id2, list: list4 }) => {
    if (list4) return info(Texture.all.map((t2) => [t2.uuid, t2.name, t2.width, t2.height]));
    const t = id2 ? find(Texture.all, id2, "id") : Texture.getDefault();
    if (!t) throw Error("\u6CA1\u6709\u9ED8\u8BA4\u8D34\u56FE\uFF0C\u8BF7\u7528 list:true \u67E5\u770B\u53EF\u9009 id \u6216\u5148\u6DFB\u52A0\u8D34\u56FE");
    return { text: t.name, image: t.canvas.toDataURL().split(",")[1] };
  });
  add3("paint", "\u6309 id\uFF08\u8D34\u56FE\u540D\u6216 UUID\uFF09\u7ED8\u5236 strokes \u6570\u7EC4\uFF0C\u53D7 pixels \u9009\u533A\u9650\u5236\u3002\u6BCF\u9879\u53EF\u586B rect:[x,y,w,h]\u3001\u8FDE\u7EBF points:[[x,y],\u2026]\uFF08\u76F8\u90BB\u70B9\u5404\u8F74\u6700\u591A 8192 \u50CF\u7D20\uFF09\u6216\u540C\u56FE\u590D\u5236 copy:[\u6E90x,\u6E90y,\u6E90\u5BBD,\u6E90\u9AD8,\u76EE\u6807x,\u76EE\u6807y,\u76EE\u6807\u5BBD,\u76EE\u6807\u9AD8]\u3002\u5355\u9879\u53C2\u6570\u4F18\u5148\u4E8E brush \u9884\u8BBE\uFF1Acolor \u9ED8\u8BA4\u9ED1\u8272\uFF0Csize \u9ED8\u8BA4 1 \u50CF\u7D20\uFF0Cerase:true \u64E6\u9664\uFF0Cgradient:[\u8D77\u8272,\u7EC8\u8272] \u9700\u914D rect\u3002", ({ id: id2, strokes }, owner) => {
    const t = find(Texture.all, id2, "id");
    const { selections, brushes } = preferences(owner);
    return change({ textures: [t], bitmap: true }, "Paint strokes", () => {
      const c = t.ctx;
      c.save();
      const area2 = selections.get(t.uuid);
      if (area2) {
        c.beginPath();
        c.rect(...area2);
        c.clip();
      }
      try {
        for (const stroke of strokes) {
          const s = { ...brushes.get(stroke.brush), ...stroke };
          c.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
          c.fillStyle = s.color || "#000";
          const w = s.size ?? 1;
          if (s.gradient) {
            const [x, y, w2, h] = s.rect, g = c.createLinearGradient(x, y, x + w2, y + h);
            g.addColorStop(0, s.gradient[0]);
            g.addColorStop(1, s.gradient[1]);
            c.fillStyle = g;
          }
          if (s.copy) c.drawImage(t.canvas, ...s.copy);
          if (s.rect) c.fillRect(...s.rect);
          const pts = s.points ?? [];
          for (let i = 0; i < pts.length; i++) {
            const [x, y] = pts[i], [u, v] = pts[i - 1] || pts[i], n = Math.ceil(Math.max(1, Math.abs(x - u), Math.abs(y - v)));
            if (!Number.isFinite(n) || n > 8192) throw Error(`points[${i}] \u9700\u4E3A\u6709\u9650\u5750\u6807 [x,y]\uFF0C\u76F8\u90BB\u70B9\u5404\u8F74\u8DDD\u79BB\u4E0D\u5F97\u8D85\u8FC7 8192 \u50CF\u7D20`);
            for (let j = 0; j <= n; j++) c.fillRect(Math.round(u + (x - u) * j / n), Math.round(v + (y - v) * j / n), w, w);
          }
        }
      } finally {
        c.restore();
      }
      t.updateChangesAfterEdit();
      return info(strokes.length);
    });
  });
  add3("mesh", "\u521B\u5EFA\u7F51\u683C\u3002items \u6BCF\u9879\u542B name\u3001vertices:[[x,y,z],\u2026] \u548C faces\uFF08\u6BCF\u9762 3 \u6216 4 \u4E2A\u9876\u70B9\u7D22\u5F15\uFF0C\u4ECE 0 \u8D77\uFF09\u3002\u53EF\u4F20 origin:[x,y,z]\u3001group \u548C texture\uFF08\u540D\u79F0\u6216 UUID\uFF09\u3002", ({ items }) => {
    if (!Format.meshes) throw Error("\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301 mesh\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301\u7F51\u683C\u7684\u5DE5\u7A0B\u683C\u5F0F\uFF08\u5982 free\uFF09");
    const aspects = { elements: [], outliner: true };
    return change(aspects, "Build meshes", () => info(items.map((s, index2) => {
      const m = new Mesh({ name: s.name, origin: s.origin, vertices: {} });
      aspects.elements.push(m);
      const keys = m.addVertices(...s.vertices);
      const texture = s.texture ? find(Texture.all, s.texture, `items[${index2}].texture`).uuid : false;
      for (const face2 of s.faces) {
        if (![3, 4].includes(face2.length) || face2.some((i) => !keys[i])) throw Error(`items[${index2}].faces \u6BCF\u9762\u9700\u542B 3 \u6216 4 \u4E2A vertices \u7D22\u5F15\uFF0C\u4ECE 0 \u8D77\u4E14\u5C0F\u4E8E ${keys.length}`);
        const vertices = face2.map((i) => keys[i]);
        m.addFaces(new MeshFace(m, { vertices, texture }));
      }
      if (s.group) m.addTo(find(Group.all, s.group, `items[${index2}].group`));
      m.init();
      return m.uuid;
    })));
  });
  add3("mesh_data", "\u6309 id\uFF08\u7F51\u683C\u540D\u6216 UUID\uFF09\u8BFB\u53D6\u9876\u70B9\u548C\u9762\u3002\u7528\u8FD4\u56DE\u7684\u952E\u4FEE\u6539 vertices:{\u9876\u70B9\u952E:[x,y,z]} \u6216\u66FF\u6362\u6307\u5B9A\u9762\u7684 uv:{\u9762\u952E:{\u9876\u70B9\u952E:[u,v]}}\u3002", ({ id: id2, vertices, uv }) => {
    const m = find(Mesh.all, id2, "id");
    if (!vertices && !uv) return info({ vertices: m.vertices, faces: Object.fromEntries(Object.entries(m.faces).map(([k, f]) => [k, { vertices: f.vertices, uv: f.uv }])) });
    return change({ elements: [m] }, "Edit mesh", () => {
      for (const [k, v] of Object.entries(vertices ?? {})) {
        if (!Object.hasOwn(m.vertices, k)) throw Error(`\u672A\u77E5\u9876\u70B9\u952E ${k}\uFF0C\u4EC5\u4F20 id \u53EF\u67E5\u770B vertices`);
        m.vertices[k] = v;
      }
      for (const [k, v] of Object.entries(uv ?? {})) {
        if (!Object.hasOwn(m.faces, k)) throw Error(`uv \u4E2D\u6709\u672A\u77E5\u9762\u952E ${k}\uFF0C\u4EC5\u4F20 id \u53EF\u67E5\u770B faces`);
        m.faces[k].uv = v;
      }
      return info(id2);
    });
  });
  add3("codec", "\u6309\u5BFC\u51FA\u5668 id \u7F16\u8BD1\u5E76\u8FD4\u56DE\u6587\u672C\uFF0Coptions \u9ED8\u8BA4\u4E3A {}\u3002\u5728 bb_call \u9876\u5C42\u4F20 raw:true \u53EF\u53D6\u5B8C\u6574\u6587\u672C\u3002", ({ id: id2, options: options5 }) => {
    if (!Object.hasOwn(Codecs, id2) || !Codecs[id2].compile) throw Error(`\u5BFC\u51FA\u5668 id=${id2} \u4E0D\u53EF\u7528\uFF0C\u7528 bb_inspect(section="codecs") \u67E5\u770B\u53EF\u7528 ID`);
    const data = Codecs[id2].compile(options5 ?? {});
    return { text: typeof data === "string" ? data : JSON.stringify(data) ?? "\u5B8C\u6210" };
  });
  var instanceId = crypto.randomUUID();
  var settings = /* @__PURE__ */ new Map();
  var storage;
  function profileStore(fs, dir) {
    const path2 = `${dir}/presets.json`;
    const data = fs.existsSync(path2) ? JSON.parse(fs.readFileSync(path2, "utf8")) : {};
    storage = { data, save() {
      fs.writeFileSync(path2 + ".tmp", JSON.stringify(data), { mode: 384 });
      fs.renameSync(path2 + ".tmp", path2);
    } };
  }
  function preferences(owner) {
    const key = owner + "/" + Project.uuid;
    if (!settings.has(key)) {
      const views = new Map(storage?.data[key]?.views), brushes = new Map(storage?.data[key]?.brushes);
      settings.set(key, { views, brushes, selections: /* @__PURE__ */ new Map(), save() {
        if (storage) {
          storage.data[key] = { views: [...views], brushes: [...brushes] };
          storage.save();
        }
      } });
    }
    return settings.get(key);
  }
  add3("camera", "\u5217\u51FA\u672C\u5DE5\u7A0B\u7684\u79BB\u5C4F\u76F8\u673A\u9884\u8BBE\u3002\u4F20 id \u4FDD\u5B58\uFF08\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u63A5\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001_ \u6216 -\uFF09\uFF0Cremove:true \u5220\u9664\u3002\u65B0\u9884\u8BBE\u9ED8\u8BA4 direction:[1,0.5,-1]\uFF08\u6A21\u578B\u4E2D\u5FC3\u6307\u5411\u76F8\u673A\u7684\u975E\u96F6\u5411\u91CF\uFF09\uFF0Cwidth\u3001height \u5404 384 \u50CF\u7D20\uFF08\u6574\u6570 128\u20131024\uFF09\u3002capture:true \u4FDD\u5B58\u540E\u622A\u56FE\uFF0C\u53EF\u4F20 animation_id\uFF08\u540D\u79F0\u6216 UUID\uFF09\u548C times\uFF081\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF09\u3002", async ({ id: id2, direction: direction2, width, height, remove, capture: capture3, times, animation_id }, owner) => {
    const { views, save: save2 } = preferences(owner);
    if (!id2) return info([...views]);
    if (!/^[a-z][a-z0-9_-]*$/i.test(id2)) throw Error("\u76F8\u673A id \u9700\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED\u53EA\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u8FDE\u5B57\u7B26");
    if (remove) {
      const ok = views.delete(id2);
      save2();
      return info(ok);
    }
    const config = views.get(id2) ?? { direction: [1, 0.5, -1], width: 384, height: 384 };
    const next = { direction: direction2 ?? config.direction, width: width ?? config.width, height: height ?? config.height };
    if (!Array.isArray(next.direction) || next.direction.length !== 3 || !next.direction.every(Number.isFinite) || !Math.hypot(...next.direction)) throw Error("direction \u9700\u4E3A\u975E\u96F6\u5411\u91CF [x,y,z]\uFF0C\u4E09\u9879\u5747\u4E3A\u6709\u9650\u6570");
    for (const key of ["width", "height"]) if (!Number.isInteger(next[key]) || next[key] < 128 || next[key] > 1024) throw Error(`${key} \u9700\u4E3A 128\u20131024 \u7684\u6574\u6570\uFF08\u50CF\u7D20\uFF09`);
    views.set(id2, next);
    save2();
    if (!capture3) return info(next);
    return render({ views: { [id2]: next.direction }, width: next.width, height: next.height, times, animation_id });
  });
  add3("brush", "\u5217\u51FA\u672C\u5DE5\u7A0B\u7684\u7B14\u5237\u9884\u8BBE\u3002\u4F20 name \u8BFB\u53D6\uFF0C\u53E6\u4F20 values:{size,color,erase} \u4FDD\u5B58\u6216\u8986\u76D6\uFF0C\u4F9B paint \u7684 brush \u5F15\u7528\u3002", ({ name, values }, owner) => {
    const { brushes, save: save2 } = preferences(owner);
    if (values) {
      brushes.set(name, values);
      save2();
    }
    return info(name ? brushes.get(name) : [...brushes]);
  });
  add3("pixels", "\u6309 id\uFF08\u8D34\u56FE\u540D\u6216 UUID\uFF09\u67E5\u770B\u9009\u533A\uFF0Csample:[x,y] \u8BFB\u53D6 RGBA\u3002selection:[x,y,w,h] \u9650\u5236\u5F53\u524D\u667A\u80FD\u4F53\u5728\u6B64\u8D34\u56FE\u4E0A\u7684 paint \u533A\u57DF\uFF08\u50CF\u7D20\uFF09\uFF0Cselection:null \u53D6\u6D88\u9650\u5236\u3002", ({ id: id2, sample: sample2, selection }, owner) => {
    const t = find(Texture.all, id2, "id"), { selections } = preferences(owner);
    if (selection === null) selections.delete(t.uuid);
    else if (selection) {
      if (selection.length !== 4 || !selection.every(Number.isFinite)) throw Error("selection \u9700\u4E3A\u56DB\u4E2A\u6709\u9650\u6570 [x,y,w,h]\uFF0C\u53D6\u6D88\u9009\u533A\u4F20 null");
      selections.set(t.uuid, selection);
    }
    return info({ selection: selections.get(t.uuid), rgba: sample2 ? [...t.ctx.getImageData(...sample2, 1, 1).data] : void 0 });
  });
  var prompts = { model: editHelp, animation: motionHelp, preview: renderHelp, geometry: auditHelp };
  var resources = { tree: () => info([...Group.all, ...Outliner.elements].map((x) => [x.uuid, x.name, x.parent?.uuid])), textures: () => ops.texture.run({ list: true }), validation: () => info([...Validator.errors, ...Validator.warnings].map((x) => x.message)) };
  function catalog2({ kind = "tool", search = "", name }) {
    const entries = { tool: ops, prompt: prompts, resource: resources }[kind];
    if (name) {
      if (!Object.hasOwn(entries, name)) throw Error(`\u672A\u77E5\u64CD\u4F5C name=${name}\uFF0C\u7528 bb_catalog(kind="${kind}") \u67E5\u770B\u53EF\u9009\u540D\u79F0`);
      return { text: kind === "tool" ? `${entries[name].shared ? "\u9700 shared:true \xB7 " : ""}${entries[name].help}` : name };
    }
    const query = search.trim().toLowerCase();
    const matches = Object.keys(entries).filter((k) => {
      if (k.includes(query)) return true;
      if (kind === "tool" && k === "curve") return matchesCurve(query);
      return entries[k].help?.toLowerCase().includes(query);
    });
    const hints = kind === "tool" && query && !Object.hasOwn(entries, query) ? taskHints(query) : [];
    const names2 = [.../* @__PURE__ */ new Set([...hints.map((h) => h.name), ...matches])];
    const text2 = names2.join(" ") || `\u672A\u627E\u5230\u5339\u914D\u7684 ${kind}\uFF0C\u7701\u7565 search \u67E5\u770B\u5168\u90E8\u540D\u79F0\u3002`;
    if (!hints.length) return { text: text2, data: { kind, names: names2 } };
    const tips = hints.slice(0, 4);
    return { text: text2 + "\n" + tips.map((h) => `${h.name}\uFF1A${h.hint}`).join("\n"), data: { kind, names: names2, tips } };
  }
  async function call({ kind = "tool", name, args = {}, raw, shared }, owner, meta) {
    catalog2({ kind, name });
    if (kind === "prompt") return { text: prompts[name] };
    if (kind === "resource") return nativeResult(name, resources[name](), raw);
    if (ops[name].shared && !shared) throw Error(`${name} \u6D89\u53CA\u5171\u4EAB\u7F16\u8F91\u5668\uFF0C\u4EC5\u5728\u83B7\u6388\u6743\u72EC\u5360\u65F6\u4F20 shared:true`);
    const out = await ops[name].run(args, owner, shared, raw, meta);
    return nativeResult(name, out, raw);
  }
  add3("batch", "\u6309\u987A\u5E8F\u6267\u884C steps:[{name,args},\u2026]\uFF0C\u4E0D\u53EF\u5D4C\u5957 batch\u3002\u5171\u4EAB\u64CD\u4F5C\u9700\u5728\u9876\u5C42\u4F20 shared:true\u3002\u51FA\u9519\u5373\u505C\uFF0C\u5DF2\u5B8C\u6210\u7684\u4FEE\u6539\u4FDD\u7559\uFF0C\u5206\u522B\u64A4\u9500\u3002\u6BCF\u6B65\u6700\u591A 180 \u4E2A\u5B57\u7B26\uFF0C\u56FE\u7247\u548C\u5B8C\u6574\u7ED3\u679C\u9700\u5355\u72EC\u8C03\u7528\u3002\u9ED8\u8BA4\u9644\u6279\u6B21\u9884\u89C8\uFF0Cpreview:false \u5173\u95ED\u3002", async ({ steps, preview = true }, owner, shared, raw) => {
    if (!Array.isArray(steps) || !steps.length) throw Error("steps \u9700\u4E3A\u975E\u7A7A\u6570\u7EC4\uFF0C\u6BCF\u9879\u4E3A {name,args}");
    steps.forEach((s, i) => {
      if (s?.name === "batch") throw Error(`steps[${i}].name \u4E0D\u80FD\u5D4C\u5957 batch\uFF0C\u8BF7\u5C55\u5F00\u4E3A\u5355\u6B65\u64CD\u4F5C`);
      if (s?.name === "transaction" || s?.name === "context" && s.args?.since !== void 0) throw Error(`steps[${i}] ${s.name} \u9700\u5355\u72EC\u8C03\u7528`);
      if (!Object.hasOwn(ops, s?.name)) throw Error(`steps[${i}].name \u9700\u4E3A\u5DF2\u6CE8\u518C\u7684\u5DE5\u5177\u540D\uFF0C\u7528 bb_catalog \u67E5\u770B`);
      if (ops[s.name].shared && !shared) throw Error(`steps[${i}] ${s.name} \u6D89\u53CA\u5171\u4EAB\u7F16\u8F91\u5668\uFF0C\u4EC5\u5728\u83B7\u6388\u6743\u72EC\u5360\u65F6\u7ED9 bb_call \u4F20 shared:true`);
    });
    const lines = [];
    let truncated = false;
    let failure;
    let firstPersonPreview, rigPreview;
    const project3 = Project;
    for (const s of steps) {
      try {
        if (Project !== project3) throw Error("\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u8BF7\u5148\u7528 bb_list \u6838\u5BF9\u76EE\u6807\u5DE5\u7A0B");
        const r = await call({ name: s.name, args: s.args, shared, raw }, owner);
        if (r.error) throw Error(r.text);
        if (Object.hasOwn(mappingHelp, s.name) && s.args?.op === "clear") firstPersonPreview = void 0;
        else if (s.name === "third_person" && s.args?.op === "driver" && firstPersonPreview) {
          firstPersonPreview = autoPreview(r, firstPersonPreview).firstPersonPreview;
        } else if (r.firstPersonPreview || r.rigPreview) {
          firstPersonPreview = r.firstPersonPreview;
          rigPreview = r.rigPreview;
        }
        if (r.truncated || r.text.length > 180) truncated = true;
        lines.push(`${lines.length + 1}. ${s.name} ${shorten(r.text, 180, "\u6B65\u9AA4\u6458\u8981").replaceAll("\n", "\n   ")}`);
      } catch (e) {
        failure = `\u7B2C ${lines.length + 1} \u6B65 ${s.name} \u4E2D\u6B62\uFF1A${e.message}${lines.length ? `\uFF08\u524D ${lines.length} \u6B65\u5DF2\u5B8C\u6210\uFF09` : ""}`;
        break;
      }
    }
    const out = {
      text: [failure ?? `\u5B8C\u6210 ${lines.length} \u6B65`, ...lines].join("\n"),
      error: !!failure,
      partial: !!failure,
      data: { completed: lines.length, total: steps.length, ...failure && { failedStep: lines.length + 1 } },
      truncated
    };
    if (preview && Project === project3 && firstPersonPreview && !failure) out.firstPersonPreview = firstPersonPreview;
    else if (preview && Project === project3 && rigPreview && !failure) out.rigPreview = rigPreview;
    else if (preview && Project === project3 && Project.elements.length) try {
      out.image = (await render()).image;
    } catch (e) {
      out.text += "\n" + e.message;
    }
    return out;
  });

  // core/protocol.js
  var MAX_BYTES = 48 * 1024 * 1024;
  var host = "127.0.0.1";
  function stateDir(env) {
    const home = env.USERPROFILE || env.HOME;
    if (!home) throw Error("\u7528\u6237\u4E3B\u76EE\u5F55\u672A\u8BBE\u7F6E\uFF1A\u9700\u8981 USERPROFILE \u6216 HOME");
    return `${home}/.blockbench-new`;
  }
  var endpointFile = "desktop-v1.json";

  // desktop/plugin.js
  var server;
  var stopWatching;
  var releaseWindow;
  var removeFirstPerson;
  var removeRigView;
  var removeConstraints;
  var removeRigAnimation;
  var removePatterns;
  var removeSaveListener;
  var clients = /* @__PURE__ */ new Set();
  BBPlugin.register("blockbench_new", {
    title: "Blockbench-new",
    author: "Blockbench MCP-NEW",
    version,
    variant: "desktop",
    min_version: "5.2.0",
    icon: "view_in_ar",
    description: "\u672C\u673A\u591A\u667A\u80FD\u4F53\u5EFA\u6A21\u3001\u79BB\u5C4F\u52A8\u753B\u62FC\u56FE\u4E0E\u91CD\u9762\u68C0\u67E5\u3002",
    onload() {
      removeFirstPerson = installFirstPerson();
      if (typeof Blockbench.on === "function" && typeof Property !== "undefined") {
        removeConstraints = installConstraints();
        removePatterns = installPatterns();
        removeRigAnimation = installRigAnimation();
        removeRigView = installRigView();
      }
      const fs = requireNativeModule("fs");
      const net = requireNativeModule("net");
      const { env } = requireNativeModule("process");
      const dir = stateDir(env);
      fs.mkdirSync(dir, { recursive: true, mode: 448 });
      let route;
      const self2 = Plugins.all.find((p) => p.id === "blockbench_new" && p.source === "file");
      let pending = 0;
      if (self2?.path) {
        let timer;
        const reload = () => {
          if (pending || clients.size || globalThis.Undo?.current_save || Project?.locked) {
            timer = setTimeout(reload, 300);
            return;
          }
          try {
            const code = fs.readFileSync(self2.path, "utf8");
            if (!code.includes('BBPlugin.register("blockbench_new"') || !code.trimEnd().endsWith("})();")) throw Error("\u6784\u5EFA\u6587\u4EF6\u4E0D\u5B8C\u6574");
            new Function(code);
            self2.reload();
          } catch (e) {
            Blockbench.showQuickMessage(`Blockbench-new \u91CD\u8F7D\u5931\u8D25\uFF1A${e.message}`);
          }
        };
        const changed = () => {
          clearTimeout(timer);
          timer = setTimeout(reload, 400);
        };
        fs.watchFile(self2.path, { interval: 600, persistent: false }, changed);
        stopWatching = () => {
          clearTimeout(timer);
          fs.unwatchFile(self2.path, changed);
        };
      }
      const token = crypto.randomUUID() + crypto.randomUUID();
      server = net.createServer((socket) => {
        clients.add(socket);
        socket.on("close", () => clients.delete(socket));
        socket.on("error", () => socket.destroy());
        socket.setTimeout(3e4, () => socket.destroy());
        socket.setEncoding("utf8");
        let buffer = "";
        socket.on("data", async (chunk) => {
          buffer += chunk;
          if (socket.bytesRead > MAX_BYTES) return socket.destroy();
          if (!buffer.includes("\n")) return;
          socket.pause();
          pending++;
          try {
            const message = JSON.parse(buffer);
            if (message.token !== token) return socket.destroy();
            const result = await route(message.request);
            const response = JSON.stringify(result);
            if (new TextEncoder().encode(response).length > MAX_BYTES) throw Error(`${message.request.op} \u54CD\u5E94\u8D85\u8FC7 48 MiB`);
            socket.end(response);
          } catch (error) {
            socket.end(JSON.stringify({ error: true, text: error.message }));
          } finally {
            pending--;
          }
        });
      });
      const controller = new AbortController();
      const { signal: signal2 } = controller;
      const fail = (error) => {
        if (signal2.aborted) return;
        Blockbench.showQuickMessage(`Blockbench-new ${error.message}`);
        releaseWindow();
      };
      releaseWindow = () => controller.abort();
      server.on("error", fail);
      navigator.locks.request("blockbench_new", { signal: signal2 }, () => {
        if (signal2.aborted) return;
        profileStore(fs, dir);
        route = createRouter({ fs, dir, debug: env.BLOCKBENCH_MCP_DEBUG === "1", onDispose: (fn) => {
          removeSaveListener = fn;
        }, handlers: { edit, motion, render, audit, catalog: catalog2, call } });
        server.listen(0, host, () => {
          if (signal2.aborted) return;
          try {
            const path2 = `${dir}/${endpointFile}`;
            fs.writeFileSync(`${path2}.tmp`, JSON.stringify({ port: server.address().port, token }), { mode: 384 });
            fs.renameSync(`${path2}.tmp`, path2);
          } catch (error) {
            fail(error);
          }
        });
        return new Promise((resolve6) => signal2.addEventListener("abort", resolve6, { once: true }));
      }).catch(fail);
    },
    onunload() {
      removeSaveListener?.();
      removeRigView?.();
      removeRigAnimation?.();
      removeConstraints?.();
      removePatterns?.();
      removeFirstPerson?.();
      stopWatching?.();
      releaseWindow?.();
      server?.close();
      for (const client of clients) client.destroy();
    }
  });
})();
