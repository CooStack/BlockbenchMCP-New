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
              var compare = this._comparator;
              while (current) {
                var cmp2 = compare(key, current.key);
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
              var compare = this._comparator;
              while (current) {
                var cmp2 = compare(key, current.key);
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
              var compare = this._comparator;
              var node = this._root;
              var cmp2;
              while (Q.length !== 0 || node) {
                if (node) {
                  Q.push(node);
                  node = node.left;
                } else {
                  node = Q.pop();
                  cmp2 = compare(node.key, high);
                  if (cmp2 > 0) {
                    break;
                  } else if (compare(node.key, low) >= 0) {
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
            Tree2.prototype.at = function(index2) {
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
                    if (i === index2) return current;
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
        function sortedListToBST(list3, start, end) {
          var size2 = end - start;
          if (size2 > 0) {
            var middle = start + Math.floor(size2 / 2);
            var left = sortedListToBST(list3, start, middle);
            var root = list3.head;
            root.left = left;
            list3.head = list3.head.next;
            root.right = sortedListToBST(list3, middle + 1, end);
            return root;
          }
          return null;
        }
        function mergeLists(l1, l2, compare) {
          var head = new Node(null, null);
          var p = head;
          var p1 = l1;
          var p2 = l2;
          while (p1 !== null && p2 !== null) {
            if (compare(p1.key, p2.key) < 0) {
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
        function sort(keys, values, left, right, compare) {
          if (left >= right) return;
          var pivot = keys[left + right >> 1];
          var i = left - 1;
          var j = right + 1;
          while (true) {
            do
              i++;
            while (compare(keys[i], pivot) < 0);
            do
              j--;
            while (compare(keys[j], pivot) > 0);
            if (i >= j) break;
            var tmp = keys[i];
            keys[i] = keys[j];
            keys[j] = tmp;
            tmp = values[i];
            values[i] = values[j];
            values[j] = tmp;
          }
          sort(keys, values, left, j, compare);
          sort(keys, values, j + 1, right, compare);
        }
        const isInBbox = (bbox, point2) => {
          return bbox.ll.x <= point2.x && point2.x <= bbox.ur.x && bbox.ll.y <= point2.y && point2.y <= bbox.ur.y;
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
        function vec2(n) {
          return new Float64Array(n);
        }
        const ccwerrboundA = (3 + 16 * epsilon) * epsilon;
        const ccwerrboundB = (2 + 12 * epsilon) * epsilon;
        const ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
        const B = vec2(4);
        const C1 = vec2(8);
        const C2 = vec2(12);
        const D = vec2(16);
        const u = vec2(4);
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
          constructor(point2, isLeft) {
            if (point2.events === void 0) point2.events = [this];
            else point2.events.push(this);
            this.point = point2;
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
          static fromRing(pt1, pt2, ring) {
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
            return new Segment(leftSE, rightSE, [ring], [winding]);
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
          comparePoint(point2) {
            if (this.isAnEndpoint(point2)) return 0;
            const lPt = this.leftSE.point;
            const rPt = this.rightSE.point;
            const v = this.vector();
            if (lPt.x === rPt.x) {
              if (point2.x === lPt.x) return 0;
              return point2.x < lPt.x ? 1 : -1;
            }
            const yDist = (point2.y - lPt.y) / v.y;
            const xFromYDist = lPt.x + yDist * v.x;
            if (point2.x === xFromYDist) return 0;
            const xDist = (point2.x - lPt.x) / v.x;
            const yFromXDist = lPt.y + xDist * v.y;
            if (point2.y === yFromXDist) return 0;
            return point2.y < yFromXDist ? -1 : 1;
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
          split(point2) {
            const newEvents = [];
            const alreadyLinked = point2.events !== void 0;
            const newLeftSE = new SweepEvent(point2, true);
            const newRightSE = new SweepEvent(point2, false);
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
              const ring = consumee.rings[i];
              const winding = consumee.windings[i];
              const index2 = consumer.rings.indexOf(ring);
              if (index2 === -1) {
                consumer.rings.push(ring);
                consumer.windings.push(winding);
              } else consumer.windings[index2] += winding;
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
              const ring = this.rings[i];
              const winding = this.windings[i];
              const index2 = ringsAfter.indexOf(ring);
              if (index2 === -1) {
                ringsAfter.push(ring);
                windingsAfter.push(winding);
              } else windingsAfter[index2] += winding;
            }
            const polysAfter = [];
            const polysExclude = [];
            for (let i = 0, iMax = ringsAfter.length; i < iMax; i++) {
              if (windingsAfter[i] === 0) continue;
              const ring = ringsAfter[i];
              const poly = ring.poly;
              if (polysExclude.indexOf(poly) !== -1) continue;
              if (ring.isExterior) polysAfter.push(poly);
              else {
                if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
                const index2 = polysAfter.indexOf(ring.poly);
                if (index2 !== -1) polysAfter.splice(index2, 1);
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
              let point2 = rounder.round(geomRing[i][0], geomRing[i][1]);
              if (point2.x === prevPoint.x && point2.y === prevPoint.y) continue;
              this.segments.push(Segment.fromRing(prevPoint, point2, this));
              if (point2.x < this.bbox.ll.x) this.bbox.ll.x = point2.x;
              if (point2.y < this.bbox.ll.y) this.bbox.ll.y = point2.y;
              if (point2.x > this.bbox.ur.x) this.bbox.ur.x = point2.x;
              if (point2.y > this.bbox.ur.y) this.bbox.ur.y = point2.y;
              prevPoint = point2;
            }
            if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
              this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
            }
          }
          getSweepEvents() {
            const sweepEvents = [];
            for (let i = 0, iMax = this.segments.length; i < iMax; i++) {
              const segment = this.segments[i];
              sweepEvents.push(segment.leftSE);
              sweepEvents.push(segment.rightSE);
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
              const ring = new RingIn(geomPoly[i], this, false);
              if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
              if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
              if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
              if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
              this.interiorRings.push(ring);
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
              const segment = allSegments[i];
              if (!segment.isInResult() || segment.ringOut) continue;
              let prevEvent = null;
              let event = segment.leftSE;
              let nextEvent = segment.rightSE;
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
          addInterior(ring) {
            this.interiorRings.push(ring);
            ring.poly = this;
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
              const ring = rings[i];
              if (ring.poly) continue;
              if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
              else {
                const enclosingRing = ring.enclosingRing();
                if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
                enclosingRing.poly.addInterior(ring);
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
            const segment = event.segment;
            const newEvents = [];
            if (event.consumedBy) {
              if (event.isLeft) this.queue.remove(event.otherSE);
              else this.tree.remove(segment);
              return newEvents;
            }
            const node = event.isLeft ? this.tree.add(segment) : this.tree.find(segment);
            if (!node) throw new Error(`Unable to find segment #${segment.id} [${segment.leftSE.point.x}, ${segment.leftSE.point.y}] -> [${segment.rightSE.point.x}, ${segment.rightSE.point.y}] in SweepLine tree.`);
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
                const prevInter = prevSeg.getIntersection(segment);
                if (prevInter !== null) {
                  if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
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
                const nextInter = nextSeg.getIntersection(segment);
                if (nextInter !== null) {
                  if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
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
                this.queue.remove(segment.rightSE);
                newEvents.push(segment.rightSE);
                const newEventsFromSplit = segment.split(mySplitter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
              if (newEvents.length > 0) {
                this.tree.remove(segment);
                newEvents.push(event);
              } else {
                this.segments.push(segment);
                segment.prev = prevSeg;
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
              this.tree.remove(segment);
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
        var index = {
          union,
          intersection,
          xor,
          difference
        };
        return index;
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
            expand(cursor + 1);
            contents[cursor] = byte;
            cursor++;
          },
          writeBytes(data, offset = 0, byteLength = data.length) {
            expand(cursor + byteLength);
            for (let i = 0; i < byteLength; i++) {
              contents[cursor++] = data[i + offset];
            }
          },
          writeBytesView(data, offset = 0, byteLength = data.byteLength) {
            expand(cursor + byteLength);
            contents.set(data.subarray(offset, offset + byteLength), cursor);
            cursor += byteLength;
          }
        };
        function expand(newCapacity) {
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
      function clamp(value, min, max) {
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
            const index = rgba8888_to_rgba4444(r, g, b, a);
            let bin = index in bins ? bins[index] : bins[index] = create_bin();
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
            const index = rgb888_to_rgb444(r, g, b);
            let bin = index in bins ? bins[index] : bins[index] = create_bin();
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
            const index = rgb888_to_rgb565(r, g, b);
            let bin = index in bins ? bins[index] : bins[index] = create_bin();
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
          let r = clamp(Math.round(bins[i].rc), 0, 255);
          let g = clamp(Math.round(bins[i].gc), 0, 255);
          let b = clamp(Math.round(bins[i].bc), 0, 255);
          let a = 255;
          if (hasAlpha) {
            a = clamp(Math.round(bins[i].ac), 0, 255);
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
        const index = new Uint8Array(length3);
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
            index[i] = idx;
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
            index[i] = idx;
          }
        }
        return index;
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
          const dist2 = distanceFn(pixel, paletteColor);
          if (dist2 < minDist) {
            minDist = dist2;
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
          const dist2 = distanceFn(pixel, paletteColor);
          if (dist2 < minDist) {
            minDist = dist2;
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
          writeFrame(index, width, height, opts = {}) {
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
            encodePixels(stream, index, width, height, colorDepth, accum, htab, codetab);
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
        const fields2 = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
        const backgroundColorIndex = 0;
        const pixelAspectRatio = 0;
        writeUInt16(stream, width);
        writeUInt16(stream, height);
        stream.writeBytes([fields2, backgroundColorIndex, pixelAspectRatio]);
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
      function encodePixels(stream, index, width, height, colorDepth = 8, accum, htab, codetab) {
        lzwEncode_default(width, height, index, colorDepth, stream, accum, htab, codetab);
      }
      function writeUInt16(stream, short) {
        stream.writeByte(short & 255);
        stream.writeByte(short >> 8 & 255);
      }
      function writeUTFBytes(stream, text) {
        for (var i = 0; i < text.length; i++) {
          stream.writeByte(text.charCodeAt(i));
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
    const axis = shoulder.clone().sub(anchor);
    const distance2 = axis.length();
    if (distance2 < 1e-5) return;
    axis.divideScalar(distance2);
    const miss = Math.max(Math.abs(distance2 - reach) - span, span - distance2 - reach);
    let release = Math.max(drift, miss) / 2;
    if (release >= 1) return;
    const along = Math.max(-span, Math.min(span, (span * span + distance2 * distance2 - reach * reach) / (2 * distance2)));
    const radial = grip.clone().addScaledVector(axis, -grip.dot(axis));
    const band = Math.min(span, reach) / 8;
    const radiusSq = radial.lengthSq();
    if (radiusSq < band * band) {
      const bias = band * (1 - radiusSq / (band * band)) ** 2;
      radial.y -= bias * axis.z * axis.z;
      radial.z -= bias;
      radial.addScaledVector(axis, -radial.dot(axis));
      release = Math.max(release, 1 - 4 * radial.length() / band);
      if (release >= 1) return new THREE.Matrix4();
    }
    const fitted = radial.setLength(Math.sqrt(span * span - along * along)).addScaledVector(axis, along);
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
  function solveShoulder(matrix, side, palmX, support = false) {
    const shoulder = standingShoulder(side);
    const palm = new THREE.Vector3(palmX, 8, 0);
    const target = palm.clone().applyMatrix4(matrix);
    const x = new THREE.Vector3().setFromMatrixColumn(matrix, 0).normalize();
    const z = new THREE.Vector3().crossVectors(x, new THREE.Vector3().setFromMatrixColumn(matrix, 1)).normalize();
    if (!z.lengthSq()) return null;
    const rotation = new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z);
    const direction = target.clone().sub(shoulder);
    if (support) {
      const inward = side === "right" ? -direction.x : direction.x;
      direction.z = Math.min(direction.z, -Math.max(0, inward, 2 - Math.abs(direction.y)));
    }
    const from = palm.clone().transformDirection(rotation);
    if (direction.lengthSq() > 1e-10) {
      rotation.premultiply(new THREE.Matrix4().makeRotationFromQuaternion(swingTo(from, direction.normalize())));
    }
    matrix.copy(rotation).setPosition(shoulder);
    return palm.applyMatrix4(matrix).sub(target);
  }
  function addMannequin(scene, owned, arms, slim) {
    function block(name, size2, position, color2) {
      const geometry = new THREE.BoxGeometry(...size2);
      const material = new THREE.MeshLambertMaterial({ color: color2 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = name;
      mesh.position.set(...position);
      scene.add(mesh);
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

  // desktop/first-person.js
  var mappingKey = "blockbench_new_first_person";
  var units = 16;
  var sides = ["right", "left"];
  function vector(v, label3) {
    if (!Array.isArray(v) || v.length !== 3 || !v.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e6)) throw Error(`${label3} \u9700\u4E3A\u4E09\u4E2A\u6709\u9650\u6570 [x,y,z]\uFF0C\u5404\u8F74\u7EDD\u5BF9\u503C\u4E0D\u8D85\u8FC7 1000000`);
    return [...v];
  }
  function fields(input, keys) {
    if (!input || typeof input !== "object" || Array.isArray(input)) throw Error("\u624B\u81C2\u6620\u5C04\u53C2\u6570\u9700\u4E3A\u5BF9\u8C61");
    for (const key of Object.keys(input)) if (!keys.includes(key)) throw Error(`\u624B\u81C2\u6620\u5C04\u672A\u77E5\u5B57\u6BB5 ${key}`);
  }
  function pose(position, degrees) {
    const angles2 = degrees.map((n) => n * Math.PI / 180);
    return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...angles2, "ZYX")).setPosition(...position);
  }
  function armBinding(side, input, project) {
    const arm = typeof input === "string" ? { bone: input } : input;
    fields(arm, ["bone", "grip", "rotation"]);
    const matches = project.groups.filter((g) => g.name === arm.bone || g.uuid === arm.bone);
    if (!arm.bone || matches.length !== 1) throw Error(`${side} \u9AA8\u9ABC\u7F3A\u5931\u6216\u91CD\u540D\uFF0C\u8BF7\u6309\u552F\u4E00\u9AA8\u540D\u6216 UUID \u91CD\u65B0\u7ED1\u5B9A`);
    const group = matches[0];
    if (!/^[-a-zA-Z0-9_.]{1,128}$/.test(group.name) || project.groups.some((g) => g !== group && g.name === group.name)) throw Error(`${side} \u9700\u8981\u552F\u4E00 GeckoLib \u9AA8\u540D\uFF08\u5B57\u6BCD\u3001\u6570\u5B57\u3001-_.\uFF09`);
    for (let g = group; g && g !== "root"; g = g.parent) if (g.export === false) throw Error(`${side} \u9AA8\u9ABC\u6216\u7236\u7EC4\u672A\u542F\u7528\u5BFC\u51FA`);
    const binding = { bone: group.uuid };
    let grip;
    if (arm.grip !== void 0) {
      binding.grip = vector(arm.grip, `${side}.grip`);
      binding.rotation = vector(arm.rotation ?? [0, 0, 0], `${side}.rotation`);
      grip = pose(binding.grip, binding.rotation);
    } else {
      if (arm.rotation !== void 0) throw Error(`${side}.rotation \u9700\u914D\u5408 grip \u4F7F\u7528`);
      const cubes = project.elements.filter((e) => e.parent === group && e.type === "cube");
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
    const point2 = new THREE.Vector3().setFromMatrixPosition(grip);
    for (let g = group; g && g !== "root"; g = g.parent) {
      const parent = g.parent?.origin ?? [0, 0, 0];
      const offset = g.origin.map((v, i) => v - parent[i]);
      point2.applyMatrix4(pose(offset, g.rotation ?? [0, 0, 0]));
    }
    return point2;
  }
  function correction(adjust) {
    fields(adjust, ["offset", "rotation", "scale"]);
    if (!Object.keys(adjust).length) return;
    const offset = vector(adjust.offset ?? [0, 0, 0], "adjust.offset");
    const rotation = vector(adjust.rotation ?? [0, 0, 0], "adjust.rotation");
    const scale2 = adjust.scale ?? 1;
    if (!Number.isFinite(scale2) || scale2 < 0.01 || scale2 > 100) throw Error("adjust.scale \u9700\u4E3A 0.01\u2013100 \u7684\u7B49\u6BD4\u7F29\u653E");
    return { offset, rotation, scale: scale2 };
  }
  function correctionMatrix({ offset, rotation, scale: scale2 }) {
    return pose(offset, rotation).scale(new THREE.Vector3().setScalar(scale2));
  }
  function adjusted(input, third, adjust) {
    if (!input) throw Error("\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04");
    const key = third ? "thirdAdjust" : "firstAdjust";
    fields(adjust, ["offset", "rotation", "scale"]);
    const result = { ...input };
    if (Object.keys(adjust).length) result[key] = { ...input[key], ...adjust };
    else delete result[key];
    return result;
  }
  function resolveMapping(project = Project, input = project[mappingKey]) {
    if (project.format.id !== "geckolib_model") throw Error("\u624B\u81C2\u6620\u5C04\u9700\u8981 geckolib_model \u5DE5\u7A0B");
    if (!input) throw Error('\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04\uFF0C\u7528 bb_catalog(name="first_person") \u6216 bb_catalog(name="third_person") \u67E5\u770B\u53C2\u6570');
    fields(input, [...sides, "eye", "rotation", "fov", "aspect", "slim", "sleeves", "primary", "firstAdjust", "thirdAdjust"]);
    const { eye = [0, 8, 16], rotation = [0, 0, 0], fov = 70, aspect = 16 / 9, slim = false, sleeves = true } = input;
    if (!Number.isFinite(fov) || fov < 1 || fov > 175) throw Error("\u5782\u76F4 fov \u9700\u4E3A 1\u2013175 \u5EA6");
    if (!Number.isFinite(aspect) || aspect < 0.25 || aspect > 4) throw Error("aspect \u9700\u4E3A 0.25\u20134 \u7684\u5BBD\u9AD8\u6BD4");
    if (typeof slim !== "boolean" || typeof sleeves !== "boolean") throw Error("slim \u548C sleeves \u9700\u4E3A\u5E03\u5C14\u503C");
    const arms = sides.filter((side) => input[side] !== void 0).map((side) => armBinding(side, input[side], project));
    if (!arms.length || new Set(arms.map((a) => a.group)).size !== arms.length) throw Error("\u8BF7\u7ED1\u5B9A right \u6216 left\uFF0C\u5DE6\u53F3\u81C2\u4E0D\u80FD\u5171\u7528\u540C\u4E00\u9AA8\u9ABC");
    const primary = input.primary ?? arms[0].side;
    if (!arms.some((a) => a.side === primary)) throw Error("primary \u9700\u4E3A\u5DF2\u7ED1\u5B9A\u7684\u7269\u7406\u4FA7 right \u6216 left");
    const config = { eye: vector(eye, "eye"), rotation: vector(rotation, "rotation"), fov, aspect, slim, sleeves, primary };
    for (const arm of arms) config[arm.side] = arm.binding;
    const view = pose(config.eye, config.rotation).invert();
    for (const key of ["firstAdjust", "thirdAdjust"]) if (input[key] !== void 0) {
      const values = correction(input[key]);
      if (values) config[key] = values;
    }
    const bindSpan = arms.length === 2 ? bindPoint(arms[0]).distanceTo(bindPoint(arms[1])) : void 0;
    return { config, arms, view, project, bindSpan };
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
  function mappingInfo(mapping, third = false) {
    const { config, arms, project } = mapping;
    const info2 = { ...config };
    for (const { side, group, binding, grip } of arms) {
      info2[side] = { ...binding, bone: group.name, pivotToGrip: grip.toArray().map((v) => +v.toFixed(6)) };
    }
    if (third) {
      if (project.model_3d && arms.every((a) => a.group.mesh)) {
        const pose2 = mappedPose(mapping, true);
        info2.thirdPerson = pose2.reference(pose2.sync());
      } else info2.thirdPerson = { unavailable: "\u5F53\u524D\u9AA8\u67B6\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5728\u6A21\u578B\u52A0\u8F7D\u540E\u91CD\u67E5" };
    }
    return JSON.stringify(info2);
  }
  function changeMapping(op, input, third = false) {
    if (op !== "bind" && op !== "clear" && op !== "calibrate") throw Error("op \u53EF\u9009 bind\u3001clear\u3001show\u3001code\u3001preview\u3001calibrate");
    const label3 = third ? "\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0";
    if (op === "calibrate") {
      fields(input, ["adjust"]);
      if (!Project[mappingKey]) throw Error("\u5C1A\u672A\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04");
      if (input.adjust === void 0) throw Error("calibrate \u9700\u4F20 adjust\uFF0C\u91CD\u7F6E\u4EC5\u4F20 adjust:{}");
      input = adjusted(Project[mappingKey], third, input.adjust);
    }
    if (op === "clear") fields(input, []);
    const mapping = op === "clear" ? null : resolveMapping(Project, input);
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit({ [mappingKey]: true });
    try {
      if (mapping) Project[mappingKey] = mapping.config;
      else delete Project[mappingKey];
      Undo.finishEdit(op === "calibrate" ? `\u6821\u51C6${label3}\u6301\u7269` : mapping ? "\u7ED1\u5B9A\u624B\u81C2\u6620\u5C04" : "\u89E3\u9664\u624B\u81C2\u6620\u5C04");
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
    if (op === "calibrate") return { text: `\u5DF2${input[third ? "thirdAdjust" : "firstAdjust"] ? "\u6821\u51C6" : "\u91CD\u7F6E"}${label3}\uFF0C\u53E6\u4E00\u89C6\u89D2\u4E0E\u5173\u952E\u5E27\u4E0D\u53D8\u3002\u8BF7\u91CD\u65B0\u751F\u6210\u63A5\u5165\u4EE3\u7801\u3002
${mappingInfo(mapping)}`, firstPersonPreview: { thirdPerson: true, columns: 1 } };
    return mapping ? { text: `\u5DF2\u7ED1\u5B9A\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0 \xB7 ${mappingInfo(mapping)}
first_person \u6216 third_person \u7684 op:"code" \u8FD4\u56DE\u540C\u4E00\u4EFD\u63A5\u5165\u4EE3\u7801\u3002\u7B2C\u4E09\u4EBA\u79F0\u53E6\u9700\u6CE8\u518C\u73A9\u5BB6\u5C42\uFF0C\u67E5 bb_catalog(name="third_person")\u3002`, firstPersonPreview: { thirdPerson: true, columns: 1 } } : { text: "\u5DF2\u89E3\u9664\u624B\u81C2\u6620\u5C04" };
  }
  function mappedPose({ project, config, arms: bindings, view, bindSpan }, third) {
    const base = new THREE.Matrix4();
    const toEye = third ? new THREE.Matrix4().makeTranslation(0, headHeight, 0).multiply(view) : view;
    const toBlocks = new THREE.Matrix4().makeScale(1 / units, 1 / units, 1 / units);
    const adjust = third ? config.thirdAdjust : config.firstAdjust;
    const correction2 = adjust && correctionMatrix(adjust);
    const arms = bindings.map((arm) => ({ ...arm, local: armMatrix(arm, config.slim), matrix: new THREE.Matrix4(), visible: true }));
    if (third && arms[0].side !== config.primary) arms.reverse();
    const primary = arms.find((arm) => arm.side === config.primary);
    if (!third && adjust && adjust.scale !== 1) for (const arm of arms) {
      const x = armCenterX(arm, config.slim);
      arm.local.multiply(new THREE.Matrix4().makeTranslation(x, 8, 0)).scale(new THREE.Vector3().setScalar(1 / adjust.scale)).multiply(new THREE.Matrix4().makeTranslation(-x, -8, 0));
    }
    const anchor = new THREE.Vector3();
    const local = new THREE.Matrix4();
    function sync() {
      const root = project.model_3d;
      root.updateWorldMatrix(true, true);
      base.copy(root.matrixWorld).invert().premultiply(toEye);
      if (correction2) {
        if (!primary.group.mesh) throw Error("\u4E3B\u63E1\u70B9\u9AA8\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u7ED1\u5B9A");
        anchor.setFromMatrixPosition(primary.grip).applyMatrix4(primary.group.mesh.matrixWorld).applyMatrix4(base);
        local.makeTranslation(anchor.x, anchor.y, anchor.z).multiply(correction2);
        base.premultiply(local.multiply(new THREE.Matrix4().makeTranslation(-anchor.x, -anchor.y, -anchor.z)));
      }
      if (!third) base.premultiply(toBlocks);
      let gap;
      for (const arm of arms) {
        if (!arm.group.mesh || !project.groups.includes(arm.group)) throw Error(`${arm.side} \u624B\u81C2\u9AA8\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u7ED1\u5B9A`);
        arm.matrix.multiplyMatrices(base, arm.group.mesh.matrixWorld).multiply(arm.local);
        if (third) {
          const x = armCenterX(arm, config.slim);
          if (arm !== primary && primary.visible) alignGrips(base, primary, arm, x, bindSpan, adjust?.scale ?? 1);
          const delta = solveShoulder(arm.matrix, arm.side, x, arm !== primary);
          arm.visible = !!delta;
          if (delta && arm === primary) base.premultiply(local.makeTranslation(delta.x, delta.y, delta.z));
          else if (delta) gap = delta.length();
        }
      }
      return gap;
    }
    function reference(supportGapModelUnits) {
      const inverse = project.model_3d.matrixWorld.clone().invert();
      return {
        space: "\u7AD9\u59FF\u73A9\u5BB6\u811A\u5E95\u539F\u70B9 \xB7 \u5217\u4E3B\u5E8F\uFF0C\u5E73\u79FB\u4E3A\u683C \xB7 \u4EC5\u4F9B\u6BD4\u5BF9\uFF0C\u52FF\u5199\u6B7B\u4E3A\u52A8\u753B",
        itemRoot: blocks(base.clone().multiply(project.model_3d.matrixWorld)),
        arms: arms.map((a) => ({
          side: a.side,
          bone: a.group.name,
          sampledArm: blocks(inverse.clone().multiply(a.group.mesh.matrixWorld).multiply(a.local)),
          matrix: a.visible ? blocks(a.matrix) : null
        })),
        bindSpanModelUnits: bindSpan,
        supportGapModelUnits
      };
    }
    return { arms, base, sync, reference };
  }
  function createMappedScene(project, third, adjust) {
    const input = project[mappingKey];
    const mapping = resolveMapping(project, adjust === void 0 ? input : adjusted(input, third, adjust));
    const { slim, sleeves, fov, aspect } = mapping.config;
    const pose2 = mappedPose(mapping, third);
    const { arms } = pose2;
    const scene = new THREE.Scene();
    const camera = third ? new THREE.OrthographicCamera() : new THREE.PerspectiveCamera(fov, aspect, 0.05, 1024);
    const items = /* @__PURE__ */ new Map();
    const owned = [];
    if (third) addMannequin(scene, owned, arms, slim);
    for (const arm of arms) {
      const x = armCenterX(arm, slim);
      arm.model = new THREE.Group();
      arm.model.matrixAutoUpdate = false;
      scene.add(arm.model);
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
    scene.add(light, new THREE.HemisphereLight(15791871, 10201277, 1.1));
    function sync() {
      const gap = pose2.sync();
      for (const arm of arms) {
        arm.model.matrix.copy(arm.matrix);
        arm.model.visible = arm.visible;
        arm.model.matrixWorldNeedsUpdate = true;
      }
      const live = /* @__PURE__ */ new Set();
      for (const node of project.elements) {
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
          scene.add(copy);
        }
        copy.geometry = mesh.geometry;
        copy.material = mesh.material;
        copy.matrix.multiplyMatrices(pose2.base, mesh.matrixWorld);
        copy.matrixWorldNeedsUpdate = true;
      }
      for (const [node, mesh] of items) if (!live.has(node)) {
        scene.remove(mesh);
        items.delete(node);
      }
      return gap;
    }
    return { scene, camera, sync, reference: pose2.reference, dispose() {
      for (const resource of owned) resource.dispose();
    } };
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
\u5DF2\u6709\u7ED1\u5B9A\uFF1Abb_call(name="${name}",args:{op:"show"}) \u67E5\u9AA8\u540D\u3001\u8F74\u5230\u63E1\u70B9\u77E9\u9635\u3001\u955C\u5934\u4E0E firstAdjust/thirdAdjust\u3002\u63A5\u5165\u65F6\u5355\u72EC\u8C03\u7528 bb_call(name="${name}",args:${JSON.stringify({ op: "code", ...mappingTarget })})\uFF0C\u6362\u6210\u76EE\u6807\u7248\u672C\u3002show/code/preview \u53EA\u8BFB\uFF0C\u4E0D\u4F20 revision\u3002
\u53EA\u8C03\u672C\u89C6\u89D2\uFF1A\u5148 bb_call(name="${name}",args:{op:"preview",adjust:{scale:${name === "third_person" ? "0.75" : "1.2"}},${name === "third_person" ? "firstPerson" : "thirdPerson"}:true,animation_id:"\u52A8\u753B\u540D",times:[0]}) \u8BD5\u6446\u5BF9\u7167\uFF0C\u4E0D\u843D\u76D8\u3002\u6838\u5BF9\u63A5\u89E6\u548C\u590D\u4F4D\u540E\uFF0C\u540C\u540D\u8C03\u7528\u4F20\u6700\u65B0 revision\u3001args:{op:"calibrate",adjust:{scale:${name === "third_person" ? "0.75" : "1.2"}}}\u3002adjust \u53EF\u586B scale\uFF080.01\u2013100 \u7EDD\u5BF9\u500D\u7387\uFF09\u3001offset:[x,y,z]\u3001rotation:[x,y,z]\u3002\u53EA\u6539\u6240\u4F20\u5B57\u6BB5\uFF0Cadjust:{} \u91CD\u7F6E\u672C\u89C6\u89D2\u3002\u522B\u7528\u91CD\u7ED1\u6216\u6539\u5171\u7528\u8F68\u9053\u8865\u507F\u5355\u4E2A\u89C6\u89D2\u3002
\u6BCF\u5E27\u4EE5\u5F53\u524D primary \u63E1\u70B9\u4E3A\u4E2D\u5FC3\u7B49\u6BD4\u7F29\u653E\u7269\u54C1\u3001\u65CB\u8F6C\uFF08ZYX \u5EA6\uFF09\u518D\u504F\u79FB\uFF08\u6A21\u578B\u5355\u4F4D\uFF09\u3002\u771F\u624B\u4E0D\u968F\u7269\u54C1\u500D\u7387\u7F29\u653E\u3002\u521D\u59CB\u7ED1\u5B9A\u4E5F\u53EF\u7ED9 firstAdjust \u548C thirdAdjust\u3002\u6821\u51C6\u540E\u91CD\u65B0\u5BFC\u51FA\u4EE3\u7801\u3002
\u6620\u5C04\u89C6\u89D2\u4E0E rig:true \u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u7528\u76F8\u540C animation_id\u3001times \u5355\u72EC\u8C03\u7528 bb_render(rig:true)\uFF0C\u4E0D\u4F20 firstPerson\u3001thirdPerson\u3002
\u9ED8\u8BA4\u7248\u672C\u63A5\u5165\uFF1A\u6301\u7269\u65F6\u6700\u7EC8\u9009\u4E2D\u7684\u7269\u54C1\u6A21\u578B\uFF08\u542B overrides \u5206\u652F\uFF09\u987B\u542F\u7528\u81EA\u5B9A\u4E49\u6E32\u67D3\uFF0C\u5982 {"parent":"builtin/entity"}\u3002\u666E\u901A item/generated \u6216 item/handheld \u4F1A\u7ED5\u8FC7\u7B2C\u4E00\u4EBA\u79F0\u6E32\u67D3\u5668\uFF0C\u7B2C\u4E09\u4EBA\u79F0\u53EF\u80FD\u91CD\u590D\u7ED8\u5236\u3002
${details}
\u9ED8\u8BA4\u7EC4\u5408\u8F93\u51FA\u542B\u4E24\u4E2A\u89C6\u89D2\u7684\u5B8C\u6574 Java 21 \u7C7B\uFF0C\u4E5F\u53EF bb_export(codec:"${name}_java",path:"MappedItemRenderer.java")\u3002\u5176\u4ED6\u7EC4\u5408\u6309 code \u56DE\u4F20\u7684\u5DE5\u7A0B\u77E9\u9635\u548C\u4F2A\u4EE3\u7801\u9002\u914D\uFF0C\u522B\u7528\u9ED8\u8BA4\u7248\u672C\u5BFC\u51FA\u66FF\u4EE3\u3002\u9AA8\u540D\u3001\u63E1\u70B9\u3001\u955C\u5934\u6216\u7ED1\u5B9A\u8BBE\u7F6E\u53D8\u52A8\u540E\u91CD\u65B0\u751F\u6210\u3002
\u672A\u7ED1\u5B9A\u624D\u7528 bb_call(name="${name}",revision:\u6700\u65B0\u7248\u672C,args:{op:"bind",right:"arm_r",left:"arm_l",primary:"right",eye:[0,8,16],rotation:[0,0,0],fov:70,aspect:1.7777777777777777,slim:false,sleeves:true})\u3002\u5355\u624B\u53EA\u586B\u53C2\u4E0E\u4FA7\uFF0Cprimary \u9ED8\u8BA4\u53D6\u5DF2\u7ED1\u5B9A\u4FA7\uFF08\u53CC\u624B\u9ED8\u8BA4 right\uFF09\uFF0C\u6307\u7269\u7406\u4FA7\u800C\u975E\u4E3B\u526F\u624B\u69FD\u3002\u91CD\u7ED1\u6574\u7EC4\u66FF\u6362\uFF1B{op:"clear"} \u9700 revision\uFF0C\u89E3\u9664\u4E24\u89C6\u89D2\u3002
right/left \u586B\u552F\u4E00\u9AA8\u540D\u6216 UUID\uFF1B\u4E13\u7528\u9AA8\u76F4\u5C5E\u4E00\u4E2A 4\uFF08\u7EC6\u81C2 3\uFF09\xD712\xD74 \u65E0\u81A8\u80C0\u7070\u6A21\u76D2\uFF0C\u76D2\u5C40\u90E8 -Y \u6307\u5411\u624B\u638C\uFF0C\u81EA\u52A8\u53D6\u672B 4 \u5355\u4F4D\u4E2D\u5FC3\u3002\u975E\u6807\u51C6\u6446\u6CD5\u7528 {bone,grip:[x,y,z],rotation?:[x,y,z]}\uFF0C\u63E1\u70B9\u76F8\u5BF9\u9AA8\u8F74\uFF0C\u65CB\u8F6C\u4ECE\u81C2\u5C40\u90E8\u5230\u9AA8\u5C40\u90E8\u3002\u4FDD\u7559\u4EE3\u7406\u9AA8\u3001\u76D2\u548C\u8F68\u9053\uFF0C\u53EA\u8DF3\u8FC7\u5176\u76F4\u5C5E\u76D2\u7684\u7ED8\u5236\uFF0C\u7269\u54C1\u653E\u5B50\u9AA8\u6216\u72EC\u7ACB\u9AA8\u3002
eye \u662F\u6A21\u578B\u5750\u6807\uFF0816 \u5355\u4F4D/\u683C\uFF0C+X \u53F3\u3001+Y \u4E0A\u3001-Z \u524D\uFF09\uFF0Crotation \u4E3A ZYX \u6B27\u62C9\u89D2\uFF08\u5EA6\uFF09\u3002\u5782\u76F4 fov 1\u2013175\xB0\uFF0Caspect \u5BBD/\u9AD8 0.25\u20134\u3002bb_motion \u81EA\u52A8\u9644\u4E24\u89C6\u89D2\u53C2\u8003\u56FE\u3002`;
  }
  var mappingHelp = {
    first_person: guide("first_person", `\u7269\u54C1 createGeoRenderer \u4E2D\u63A5\u5165 MappedItemRenderer.provider(\u5B9E\u9645 GeoModel)\u3002\u751F\u6210\u7C7B\u5DF2\u62B5\u6D88\u5916\u5C42\u6301\u7269\u53D8\u6362\uFF0C\u4E0D\u518D\u53E0\u52A0\u5C55\u793A\u504F\u79FB\u3002bb_render(firstPerson:true) \u56FA\u5B9A\u955C\u5934\uFF0C\u7784\u51C6\u3001\u51FB\u53D1\u524D\u540E\u52A0\u5BC6 times \u67E5\u51C6\u661F\u3002\u4EE5\u76F8\u540C\u753B\u5E45\u3001\u81C2\u578B\u548C\u5DF2\u6C42\u503C\u9AA8\u59FF\u5BF9\u7167\u3002\u7B2C\u4E09\u4EBA\u79F0\u73A9\u5BB6\u5C42\u6CE8\u518C\u4E0E\u80A9\u8F74\u6821\u51C6\u67E5 bb_catalog(name="third_person")\u3002`),
    third_person: guide("third_person", `\u9ED8\u8BA4\u7EC4\u5408\u63A5\u5165\uFF1A\u7269\u54C1 createGeoRenderer \u4E2D\u8C03\u7528 consumer.accept(MappedItemRenderer.provider(\u5B9E\u9645 GeoModel))\uFF0C\u518D\u5728\u5BA2\u6237\u7AEF\u6A21\u7EC4\u6784\u9020\u9636\u6BB5\u8C03\u7528\u4E00\u6B21 MappedItemRenderer.installThirdPerson(modBus)\uFF0C\u4F20\u6A21\u7EC4\u4E8B\u4EF6\u603B\u7EBF\u3002\u53EA\u6CE8\u518C\u7269\u54C1\u6E32\u67D3\u5668\u4E0D\u4F1A\u542F\u7528\u73A9\u5BB6\u5C42\u3002\u6CBF\u7528\u539F\u63A7\u5236\u5668\uFF0C\u52FF\u91CD\u590D\u753B\u624B\u6216\u7269\u54C1\uFF0C\u52FF\u518D\u5957 translateToHand\u3001\u7269\u54C1\u5C55\u793A\u4F4D\u6216\u7B2C\u4E00\u4EBA\u79F0\u6295\u5F71\u3002
\u5BF9\u7167\uFF1Abb_render(thirdPerson:true,animation_id:"\u52A8\u753B\u540D",times:[0],views:{front:[0,0,-1],side:[1,0,0]})\u3002\u540C\u5E27\u540C\u81C2\u578B\u68C0\u67E5\u3002\u53CC\u624B\u540C\u63E1\u65F6\u9501\u5B9A primary \u638C\u5FC3\uFF0C\u518D\u7ED5\u4E3B\u638C\u5FAE\u8C03\u7269\u54C1\u671D\u5411\uFF0C\u4F7F\u53E6\u4E00\u63E1\u70B9\u4E5F\u843D\u5728\u539F\u957F\u76F4\u81C2\u7684\u53EF\u8FBE\u8303\u56F4\u3002\u539F\u9AA8\u59FF\u7684\u638C\u8DDD\u504F\u79BB\u7ED1\u5B9A\u638C\u8DDD bindSpanModelUnits \u65F6\u5E73\u6ED1\u89E3\u9664\u62DF\u5408\uFF0C\u504F\u5DEE\u8FBE 2 \u6A21\u578B\u5355\u4F4D\u540E\u7531\u64CD\u4F5C\u624B\u5355\u72EC\u8DDF\u968F\uFF1B\u53EA\u5728\u5E94\u63A5\u89E6\u65F6\u68C0\u67E5\u63E1\u70B9\u504F\u5DEE\u3002\u5355\u81C2\u4E0D\u63A5\u7BA1\u53E6\u4E00\u624B\u3002\u9ED8\u8BA4\u4EE3\u7801\u5728\u65C1\u89C2\u3001\u9690\u8EAB\u3001\u80F8\u7532\u69FD\u975E\u7A7A\u6216\u53CC\u81C2\u65F6\u53E6\u4E00\u624B\u6709\u7269\u54C1\u7684\u60C5\u51B5\u4E0B\u4E0D\u63A5\u7BA1\u3002
\u6821\u6B63\u5728\u80A9\u8F74\u89E3\u7B97\u524D\u751F\u6548\uFF0Coffset \u63A7\u5236\u4F38\u624B\u65B9\u5411\uFF0C\u4E0D\u80FD\u7A81\u7834\u81C2\u957F\u3002\u8F85\u52A9\u81C2\u9650\u5236\u5411\u540E\u6216\u7A7F\u8FC7\u8EAB\u4F53\u5185\u6536\uFF1B\u76EE\u6807\u4E0D\u53EF\u8FBE\u4ECD\u62A5\u539F\u59CB\u6B8B\u5DEE\u3002\u63E1\u70B9\u504F\u540E\u65F6\u5148\u68C0\u67E5\u7B2C\u4E09\u4EBA\u79F0\u6BD4\u4F8B\u3001\u65B9\u5411\u548C\u4F4D\u7F6E\u3002
show.thirdPerson \u53D6\u7F16\u8F91\u5668\u5F53\u524D\u59FF\u6001\uFF1B\u6307\u5B9A\u5E27\u7528 preview \u52A0 matrices:true\uFF08\u6700\u591A 3 \u5E27\uFF0C\u7701\u7565 adjust \u7528\u5DF2\u4FDD\u5B58\u914D\u7F6E\uFF09\u3002\u6309\u540C\u4E00\u52A8\u753B\u65F6\u523B\u5148\u6838\u5BF9 arms[].sampledArm \u4E0E\u6E38\u620F sampledArm \u7684\u8F93\u5165\u9AA8\u59FF\uFF0C\u518D\u6838\u5BF9 itemRoot \u4E0E solvePlayer \u540E\u7684 thirdRoot\u3001arms[].matrix \u4E0E primaryArm / supportArm\u3002\u77E9\u9635\u5217\u4E3B\u5E8F\uFF0C\u5E73\u79FB\u4E3A\u683C\u3002\u524D\u8005\u4E0D\u7B26\u67E5\u52A8\u753B\u6C42\u503C\u4E0E\u9AA8\u540D\uFF0C\u540E\u8005\u4E0D\u7B26\u67E5\u6821\u51C6\u3001\u80A9\u4F4D\u548C\u81C2\u578B\uFF1B\u90FD\u76F8\u7B26\u518D\u67E5\u7236\u6808\u548C\u91CD\u590D\u53D8\u6362\u3002\u52FF\u628A\u89C2\u5BDF\u7528\u7684 views \u6216\u67D0\u5E27\u77E9\u9635\u5199\u8FDB\u52A8\u753B\u3002`)
  };
  var mappingCodecs = Object.keys(mappingHelp).map((name) => `${name}_java`);

  // desktop/first-person-code.js
  function javaMatrix(values) {
    const rows = [0, 4, 8, 12].map((i) => values.slice(i, i + 4).map((n) => `${n}F`).join(", "));
    return `new Matrix4f(
                ${rows.join(",\n                ")})`;
  }
  function mappingCode({ config, arms, view, bindSpan }, options2 = {}) {
    const target = { ...mappingTarget };
    for (const [key, value] of Object.entries(options2)) {
      if (!Object.hasOwn(mappingTarget, key) || typeof value !== "string" || !/^[\w.+-]{1,64}$/.test(value)) throw Error(`\u76EE\u6807\u53C2\u6570 ${key} \u65E0\u6548\uFF0C\u8BF7\u7528 minecraft\u3001loader\u3001mappings\u3001geckolib \u7248\u672C\u6216\u6807\u8BC6\u5B57\u7B26\u4E32`);
      target[key] = value.toLowerCase();
    }
    const root = blocks(view);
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
\u77E9\u9635\u6309\u5217\u5B58\u50A8\uFF0C\u5217\u5411\u91CF\uFF0C\u5355\u4F4D\u683C\uFF1B+X \u53F3\u3001+Y \u4E0A\u3001-Z \u524D\u3002Geo \u6A21\u578B\u6309 Blockbench \u8F74\u5411\u89E3\u7801\u3002
view = ${JSON.stringify(root)}
arms = ${JSON.stringify(parts)}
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
  \u540C\u59FF\u6001\u7AD9\u59FF\u9A8C\u7B97\uFF1Athird_person \u7684 show.thirdPerson.itemRoot \u5BF9\u7167 root\uFF0Carms[].matrix \u5BF9\u7167 arm.pose\uFF0C\u5747\u4E0D\u542B P\u3002`;
    }
    const proxies = parts.map((p) => `"${p.name}".equals(bone.getName())`).join(" || ");
    const calls = parts.map((p) => `        drawArm(stack, buffers, light, player, renderer, ${p.side === "right"},
                thirdModel == null ? ${first ? "firstArm" : "sampledArm"}(model, ${p.side === "right"}, slim) : ${p.side === config.primary ? "primaryArm" : "supportArm"});`).join("\n");
    const sample = parts.map((p, i) => `        ${i === 0 && parts.length === 2 ? "if (right) " : ""}return sample(model, "${p.name}", slim ? ${javaMatrix(p.slim)} : ${javaMatrix(p.wide)});`).join("\n");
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
import software.bernie.geckolib.cache.object.BakedGeoModel;
import software.bernie.geckolib.cache.object.GeoBone;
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
 * \u540C\u4E00\u7AD9\u59FF\u548C\u9AA8\u59FF\u4E0B\uFF0C\u5728 solvePlayer \u672B\u5C3E\u5BF9\u7167 third_person \u7684 show\uFF1AthirdRoot \u5BF9\u5E94 thirdPerson.itemRoot\uFF0C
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
${sample}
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
  var rad = Math.PI / 180;
  function listConstraints(project = globalThis.Project) {
    const items = project?.[constraintKey] ?? [];
    if (!Array.isArray(items)) throw Error("\u5DE5\u7A0B\u9AA8\u9ABC\u7EA6\u675F\u6570\u636E\u5E94\u4E3A\u6570\u7EC4");
    return structuredClone(items);
  }
  function vector2(value, field, nullable = false) {
    if (!Array.isArray(value) || value.length !== 3 || ![...value].every((n) => Number.isFinite(n) || nullable && n === null)) {
      throw Error(`${field} \u9700\u4E3A\u4E09\u4E2A\u6709\u9650\u6570\u503C\u7684 XYZ \u6570\u7EC4${nullable ? "\uFF0C\u672A\u9650\u5236\u7684\u8F74\u53EF\u586B null" : ""}`);
    }
    return [...value];
  }
  function normalize(item, index, resolve3) {
    const label3 = `items[${index}]`;
    if (!types.includes(item?.type)) throw Error(`${label3}.type \u53EF\u9009 ${types.join("\u3001")}`);
    const { id, type, axes: axes5 = xyz, ratio = 1, offset = [0, 0, 0] } = item;
    const copy = type.startsWith("copy_");
    const keys = copy ? ["source", "ratio", "offset"] : ["min", "max"];
    for (const key of Object.keys(item)) if (!["id", "type", "bone", "axes", ...keys].includes(key)) throw Error(`${label3}.${key} \u4E0D\u9002\u7528\u4E8E ${type}`);
    if (typeof id !== "string" || !id) throw Error(`${label3}.id \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32`);
    if (typeof axes5 !== "string" || !/^[xyz]+$/.test(axes5) || new Set(axes5).size !== axes5.length) throw Error(`${label3}.axes \u9700\u4E3A xyz \u7684\u975E\u7A7A\u5B50\u96C6`);
    const bone = resolve3(item.bone, `${label3}.bone`);
    const rule = { id, type, bone: bone.uuid, axes: axes5 };
    if (copy) {
      const source = resolve3(item.source, `${label3}.source`);
      if (bone === source) throw Error(`${label3} \u4E0D\u80FD\u590D\u5236\u81EA\u8EAB`);
      if (!Number.isFinite(ratio)) throw Error(`${label3}.ratio \u9700\u4E3A\u6709\u9650\u6570\u503C`);
      Object.assign(rule, { source: source.uuid, ratio, offset: vector2(offset, `${label3}.offset`) });
    } else {
      for (const key of keys) if (item[key] !== void 0) rule[key] = vector2(item[key], `${label3}.${key}`, true);
      let bounded = false;
      for (const axis of axes5) {
        const i = xyz.indexOf(axis), min = rule.min?.[i], max = rule.max?.[i];
        if (min != null && max != null && min > max) throw Error(`${label3} \u7684 ${axis} \u8F74 min \u5927\u4E8E max`);
        if (min != null || max != null) bounded = true;
      }
      if (!bounded) throw Error(`${label3} \u6240\u9009\u8F74\u81F3\u5C11\u8981\u6709\u4E00\u4E2A min \u6216 max \u9650\u5236`);
    }
    return rule;
  }
  function plan(project, items = project?.[constraintKey] ?? [], edited = /* @__PURE__ */ new Set()) {
    const scope = /* @__PURE__ */ new Map(), ordered = [];
    if (!Array.isArray(items)) throw Error("\u5DE5\u7A0B\u9AA8\u9ABC\u7EA6\u675F\u6570\u636E\u5E94\u4E3A\u6570\u7EC4");
    if (!items.length) return { scope, ordered, rules: [] };
    const groups = project.groups ?? globalThis.Group?.all ?? [];
    const byId = new Map(groups.map((g) => [g.uuid, g]));
    if (byId.size !== groups.length) throw Error("\u5DE5\u7A0B\u542B\u91CD\u590D\u9AA8\u9ABC UUID");
    const ids = /* @__PURE__ */ new Set(), checked = /* @__PURE__ */ new Set(), nodes = /* @__PURE__ */ new Map();
    function checkHierarchy(bone) {
      const path2 = /* @__PURE__ */ new Set();
      for (let p = bone; p && p !== "root" && !checked.has(p); p = p.parent) {
        if (byId.get(p.uuid) !== p) throw Error(`\u9AA8\u9ABC\u300C${p.name}\u300D\u7684\u5C42\u7EA7\u4E0D\u5728\u5F53\u524D\u5DE5\u7A0B\u4E2D`);
        if (path2.has(p)) throw Error(`\u9AA8\u9ABC\u300C${p.name}\u300D\u7684\u7236\u5B50\u5C42\u7EA7\u5F62\u6210\u5FAA\u73AF`);
        path2.add(p);
      }
      for (const p of path2) checked.add(p);
    }
    const rules = items.map((item, index) => {
      const editing = edited.has(item?.id);
      const rule = normalize(item, index, (id, field) => {
        if (typeof id !== "string" || !id) throw Error(`${field} \u9700\u4E3A\u9AA8\u540D\u6216 UUID`);
        if (byId.has(id)) return byId.get(id);
        const matches = editing ? groups.filter((g) => g.name === id) : [];
        if (!matches.length) throw Error(`${field} \u627E\u4E0D\u5230\u9AA8\u9ABC\u300C${id}\u300D\uFF0C\u53EF\u7528\u7EA6\u675F id ${item.id} \u4FEE\u6539\u6216\u5220\u9664`);
        if (matches.length > 1) throw Error(`${field} \u9AA8\u9ABC\u300C${id}\u300D\u91CD\u540D\uFF0C\u8BF7\u7528 UUID`);
        return matches[0];
      });
      if (ids.has(rule.id)) throw Error(`\u7EA6\u675F id\u300C${rule.id}\u300D\u91CD\u590D`);
      ids.add(rule.id);
      const bone = byId.get(rule.bone);
      if (editing && bone.locked) throw Error(`\u53D7\u63A7\u9AA8\u9ABC\u300C${bone.name}\u300D\u5DF2\u9501\u5B9A`);
      checkHierarchy(bone);
      if (rule.source) checkHierarchy(byId.get(rule.source));
      if (!nodes.has(bone)) nodes.set(bone, { rotation: {}, position: {} });
      const node = nodes.get(bone);
      if (rule.type === "limit_position" && bone.parent && bone.parent !== "root" && !node.position.x) {
        const job = { bone, channel: "position", axes: xyz, copies: [], limits: [] };
        node.position = { x: job, y: job, z: job };
      }
      return rule;
    });
    for (const rule of rules) {
      const bone = byId.get(rule.bone);
      const channel = rule.type.endsWith("rotation") ? "rotation" : "position";
      for (const axis of rule.axes) {
        const i = xyz.indexOf(axis);
        if (!rule.source && rule.min?.[i] == null && rule.max?.[i] == null) continue;
        const job = nodes.get(bone)[channel][axis] ??= { bone, channel, axes: axis, copies: [], limits: [] };
        const bucket = rule.source ? job.copies : job.limits;
        if (bucket.some((other) => other.axis === axis)) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7684 ${rule.type} \u7EA6\u675F\u8F74\u91CD\u590D`);
        bucket.push({ rule, source: byId.get(rule.source), axis, i });
      }
    }
    const visiting = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set();
    function positionPath(bone, axis) {
      for (let p = bone; p && p !== "root"; p = p.parent) {
        const job = nodes.get(p)?.position[axis];
        if (!job) continue;
        visit(job);
        if (job.copies.some((copy) => copy.axis === axis)) return;
      }
    }
    function visit(job) {
      if (!job || done.has(job)) return;
      const { bone, channel, axes: axes5, copies } = job;
      if (visiting.has(job)) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7684\u7236\u5B50\u5C42\u7EA7\u4E0E\u7EA6\u675F\u5F62\u6210\u5FAA\u73AF\uFF08${channel}.${axes5}\uFF09`);
      visiting.add(job);
      for (const { rule, source, axis } of copies) {
        if (channel === "position") positionPath(bone.parent, axis);
        if (rule.ratio === 0) continue;
        if (channel === "position") positionPath(source, axis);
        else visit(nodes.get(source)?.rotation[axis]);
      }
      ordered.push(job);
      if (!scope.has(bone)) scope.set(bone, /* @__PURE__ */ new Set());
      scope.get(bone).add(channel);
      visiting.delete(job);
      done.add(job);
    }
    for (const channel of ["rotation", "position"]) {
      for (const node of nodes.values()) for (const job of Object.values(node[channel])) visit(job);
    }
    return { scope, ordered, rules };
  }
  function constraintScope(project = globalThis.Project) {
    return plan(project).scope;
  }
  function changeConstraints({ items = [], remove = [], ...extra } = {}) {
    const project = globalThis.Project;
    if (!project) throw Error("\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u5DE5\u7A0B");
    if (Object.keys(extra).length || !Array.isArray(items) || !Array.isArray(remove)) throw Error("\u8BF7\u4F7F\u7528 items \u4E0E remove \u6570\u7EC4\u7F16\u8F91\u7EA6\u675F");
    const current = listConstraints(project);
    if (!items.length && !remove.length) return { text: JSON.stringify(current) };
    if (project.format?.animation_mode === false) throw Error("\u5F53\u524D\u5DE5\u7A0B\u683C\u5F0F\u4E0D\u652F\u6301\u52A8\u753B");
    const map = new Map(current.map((rule) => [rule.id, rule]));
    for (const id of remove) if (!map.delete(id)) throw Error(`remove \u627E\u4E0D\u5230\u7EA6\u675F\u300C${id}\u300D`);
    const edited = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item?.id !== void 0 && !map.has(item.id)) throw Error(`\u627E\u4E0D\u5230\u7EA6\u675F\u300C${item.id}\u300D\uFF0C\u65B0\u589E\u8BF7\u7701\u7565 id`);
      const id = item?.id ?? (typeof guid === "function" ? guid() : crypto.randomUUID());
      if (edited.has(id)) throw Error(`\u91CD\u590D\u4FEE\u6539\u7EA6\u675F\u300C${id}\u300D`);
      edited.add(id);
      map.set(id, { ...item, id });
    }
    const { rules } = plan(project, [...map.values()], edited);
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit({ [constraintKey]: true });
    try {
      if (rules.length) project[constraintKey] = rules;
      else delete project[constraintKey];
      Undo.finishEdit("\u9AA8\u9ABC\u7EA6\u675F");
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
    if (globalThis.Modes?.animate) Animator.preview();
    return { text: JSON.stringify(rules) };
  }
  function modelPosition(mesh, root) {
    const pos = mesh.getWorldPosition(mesh.position.clone());
    return root ? root.worldToLocal(pos) : pos;
  }
  function solve({ bone, channel, copies, limits }, root) {
    const mesh = bone.mesh;
    const current = mesh[channel], rest = mesh["fix_" + channel];
    const unit2 = channel === "rotation" ? rad : 1;
    let position;
    for (const { rule, source, axis, i } of copies) {
      if (rule.ratio && !source.mesh) throw Error(`\u9A71\u52A8\u9AA8\u300C${source.name}\u300D\u5C1A\u672A\u5C31\u7EEA`);
      if (channel === "position") {
        position ??= modelPosition(mesh, root);
        const from = rule.ratio ? modelPosition(source.mesh, root)[axis] : 0;
        position[axis] = from * rule.ratio + rule.offset[i];
      } else {
        const delta = rule.ratio ? source.mesh.rotation[axis] - source.mesh.fix_rotation[axis] : 0;
        current[axis] = rest[axis] + delta * rule.ratio + rule.offset[i] * rad;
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
    for (const { rule, axis, i } of limits) {
      const low = rest[axis] + (rule.min?.[i] ?? -Infinity) * unit2;
      const high = rest[axis] + (rule.max?.[i] ?? Infinity) * unit2;
      current[axis] = Math.min(high, Math.max(low, current[axis]));
    }
    if (![...xyz].every((axis) => Number.isFinite(mesh.position[axis]) && Number.isFinite(mesh.rotation[axis]))) throw Error(`\u9AA8\u9ABC\u300C${bone.name}\u300D\u7EA6\u675F\u7ED3\u679C\u6EA2\u51FA`);
    mesh.updateWorldMatrix(true, false);
  }
  function applyConstraints(project = globalThis.Project) {
    const { scope, ordered } = plan(project);
    const before = /* @__PURE__ */ new Map();
    try {
      for (const node of ordered) {
        const mesh = node.bone.mesh;
        if (!mesh) throw Error(`\u9AA8\u9ABC\u300C${node.bone.name}\u300D\u5C1A\u672A\u5C31\u7EEA`);
        if (!before.has(mesh)) before.set(mesh, [mesh.position.clone(), mesh.rotation.clone()]);
        solve(node, project.model_3d);
      }
    } catch (error) {
      for (const [mesh, [position, rotation]] of before) {
        mesh.position.copy(position);
        mesh.rotation.copy(rotation);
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
    const create = Blockbench.on("create_undo_save", ({ save, aspects }) => {
      if (aspects?.[constraintKey]) save[constraintKey] = listConstraints();
    });
    const load2 = Blockbench.on("load_undo_save", ({ save }) => {
      if (!Object.hasOwn(save, constraintKey) || !globalThis.Project) return;
      if (save[constraintKey]?.length) Project[constraintKey] = structuredClone(save[constraintKey]);
      else delete Project[constraintKey];
    });
    return () => {
      for (const handle of [load2, create, property]) handle?.delete();
    };
  }

  // desktop/rig-report.js
  var brief = (names) => names.slice(0, 4).join("\u3001") + (names.length > 4 ? ` \u7B49 ${names.length} \u6761` : "");
  function constraintLines(groups, rules, clip) {
    if (!rules.length) {
      if (!clip) return [];
      const keyed = groups.filter((g) => {
        const track = clip.animators[g.uuid];
        return track?.rotation?.length || track?.position?.length;
      });
      return keyed.length > 1 ? ['\u591A\u9AA8\u6253\u952E\uFF0C\u672A\u8BBE\u7EA6\u675F\u3002\u82E5\u6709\u6301\u7EED\u8DDF\u968F\u3001\u4F20\u52A8\u6216\u660E\u786E\u6D3B\u52A8\u8FB9\u754C\uFF0C\u4F18\u5148\u7528 bb_call(name="constraint") \u7ED1\u5B9A\uFF0C\u590D\u6838\u6781\u9650\u59FF\u6001\u3002'] : [];
    }
    const names = new Map(groups.map((g) => [g.uuid, g.name]));
    const labels = [], overlaps = [];
    for (const rule of rules) {
      if (!rule || !Object.hasOwn(constraintLabels, rule.type)) continue;
      const bone = names.get(rule.bone) ?? "\u7F3A\u5931\u9AA8\u9ABC";
      const axes5 = [...typeof rule.axes === "string" ? rule.axes : "xyz"].filter((axis) => {
        const i = "xyz".indexOf(axis);
        return rule.source || rule.min?.[i] != null || rule.max?.[i] != null;
      }).join("").toUpperCase();
      const axisLabel = `${bone} ${constraintLabels[rule.type]} ${axes5}`;
      const source = rule.source && (names.get(rule.source) ?? "\u7F3A\u5931\u9A71\u52A8\u9AA8");
      labels.push(source ? `${axisLabel}\u2190${source}\xD7${rule.ratio ?? 1}` : axisLabel);
      if (!source || !clip) continue;
      const rotation = rule.type === "copy_rotation";
      const keys = clip.animators[rule.bone]?.[rotation ? "rotation" : "position"];
      if (!keys?.length) continue;
      const shared = rotation ? [...axes5].filter((axis) => keys.some((k) => Number(k.get?.(axis.toLowerCase())) !== 0)).join("") : axes5;
      if (shared) overlaps.push(`${bone} ${rotation ? "\u5C40\u90E8\u65CB\u8F6C" : "\u6A21\u578B\u7A7A\u95F4\u4F4D\u7F6E"} ${shared}\u2190${source}`);
    }
    const lines = labels.length ? [`\u7EA6\u675F\uFF1A${brief(labels)}`] : [];
    if (overlaps.length) lines.push(`\u4ECE\u52A8\u901A\u9053\u4E5F\u6709\u952E\uFF1A${brief(overlaps)}\u3002\u590D\u5236\u8F74\u7531\u7EA6\u675F\u51B3\u5B9A\uFF0C\u68C0\u67E5\u91CD\u590D\u9A71\u52A8\uFF0C\u4FDD\u7559\u72EC\u7ACB\u8F74\u3002`);
    return lines;
  }
  function rotationChains(joints, clip, driven) {
    const rotates = (node) => node?.uuid && !driven.has(node.uuid) && clip.animators[node.uuid]?.rotation?.length;
    const segment = (a, b) => a?.origin && b?.origin && a.origin.some((n, i) => n !== b.origin[i]);
    const chains = [];
    for (const tip of joints) {
      const mid = tip.parent, base = mid?.parent;
      if (!rotates(base) || !rotates(mid) || !segment(base, mid) || !segment(mid, tip)) continue;
      chains.push({ base, mid, tip });
    }
    const inner = new Set(chains.map((c) => c.mid));
    return chains.filter((c) => !inner.has(c.tip)).map((c) => `${c.base.name}\u2192${c.mid.name}\u2192${c.tip.name}`);
  }
  function rigReport(project, clip) {
    const { groups = [], elements = [] } = project;
    const controls2 = elements.filter((n) => n.type === "null_object" && n.ik_target);
    const rules = Array.isArray(project[constraintKey]) ? project[constraintKey] : [];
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

  // desktop/router.js
  function formatOf(id) {
    if (!Object.hasOwn(Formats, id)) throw Error(`\u672A\u77E5\u683C\u5F0F ${id}\uFF0Cformat \u53EF\u9009 ${Object.keys(Formats).join("\u3001")}`);
    return Formats[id];
  }
  function snapshot() {
    if (Blockbench.hasFlag("compiling_bbmodel")) throw Error("\u5DE5\u7A0B\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    try {
      const model = Codecs.project.compile({ raw: true, bitmaps: true, absolute_paths: false, uuids: true });
      if (!model?.meta?.model_format) throw Error("\u5DE5\u7A0B\u5FEB\u7167\u7F3A\u5C11 meta.model_format");
      return JSON.stringify(model);
    } finally {
      Blockbench.removeFlag("compiling_bbmodel");
    }
  }
  function changedField(before, after) {
    if (before === after) return;
    function stripGroupState(nodes) {
      for (const node of nodes || []) {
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
  function load(model, uuid) {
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
    const project = Project;
    Codecs.project.parse(model, "");
    if (Project !== project) throw Error(`\u5BFC\u5165\u65F6\u6807\u7B7E\u5DF2\u5207\u6362\uFF0C\u7528 bb_list \u67E5\u627E ${project.uuid}`);
    Project.saved = false;
    return project;
  }
  function uvWarning(project) {
    const islands = [];
    for (const cube3 of project.elements) {
      if (cube3.type !== "cube") continue;
      for (const [side, face2] of Object.entries(cube3.faces)) {
        if (face2.texture === null || !face2.uv) continue;
        const [u, v, x, y] = face2.uv;
        if (u === x || v === y) continue;
        islands.push({ left: Math.min(u, x), right: Math.max(u, x), top: Math.min(v, y), bottom: Math.max(v, y), texture: face2.getTexture?.()?.uuid ?? face2.texture, label: `${cube3.name}.${side}` });
      }
    }
    islands.sort((a, b) => a.left - b.left);
    for (const [i, a] of islands.entries()) {
      for (let j = i + 1; j < islands.length && islands[j].left < a.right - 1e-8; j++) {
        const b = islands[j];
        if (a.texture === b.texture && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1e-8) {
          return `UV \u91CD\u53E0\u793A\u4F8B ${a.label} \u2194 ${b.label}\uFF0C\u72EC\u7ACB\u7ED8\u5236\u65F6\u7ED9\u4E24\u9762\u5206\u914D\u4E0D\u540C\u7684 uv \u533A\u57DF`;
        }
      }
    }
  }
  function inspect(project, { section = "summary", offset = 0, limit = 20, filter = "" } = {}) {
    if (section !== "summary") {
      const entries = [];
      const matches = (s) => s.toLowerCase().includes(filter.toLowerCase());
      const add3 = (name, line) => {
        if (matches(name)) entries.push(line);
      };
      if (section === "codecs") {
        if (project.format?.animation_codec?.compileFile) add3("animations", "animations \xB7 \u6E38\u620F\u52A8\u753B\uFF08GeckoLib/\u57FA\u5CA9\u5BFC\u51FA\u65F6\u81EA\u52A8\u70D8\u7119 IK \u4E0E\u7EA6\u675F\uFF09");
        if (project.format?.id === "geckolib_model") add3("gecko_geometry", "gecko_geometry \xB7 GeckoLib \u51E0\u4F55");
        if (project[mappingKey]) for (const id of mappingCodecs) add3(id, `${id} \xB7 \u540C\u4E00\u53CC\u89C6\u89D2\u7C7B \xB7 1.21.1 NeoForge Mojmap GeckoLib 4.8.4`);
        for (const [id, codec] of Object.entries(Codecs)) {
          if (codec.compile && (id === "project" || codec === project.format.codec || codec.export_action && Condition(codec.export_action.condition))) add3(id, id);
        }
      } else if (section === "animations") {
        for (const clip of project.animations || []) {
          const status = project.format.bone_rig ? ` \xB7 ${rigReport(project, clip).text}` : "";
          add3(clip.name, `${clip.name} ${clip.uuid} ${clip.length}s ${clip.loop}${status}`);
          for (const track of Object.values(clip.animators)) {
            for (const key of track.keyframes || []) {
              const label3 = `${clip.name}/${track.name}/${key.channel}`;
              const values = key.data_points.map((p) => [p.x, p.y, p.z].join(",")).join(" \u2192 ");
              add3(label3, `${label3} ${key.time}s ${values} ${key.easing || key.interpolation}`);
            }
          }
        }
      } else {
        for (const item of (section === "groups" ? project.groups : project.elements) || []) {
          const label3 = `${item.name} ${item.uuid}`;
          if (section === "uv") {
            if (item.type === "cube") {
              const faces = Object.entries(item.faces);
              const layout2 = faces.map(([side, f]) => `${side}=${f.uv}`).join(" ");
              const materials = faces.map(([side, f]) => `${side}=${f.getTexture?.()?.name ?? f.texture}${f.rotation ? "@" + f.rotation + "\xB0" : ""}`);
              add3(label3, `${label3} ${layout2} \xB7 ${item.box_uv ? "\u76D2\u5F0F" : "\u9010\u9762"} ${materials.join(" ")}`);
            }
          } else add3(label3, `${label3} parent=${item.parent?.name || "root"} pivot=${item.origin} rot=${item.rotation}` + (item.from ? ` ${item.from} \u2192 ${item.to}` : "") + (item.type === "cube" ? ` inflate=${item.inflate ?? 0}` : ""));
        }
      }
      const lines2 = [`${section} \xB7 \u5171 ${entries.length} \u6761\uFF0Coffset=${offset}`, ...entries.slice(offset, offset + limit)];
      if (section === "uv") {
        for (const t of project.textures ?? []) {
          const local = project.format.per_texture_uv_size;
          lines2.push(`${t.name} \u4F4D\u56FE ${t.width}\xD7${t.height}\uFF0C\u903B\u8F91 UV ${local ? t.uv_width : project.texture_width}\xD7${local ? t.uv_height : project.texture_height}`);
        }
        const warning = uvWarning(project);
        if (warning) lines2.push(warning);
      }
      return lines2.join("\n");
    }
    const names = (items) => items.slice(0, 24).map((x) => x.name).join(", ") + (items.length > 24 ? " \u2026" : "");
    const lines = [`${project.name} \xB7 ${project.format.id} \xB7 ${project.texture_width}\xD7${project.texture_height}`];
    if (project[mappingKey]) lines.push('\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0\u5171\u7528\u7ED1\u5B9A \xB7 first_person / third_person \u7684 op:"show" \u67E5\u914D\u7F6E\uFF0Cop:"code" \u53D6\u540C\u4E00\u4EFD\u4EE3\u7801\u3002\u73A9\u5BB6\u5C42\u63A5\u5165\u67E5 bb_catalog(name="third_person")');
    for (const [label3, items] of [["\u7EC4", project.groups], ["\u5143\u7D20", project.elements], ["\u8D34\u56FE", project.textures], ["\u52A8\u753B", project.animations]]) {
      if (items?.length) lines.push(`${label3} ${items.length} \xB7 ${names(items)}`);
    }
    if (project.format.bone_rig && project.format.animation_mode) lines.push(rigReport(project).text);
    return lines.join("\n");
  }
  function list(records) {
    const projects = ModelProject.all.map(({ uuid, name, format, elements, [mappingKey]: mapping }) => ({ uuid, name, format: format.id, count: elements.length, revision: records[uuid]?.version, ...mapping && format.id === "geckolib_model" && { firstPerson: true } }));
    const formats = Object.keys(Formats);
    const rows = projects.map((p) => `${p.uuid} ${p.name} (${p.format})${p.uuid === Project?.uuid ? " [\u5F53\u524D]" : ""}${p.firstPerson ? " [\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0]" : ""}`);
    const hidden = Boolean(globalThis.document?.hidden);
    return { projects, current: Project?.uuid ?? null, hidden, formats, text: `${rows.join("\n") || "\u6682\u65E0\u6253\u5F00\u7684\u5DE5\u7A0B"}
\u53EF\u7528\u683C\u5F0F ${formats.join(", ")}` };
  }
  function exportFile(codec = "project") {
    if (codec === "project") return snapshot();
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
  function createRouter({ fs, dir, handlers, debug = false }) {
    const previews = /* @__PURE__ */ new Map();
    let rendering;
    function cachePreview(receipt, { image, text }) {
      if (image?.length > 4 * 1024 * 1024) return;
      previews.set(receipt, { image, text });
      if (previews.size > 8) previews.delete(previews.keys().next().value);
    }
    async function preview(result, committed, { firstPerson, thirdPerson, rigPreview } = {}) {
      try {
        const options2 = rigPreview ?? (thirdPerson ? { thirdPerson: true, width: 512, height: 512 } : firstPerson ? { firstPerson: true, ...firstPerson } : { width: 512, height: 512, fitHeight: true, columns: 3, views: { front: [0, 0, -1], iso: [1, 0.65, -1], rear: [-1, 0.35, 1] } });
        const sheet = await handlers.render(options2);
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
    const recoverable = new Set(Object.keys(state.projects).filter((id) => !ModelProject.all.some((p) => p.uuid === id)));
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
    function unavailable(project) {
      return { project, closed: true, error: true, text: `\u5DE5\u7A0B ${project} \u5DF2\u5173\u95ED\uFF0C\u7528 bb_list \u67E5\u770B\u6253\u5F00\u7684\u6807\u7B7E` };
    }
    function checkDuplicate(model, source) {
      const name = projectName(model.name);
      const ids = new Set([...model.elements ?? [], ...model.groups ?? []].map((item) => item.uuid).filter(Boolean));
      const matches = ModelProject.all.filter((p) => source && (state.projects[p.uuid]?.source === source || p.save_path === source) || name && projectName(p.name) === name || p.elements?.some((item) => ids.has(item.uuid)) || p.groups?.some((item) => ids.has(item.uuid)));
      if (!matches.length) return;
      if (matches.length === 1) select2(matches[0].uuid, false);
      throw Error(`\u5339\u914D\u5230\u5DF2\u6709\u5DE5\u7A0B\uFF0C\u672A\u65B0\u5EFA\u6807\u7B7E\u3002\u7528 bb_attach \u7ED1\u5B9A\uFF1A${matches.map((p) => `${p.name} (${p.uuid})`).join("\u3001")}`);
    }
    function select2(id, recover = recoverable.has(id)) {
      let project = ModelProject.all.find((p) => p.uuid === id);
      if (!project && recover && Object.hasOwn(state.projects, id)) {
        const model = JSON.parse(state.projects[id].content);
        checkDuplicate(model, state.projects[id].source);
        project = load(model, id);
      }
      if (!project) throw Error(`\u5DE5\u7A0B ${id} \u672A\u6253\u5F00\uFF0C\u7528 bb_list \u67E5\u770B\u53EF\u7ED1\u5B9A\u7684 UUID`);
      recoverable.delete(id);
      if (Project !== project) project.select();
      if (Project !== project || project.selected === false || !ModelProject.all.includes(project)) throw Error(`\u65E0\u6CD5\u9009\u4E2D\u5DE5\u7A0B ${id}`);
      return project;
    }
    async function execute({ owner, id, op, args = {} }, write) {
      if (![owner, id].every((v) => typeof v === "string" && v.length)) throw Error("owner \u548C\u8BF7\u6C42 id \u9700\u4E3A\u975E\u7A7A\u5B57\u7B26\u4E32");
      if (op === "list") return list(state.projects);
      if (op === "catalog" && !args.project) return handlers.catalog(args);
      const opening = op === "create" || op === "load";
      const binding = opening || op === "attach";
      if (Project?.locked) throw Error(`\u5DE5\u7A0B ${Project.name} \u5DF2\u9501\u5B9A`);
      if (globalThis.Undo?.current_save) throw Error("\u7F16\u8F91\u8FDB\u884C\u4E2D\uFF0C\u5B8C\u6210\u540E\u91CD\u8BD5");
      if (op === "focus") {
        select2(args.project, false);
        return list(state.projects);
      }
      if (op === "preview") {
        const project3 = Project;
        if (!project3 || project3.uuid !== args.project || !ModelProject.all.includes(project3)) throw Error("\u5F53\u524D\u6807\u7B7E\u5DF2\u53D8\u5316");
        const result2 = { text: project3.name, project: project3.uuid };
        if (args.firstPerson && args.thirdPerson) throw Error("\u9762\u677F\u9884\u89C8\u6BCF\u6B21\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\u89C6\u89D2");
        if (project3.elements.length || args.firstPerson === true || args.thirdPerson === true) await preview(result2, false, { firstPerson: args.firstPerson === true, thirdPerson: args.thirdPerson === true });
        if (Project !== project3 || !ModelProject.all.includes(project3)) throw Error("\u5F53\u524D\u6807\u7B7E\u5DF2\u53D8\u5316");
        return result2;
      }
      const key = JSON.stringify([owner, id]);
      const receipt = state.receipts[key];
      if (receipt) {
        if (receipt.op !== op || args.project && args.project !== receipt.project) throw Error(`\u8BF7\u6C42 id ${id} \u5DF2\u7528\u4E8E ${receipt.op}\uFF0C\u5DE5\u7A0B ${receipt.project}`);
        const { op: _, hasPreview, firstPerson: firstPerson2, rigPreview: rigPreview2, ...result2 } = receipt;
        if (receipt.closed || !receipt.revision) return result2;
        if (!recoverable.has(receipt.project) && !ModelProject.all.some((p) => p.uuid === receipt.project)) return unavailable(receipt.project);
        const live = select2(receipt.project);
        if (opening) result2.opened = true;
        const record = state.projects[receipt.project];
        let current = record?.version === Number(receipt.revision);
        if (hasPreview) {
          const cached = previews.get(receipt);
          if (current && cached) {
            try {
              current = !globalThis.Undo?.current_save && !Project?.locked && changedField(record.content, snapshot()) === void 0;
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
      let project;
      const model = op === "load" ? JSON.parse(args.content) : void 0;
      if (opening) checkDuplicate(model ?? { name: args.name }, args.source);
      if (op === "create") {
        if (!args.name?.trim()) throw Error("bb_create.name \u9700\u8981\u975E\u7A7A\u5DE5\u7A0B\u540D");
        const before = Project;
        if (!newProject(formatOf(args.format ?? "free")) || !Project || Project === before) throw Error(`\u521B\u5EFA\u5DE5\u7A0B ${args.name} \u5931\u8D25\uFF08format=${args.format ?? "free"}\uFF09`);
        project = Project;
        project.name = args.name;
      } else if (op === "load") {
        project = load(model);
      } else {
        const projectId = args.project ?? state.active[owner];
        const record = Object.hasOwn(state.projects, projectId) && state.projects[projectId];
        if (!binding && !record?.owners?.includes(owner)) throw Error("\u5DE5\u7A0B\u672A\u7ED1\u5B9A\uFF0C\u5411 bb_attach \u4F20\u5165 project UUID");
        const resume = write && record && args.revision === String(record.version) && !args.shared;
        project = select2(projectId, resume || recoverable.has(projectId));
      }
      const uuid = project.uuid;
      const isOpen = () => Boolean(uuid) && project.uuid === uuid && ModelProject.all.includes(project);
      const isCurrent = () => Project === project && project.selected !== false && isOpen();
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
      let content = snapshot();
      const field = prior && changedField(prior.content, content);
      let version2 = prior?.version ?? 0;
      function advance(event, field2) {
        version2++;
        if (debug) console.debug("[blockbench_new] revision", { project: uuid, version: version2, event, field: field2, op, id, owner });
      }
      if (!prior) advance("bind");
      else if (field !== void 0) advance("external", field);
      let result;
      if (binding || op === "inspect") {
        result = { text: inspect(project, args) };
        if (op === "create" && args.plan) {
          try {
            result = await handlers.edit(args.plan);
          } catch (error) {
            result = { error: true, partial: true, text: `\u6279\u91CF\u5EFA\u6A21\u672A\u5B8C\u6210\uFF1A${error.message}
\u5DE5\u7A0B\u5DF2\u7ED1\u5B9A\uFF0C\u7528 bb_edit \u4FEE\u6B63` };
          }
          if (!isCurrent()) return interrupted();
          content = snapshot();
        }
      } else if (op === "export") {
        result = { text: `\u5DF2\u5BFC\u51FA ${project.name}`, file: exportFile(args.codec) };
        if (args.codec && args.codec !== "project") {
          const after = snapshot();
          const exported = changedField(content, after);
          if (exported !== void 0) advance("export", exported);
          content = after;
        }
      } else {
        if (!Object.hasOwn(handlers, op) || typeof handlers[op] !== "function") throw Error(`\u672A\u77E5\u64CD\u4F5C op=${op}`);
        if (write && (field !== void 0 || args.revision !== String(version2))) {
          const reason = args.revision == null ? "\u7F3A\u5C11 revision" : `\u7248\u672C\u51B2\u7A81\uFF08\u6536\u5230 ${args.revision}\uFF0C\u5F53\u524D ${version2}\uFF09`;
          return { error: true, project: uuid, revision: String(version2), text: `${reason}\uFF0C\u672A\u5199\u5165\u3002\u7528 bb_inspect \u67E5\u770B${field ? ` ${field} \u7684` : ""}\u6700\u65B0\u6539\u52A8` };
        }
        if (op === "call" && args.shared && write) {
          const uncertain = { op, project: uuid, revision: String(version2), error: true, text: `${args.name} \u7F3A\u5C11\u5B8C\u6210\u56DE\u6267\uFF0C\u5148\u6838\u5BF9\u7F16\u8F91\u5668\u548C\u8F93\u51FA\u6587\u4EF6` };
          commit({ ...state, receipts: { ...state.receipts, [key]: uncertain } });
        }
        if (op === "call" && args.name === "close_draft" && write) {
          const own = prior.createdBy === owner || Object.entries(state.receipts).some(([k, r]) => r.op === "create" && r.project === uuid && JSON.parse(k)[0] === owner);
          if (!args.shared) throw Error("close_draft \u9700 shared:true");
          if (args.args?.confirm !== uuid || args.args?.name !== project.name) throw Error("close_draft \u7684 args.name \u548C args.confirm \u9700\u4E0E\u5DE5\u7A0B\u540D\u548C UUID \u4E00\u81F4");
          if (project.save_path || !own || prior.owners.length !== 1) throw Error("close_draft \u4EC5\u9650\u81EA\u5DF1\u521B\u5EFA\u4E14\u72EC\u5360\u7684\u672A\u4FDD\u5B58\u8349\u7A3F");
          await project.close(true);
          if (ModelProject.all.includes(project)) throw Error(`\u8349\u7A3F ${project.name} \u4ECD\u5904\u4E8E\u6253\u5F00\u72B6\u6001`);
          const next = { ...state, projects: { ...state.projects }, active: { ...state.active }, receipts: { ...state.receipts } };
          delete next.projects[uuid];
          if (next.active[owner] === uuid) delete next.active[owner];
          remember(next, key, { op, project: uuid, closed: true, text: "\u8349\u7A3F\u5DF2\u5173\u95ED" });
          commit(next);
          return { closed: true, text: "\u8349\u7A3F\u5DF2\u5173\u95ED", project: uuid };
        }
        result = await handlers[op](args, owner);
        if (!isCurrent()) return interrupted();
        if (write && (!result.error || result.partial)) {
          content = snapshot();
          if (op !== "call") advance("write");
          else {
            const modified = changedField(prior.content, content);
            if (modified !== void 0) advance("native", modified);
          }
        }
      }
      const show = op === "edit" || op === "create" && args.plan || op === "call" && args.name === "curve" && args.args?.op === "create" && write;
      if (show && !result.error && project.elements?.length) {
        const warning = uvWarning(project);
        if (warning) result.text += `
${warning}`;
      }
      const firstPerson = result.firstPersonPreview;
      const rigPreview = result.rigPreview;
      delete result.firstPersonPreview;
      delete result.rigPreview;
      const autoPreview = (rigPreview || firstPerson || show && args.preview !== false && project.elements?.length) && !result.error && handlers.render;
      if (!isCurrent()) return interrupted();
      if (opening) {
        result.opened = true;
        result.text += `
\u5DF2\u6253\u5F00 ${project.name} \xB7 ${project.elements.length} \u4E2A\u5143\u7D20`;
      }
      if (binding && !result.error && !prior?.owners?.includes(owner)) {
        if (!args.plan?.curves?.length) result.text += '\n\u65B9\u76D2\u62DF\u5408\u53C2\u6570\uFF1Abb_catalog(name="curve")';
        if (project.format.bone_rig && project.format.animation_mode && !project[mappingKey]) {
          if (args.plan) result.text += `
${rigReport(project).text}`;
          result.text += '\n\u53EF\u52A8\u5B9E\u4F53\u548C\u673A\u6784\u5148\u8BBE groups.parent/origin\u3002\u6253\u952E\u524D\u7528 bb_call(name="constraint") \u67E5\u6539\u6301\u7EED\u8054\u52A8\u548C\u9650\u4F4D\uFF1B\u672B\u7AEF\u843D\u70B9\u7528 rig \u5EFA IK \u5E76\u7ED9 controller \u6253\u4F4D\u7F6E\u952E\u3002\u89C1 bb_help(topic="motion")\u3002';
        }
      }
      const response = { ...result, project: uuid, revision: String(version2) };
      if (binding || write || prior?.content !== content) {
        const owners = [.../* @__PURE__ */ new Set([...prior?.owners || [], owner])];
        const createdBy = op === "create" ? owner : prior?.createdBy;
        const source = op === "load" ? args.source : prior?.source;
        const next = { projects: { ...state.projects, [uuid]: { owners, version: version2, content, createdBy, source } }, receipts: { ...state.receipts }, active: { ...state.active } };
        if (binding) next.active[owner] = uuid;
        if (binding || write) {
          const hasPreview = !!(autoPreview || op === "call" && args.name === "batch" && response.image);
          remember(next, key, { op, hasPreview, text: response.text, project: uuid, revision: response.revision, opened: response.opened, error: response.error, partial: response.partial });
        }
        commit(next);
        const saved = next.receipts[key];
        if (autoPreview) {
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
      if (rendering && rendering.key === JSON.stringify([request.owner, request.id])) {
        const { op, project, response } = rendering;
        if (request.op !== op || request.args?.project && request.args.project !== project) {
          return Promise.resolve({ error: true, text: `\u8BF7\u6C42 id ${request.id} \u5DF2\u7528\u4E8E ${op}\uFF0C\u5DE5\u7A0B ${project}` });
        }
        if (!ModelProject.all.some((p) => p.uuid === project)) return Promise.resolve(unavailable(project));
        return Promise.resolve({ ...response, text: `${response.text}
\u7F16\u8F91\u5DF2\u63D0\u4EA4\uFF0C\u81EA\u52A8\u9884\u89C8\u4ECD\u5728\u751F\u6210\uFF0C\u53EF\u7528 bb_render \u53E6\u53D6\u753B\u9762\u3002` });
      }
      const work = serial.then(async () => {
        const previous = Project;
        const { op, args } = request;
        const curveQuery = args?.name === "curve" && ["fit", "sample"].includes(args.args?.op ?? "fit");
        const mappingQuery = Object.hasOwn(mappingHelp, args?.name) && ["show", "code", "preview"].includes(args.args?.op);
        const write = op === "edit" || op === "motion" || op === "call" && (args?.kind ?? "tool") === "tool" && !curveQuery && !mappingQuery;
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
  var version = "1.3.0";

  // desktop/curve-profile.js
  var import_polygon_clipping = __toESM(require_polygon_clipping_umd(), 1);

  // desktop/curve-path.js
  var EPS = 1e-8;
  var DEG = 180 / Math.PI;
  var axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  var sub = (a, b) => a.map((v, i) => v - b[i]);
  var shift = (a, b, t) => a.map((v, i) => v + b[i] * t);
  var mix = (a, b, t) => shift(a, sub(b, a), t);
  var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var length = (a) => Math.hypot(...a);
  var point = (a) => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite);
  function unit(a) {
    const size2 = length(a);
    if (!(size2 > EPS && Number.isFinite(size2))) throw Error(`\u8DEF\u5F84\u65B9\u5411\u5411\u91CF\u957F\u5EA6\u9700\u6709\u9650\u4E14 > ${EPS}\uFF1B\u5206\u5F00\u91CD\u5408\u7AEF\u70B9\u6216\u62C6\u5206\u6298\u8FD4\u6BB5`);
    return a.map((v) => v / size2);
  }
  function helix({ start, end, turns, radius: radius2, phase = 0 }, steps = Math.max(64, Math.ceil(Math.abs(turns) * 128))) {
    if (!point(start) || !point(end) || !Number.isFinite(turns) || !turns || Math.abs(turns) > 32 || !Number.isFinite(radius2) || radius2 <= 0 || !Number.isFinite(phase)) {
      throw Error("helix \u9700\u4E09\u7EF4\u8F74\u7AEF\u70B9 start/end\u3001radius > 0\u30010 < |turns| \u2264 32\uFF1Bphase \u4E3A\u6709\u9650\u5EA6\u6570");
    }
    const axis = unit(sub(end, start));
    const ref = Math.abs(axis[0]) > 0.99 ? axes[1] : axes[0];
    const u = unit(shift(ref, axis, -dot(ref, axis))), v = cross(axis, u);
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps, theta = (phase % 360 + turns * 360 * t) / DEG;
      return shift(shift(mix(start, end, t), u, radius2 * Math.cos(theta)), v, radius2 * Math.sin(theta));
    });
  }
  function path({ points: points2, interpolation: interpolation2 = "linear" }) {
    if (!Array.isArray(points2) || points2.length < 2 || points2.length > 64 || !points2.every(point)) {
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
      if (!point(p)) throw Error("\u8DEF\u5F84\u91C7\u6837\u51FA\u73B0\u975E\u6709\u9650\u5750\u6807\uFF1B\u7F29\u5C0F\u8F93\u5165\u5750\u6807\u6216 radius");
      if (!result.length || length(sub(p, result.at(-1))) > EPS) result.push(p);
    }
    if (result.length < 2) throw Error(`\u8DEF\u5F84\u81F3\u5C11\u9700 2 \u4E2A\u95F4\u8DDD > ${EPS} \u7684\u91C7\u6837\u70B9\uFF1B\u589E\u5927\u7AEF\u70B9\u95F4\u8DDD`);
    return result;
  }
  function fitHelix(spec) {
    const { width, endWidth = width, depth, turns, radius: radius2, tolerance, maxCubes } = spec;
    const taper = Math.abs(width - endWidth) * (depth === void 0 ? Math.SQRT2 : 1) / 4;
    const arc = Math.PI * Math.abs(turns);
    let count = 1, error;
    for (; count <= maxCubes; count++) {
      error = radius2 * (1 - Math.cos(Math.min(Math.PI, arc / count))) + taper / count;
      if (count === maxCubes || count >= Math.abs(turns) * 3 && error <= tolerance) break;
    }
    const points2 = helix(spec, count);
    return Array.from({ length: count }, (_, i) => {
      const w = width + (endWidth - width) * ((i + 0.5) / count);
      return { a: points2[i], b: points2[i + 1], error, w, h: depth ?? w };
    });
  }
  function simplify(samples, { width, endWidth = width, depth, tolerance, maxCubes }) {
    const arc = [0];
    for (let i = 1; i < samples.length; i++) arc.push(arc[i - 1] + length(sub(samples[i], samples[i - 1])));
    const widthAt = (i) => width + (endWidth - width) * (arc[i] / arc.at(-1));
    function measure2(lo, hi) {
      const a = samples[lo], b = samples[hi], delta = sub(b, a);
      const w = (widthAt(lo) + widthAt(hi)) / 2;
      let split = -1, peak = -1, balance = 1;
      for (let i = lo + 1; i < hi; i++) {
        const t = (arc[i] - arc[lo]) / (arc[hi] - arc[lo]);
        const distance2 = length(sub(samples[i], shift(a, delta, t)));
        if (distance2 > peak + EPS || Math.abs(distance2 - peak) <= EPS && Math.abs(t - 0.5) < balance) {
          peak = distance2;
          balance = Math.abs(t - 0.5);
          split = i;
        }
      }
      const taper = Math.abs(widthAt(lo) - widthAt(hi)) / 4 * (depth === void 0 ? Math.SQRT2 : 1);
      const error = Math.max(0, peak) + taper;
      const priority = length(delta) < EPS ? Infinity : error;
      return { a, b, lo, hi, split, error, priority, w, h: depth ?? w };
    }
    const parts = [measure2(0, samples.length - 1)];
    while (parts.length < maxCubes) {
      let worst = -1;
      for (let i = 0; i < parts.length; i++) {
        if (parts[i].split >= 0 && parts[i].priority > tolerance && (worst < 0 || parts[i].priority > parts[worst].priority)) worst = i;
      }
      if (worst < 0) break;
      const { lo, hi, split } = parts[worst];
      parts.splice(worst, 1, measure2(lo, split), measure2(split, hi));
    }
    for (let i = 1; i < parts.length; ) {
      const merged = measure2(parts[i - 1].lo, parts[i].hi);
      if (merged.priority <= tolerance) parts.splice(i - 1, 2, merged);
      else i++;
    }
    return parts;
  }
  function freeFrame(t, previous, plane2) {
    let n;
    if (previous && dot(previous.t, t) > -1 + EPS) {
      const sum = shift(previous.t, t, 1);
      n = unit(shift(previous.n, sum, -dot(previous.n, t) / (1 + dot(previous.t, t))));
    } else {
      const reference = plane2 ?? (Math.abs(t[2]) > 0.99 ? 1 : 2);
      n = unit(cross(axes[reference], t));
    }
    const b = cross(t, n), horizontal = Math.hypot(t[0], t[1]);
    const x = horizontal < EPS ? 0 : Math.atan2(n[2], b[2]);
    const y = Math.atan2(-t[2], horizontal);
    const z = horizontal < EPS ? Math.atan2(-n[0], n[1]) : Math.atan2(t[1], t[0]);
    return { n, binormal: b, rotation: [x, y, z].map((v) => v * DEG), order: [0, 1, 2] };
  }
  function limitedFrame(t, rotation, plane2) {
    const k = plane2 ?? [2, 1, 0].find((i2) => Math.abs(t[i2]) < EPS);
    const j = [0, 1, 2].sort((a, b) => Math.abs(t[b]) - Math.abs(t[a]))[0];
    if (k === void 0 || j === k) throw Error("\u8DEF\u5F84\u9700\u8981\u591A\u8F74\u65CB\u8F6C\uFF1B\u6539\u7528\u81EA\u7531\u65CB\u8F6C\u683C\u5F0F\u6216\u5C06\u8DEF\u5F84\u9650\u5236\u5728 xy\u3001xz \u6216 yz \u5E73\u9762");
    const i = 3 - k - j;
    const angle = Math.atan(t[i] / t[j]) * DEG * cross(axes[j], axes[i])[k];
    const legal = rotation === "none" ? 0 : Math.round(angle / 22.5) * 22.5;
    if (Math.abs(angle - legal) > 1e-6) throw Object.assign(Error(`\u8DEF\u5F84\u65CB\u8F6C ${angle.toFixed(3)}\xB0\uFF1B\u8C03\u6574\u63A7\u5236\u70B9\u4F7F\u7EBF\u6BB5${rotation === "none" ? "\u4E0E\u5750\u6807\u8F74\u5E73\u884C" : "\u4EC5\u7ED5\u5355\u8F74\u65CB\u8F6C 0\xB0\u3001\xB122.5\xB0 \u6216 \xB145\xB0"}`), { code: "PATH_ANGLE" });
    const angles2 = [0, 0, 0];
    angles2[k] = legal || 0;
    return { n: cross(axes[k], t), binormal: axes[k], rotation: angles2, order: [j, i, k] };
  }
  function join(left, right, tolerance, warnings, next) {
    const cosine = dot(left.t, right.t);
    if (cosine > 1 - Number.EPSILON) return;
    const sides2 = [["n", "w"], ["binormal", "h"]];
    for (const [axis, size2] of sides2) {
      const neighbors = next ? [left, next] : [left];
      const occupied = neighbors.flatMap((part) => sides2.filter(([other]) => Math.abs(dot(right[axis], part[other])) > 1 - 1e-10).map(([, dimension]) => part[dimension]));
      const relief2 = Math.min(0.011, right[size2] * 0.02, tolerance * 0.1);
      for (let i = 0; i < occupied.length && occupied.some((v) => Math.abs(right[size2] - v) < EPS); i++) {
        right[size2] -= relief2 * 2;
        right.error += relief2;
      }
    }
    if (cosine < -0.5) warnings.add("\u8DEF\u5F84\u8F6C\u89D2\u8D85\u8FC7 120\xB0\uFF0C\u68C0\u67E5\u63A5\u7F1D\u5C16\u89D2\u548C\u7A7F\u63D2");
    function overlap(part, adjacent) {
      const reach = (Math.abs(dot(part.n, adjacent.t)) * part.w + Math.abs(dot(part.binormal, adjacent.t)) * part.h) / 2;
      const ideal = reach / Math.max(EPS, 1 + cosine);
      if (ideal > part.size / 2) warnings.add("\u62D0\u89D2\u642D\u63A5\u4E0A\u9650\u4E3A\u6BB5\u957F\u7684\u4E00\u534A\uFF1B\u63A5\u7F1D\u5916\u9732\u65F6\u51CF\u5C0F\u622A\u9762\u6216\u52A0\u957F\u8BE5\u6BB5");
      return Math.min(part.size / 2, ideal * 0.95);
    }
    left.after = overlap(left, right);
    right.before = overlap(right, left);
  }
  function cube({ a, b, t, w, h, before, after, size: size2, rotation, order }) {
    const origin = shift(mix(a, b, 0.5), t, (after - before) / 2);
    const half = [];
    half[order[0]] = (size2 + before + after) / 2;
    half[order[1]] = w / 2;
    half[order[2]] = h / 2;
    const from = sub(origin, half), to = shift(origin, half, 1);
    if (!point(from) || !point(to) || from.some((v, i) => to[i] - v <= EPS)) throw Error(`\u8DEF\u5F84\u65B9\u76D2\u7684 from/to \u9700\u4E3A\u6709\u9650\u5750\u6807\uFF0C\u5404\u8F74 to - from > ${EPS}`);
    return { from, to, rotation, origin };
  }
  function fitPath(spec, { rotation }) {
    const { width, endWidth = width, depth = width, maxCubes, tolerance } = spec;
    if (![width, depth, tolerance].every((v) => Number.isFinite(v) && v > 0) || !Number.isFinite(endWidth) || endWidth < 0 || !Number.isInteger(maxCubes) || maxCubes < 1 || maxCubes > 128) {
      throw Error("width\u3001depth\u3001tolerance \u9700\u4E3A\u6B63\u6570\uFF0CendWidth \u2265 0\uFF0CmaxCubes \u4E3A 1\u2013128 \u7684\u6574\u6570");
    }
    if (!["free", "java", "none"].includes(rotation)) throw Error("\u8DEF\u5F84\u65CB\u8F6C\u9650\u5236 rotation \u53EF\u9009 free\u3001java \u6216 none");
    const samples = samplePath(spec), warnings = /* @__PURE__ */ new Set();
    const parts = spec.mode === "helix" ? fitHelix(spec) : simplify(samples, spec);
    if (spec.mode === "helix" && parts.length < Math.abs(spec.turns) * 3) warnings.add("\u87BA\u65CB\u6BCF\u5708\u4E0D\u8DB3 3 \u6BB5\uFF0C\u73AF\u7ED5\u5F62\u6001\u7F3A\u5931");
    const plane2 = [2, 1, 0].find((k) => samples.every((p) => Math.abs(p[k] - samples[0][k]) < EPS));
    for (const [i, part] of parts.entries()) {
      const delta = sub(part.b, part.a), t = unit(delta);
      const frame2 = rotation === "free" ? freeFrame(t, parts[i - 1], plane2) : limitedFrame(t, rotation, plane2);
      Object.assign(part, { t, size: length(delta), before: 0, after: 0 }, frame2);
      if (i) join(parts[i - 1], part, tolerance, warnings);
    }
    if (parts.length > 2 && length(sub(parts[0].a, parts.at(-1).b)) <= EPS) {
      join(parts.at(-1), parts[0], tolerance, warnings, parts[1]);
    }
    const error = Math.max(...parts.map((p) => p.error));
    if (error > tolerance + EPS) warnings.add(`\u8DEF\u5F84\u8D85\u51FA\u5BB9\u5DEE\uFF0C\u5DF2\u7528 ${parts.length}/${maxCubes} \u76D2\uFF1B\u68C0\u67E5\u5F2F\u6298\u548C\u5BBD\u5EA6\u53D8\u5316`);
    return { cubes: parts.map(cube), error, warnings: [...warnings], samples: samples.length };
  }

  // desktop/curve-profile.js
  /*! polygon-clipping | Copyright (c) 2018 Mike Fogel, 2016 Alexander Milevski
   * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
   * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
   */
  var EPS2 = 1e-7;
  var round = (v) => Math.round(v * 1e8) / 1e8;
  var mix2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  var cross2 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  var edges = (ring) => ring.map((a, i) => [a, ring[(i + 1) % ring.length]]);
  var area = (ring) => Math.abs(edges(ring).reduce((sum, [a, b]) => sum + cross2(ring[0], a, b), 0)) / 2;
  var totalArea = (polygons) => polygons.reduce((sum, [outer, ...holes]) => sum + area(outer) - holes.reduce((s, h) => s + area(h), 0), 0);
  function distance(p, a, b) {
    const x = b[0] - a[0], y = b[1] - a[1], d = x * x + y * y;
    const t = d ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / d)) : 0;
    return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y);
  }
  function simplify2(points2, tolerance) {
    const result = [points2[0]], stack = [[0, points2.length - 1]];
    while (stack.length) {
      const [a, b] = stack.pop();
      let max = tolerance, index;
      for (let i = a + 1; i < b; i++) {
        const d = distance(points2[i], points2[a], points2[b]);
        if (d > max) {
          max = d;
          index = i;
        }
      }
      if (index) stack.push([index, b], [a, index]);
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
  function profilePoints({ outline, upper, lower, interpolation: interpolation2 = "linear", tolerance }) {
    function rail(points3) {
      if (!Array.isArray(points3) || points3.length < 2 || points3.length > 64 || !points3.every((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) throw Error("\u4F20 outline \u6216\u540C\u65F6\u4F20 upper\u3001lower\uFF0C\u6BCF\u7EC4 2\u201364 \u4E2A\u6709\u9650\u4E8C\u7EF4\u70B9\uFF0C\u53CC\u8FB9\u540C\u5411\u6392\u5217");
      if (interpolation2 === "linear") return points3;
      const samples = samplePath({ mode: "path", points: points3.map((p) => [...p, 0]), interpolation: interpolation2 });
      return simplify2(samples.map((p) => p.slice(0, 2)), tolerance / 10);
    }
    if (outline && (upper || lower)) throw Error("profile \u53EA\u4F20 outline\uFF0C\u6216\u540C\u65F6\u4F20 upper\u3001lower");
    const points2 = outline ? rail(outline) : [...rail(upper), ...rail(lower).slice().reverse()];
    const ring = points2.filter((p, i) => dist(p, points2[(i + 1) % points2.length]) > EPS2).map((p) => p.map(round));
    if (ring.length < 3 || ring.length > 128) throw Error(`\u8F6E\u5ED3\u91C7\u6837\u53BB\u91CD\u540E\u6709 ${ring.length} \u4E2A\u9876\u70B9\uFF0C\u9700 3\u2013128 \u4E2A\uFF1B${ring.length < 3 ? "\u8865\u5145\u4E0D\u540C\u7684\u9876\u70B9" : "\u51CF\u5C11\u63A7\u5236\u70B9\u6216\u589E\u5927 tolerance"}`);
    const segments = edges(ring);
    for (const [i, [a, b]] of segments.entries()) {
      const next = ring[(i + 2) % ring.length];
      if (distance(next, a, b) < EPS2 || distance(a, b, next) < EPS2) throw Error(`\u8F6E\u5ED3\u5728\u91C7\u6837\u70B9 [${b}] \u6298\u8FD4\u6216\u91CD\u53E0\uFF1B\u8C03\u6574\u76F8\u90BB\u70B9\u987A\u5E8F`);
      for (let j = i + 2; j < ring.length; j++) {
        if (i === 0 && j === ring.length - 1) continue;
        const [c, d] = segments[j];
        if (cross2(a, b, c) * cross2(a, b, d) < 0 && cross2(c, d, a) * cross2(c, d, b) < 0 || Math.min(distance(a, c, d), distance(b, c, d), distance(c, a, b), distance(d, a, b)) < EPS2) throw Error(`\u8F6E\u5ED3\u81EA\u4EA4\u6216\u76F8\u5207\uFF1A\u91C7\u6837\u8FB9 [${a}]\u2192[${b}] \u4E0E [${c}]\u2192[${d}]\uFF1B\u8C03\u6574\u8FB9\u754C\u70B9\u987A\u5E8F`);
      }
    }
    if (area(ring) < EPS2) throw Error(`\u8F6E\u5ED3\u9762\u79EF\u9700 \u2265 ${EPS2}\uFF1B\u589E\u5927\u8F6E\u5ED3\u6216\u79FB\u5F00\u5171\u7EBF\u9876\u70B9`);
    return ring;
  }
  function angles(ring, rotation) {
    if (rotation === "none") return [0];
    if (rotation === "java") return [0, 45, 22.5, -22.5];
    const result = [0];
    const sorted = edges(ring).map(([a, b]) => ({ a, b, size: dist(a, b) })).sort((a, b) => b.size - a.size);
    for (const { a, b } of sorted) {
      const angle = round((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 225) % 90 - 45);
      if (result.every((v) => Math.abs(v - angle) > 0.05)) result.push(angle);
      if (result.length === 12) break;
    }
    return result;
  }
  function slabs(ring, tolerance) {
    const xs = [...new Set(ring.map((p) => round(p[0])))].sort((a, b) => a - b);
    const sides2 = edges(ring).filter(([a, b]) => a[0] !== b[0]);
    const bands = [];
    for (let i = 1; i < xs.length; i++) {
      const start = xs[i - 1], end = xs[i], mid = (start + end) / 2;
      if (end - start < EPS2) continue;
      const hits = sides2.filter(([a, b]) => a[0] > mid !== b[0] > mid).map(([a, b]) => {
        const slope = (b[1] - a[1]) / (b[0] - a[0]);
        return (x) => a[1] + (x - a[0]) * slope;
      }).sort((a, b) => a(mid) - b(mid));
      if (hits.length % 2) throw Error("\u8F6E\u5ED3\u6295\u5F71\u4E0E\u626B\u63CF\u7EBF\u7684\u4EA4\u70B9\u6570\u4E3A\u5947\u6570\uFF1B\u5408\u5E76\u76F8\u90BB\u7684\u8FC7\u8FD1\u9876\u70B9");
      const change2 = Math.max(0, ...hits.map((f) => Math.abs(f(end) - f(start))));
      const count = Math.max(1, Math.min(Math.ceil(Math.min(change2, end - start) / tolerance), Math.ceil(96 / xs.length)));
      for (let k = 0; k < count; k++) {
        const x = start + (end - start) * k / count, y = start + (end - start) * (k + 1) / count;
        const intervals = [];
        for (let j = 0; j < hits.length; j += 2) {
          const low = hits[j], high = hits[j + 1];
          const bound = (f, sign) => {
            const exact = Math.max(sign * f(x), sign * f(y));
            return sign * (exact - Math.min(tolerance * 0.55, Math.abs(f(x) - f(y)) * 0.5));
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
    return { angle, local: ([x, y]) => [round(c * x + s * y), round(c * y - s * x)], world: (x, y) => [round(c * x - s * y), round(c * y + s * x)] };
  }
  function candidates(ring, angle, tolerance) {
    const basis = frame(angle), bands = slabs(ring.map(basis.local), tolerance);
    const list3 = [];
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
          const pad = minimum - lo + hi - maximum > EPS2 ? Math.max(0, Math.min(tolerance * 0.8, (y - x) * 0.25) - (hi - lo)) / 2 : 0;
          list3.push({ basis, x, y, lo: lo - pad, hi: hi + pad, minimum, maximum, area: (y - x) * (hi - lo + 2 * pad) });
        }
        spans = next;
      }
    }
    return list3.sort((a, b) => b.area - a.area).slice(0, 600);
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
    const origin = [], half = [], rotation = [0, 0, 0];
    [origin[u], origin[v]] = r.basis.world((r.x + r.y) / 2, (r.lo + r.hi) / 2);
    origin[k] = offset;
    half[u] = (r.y - r.x) / 2;
    half[v] = (r.hi - r.lo) / 2;
    half[k] = depth / 2 - relief2 * r.level;
    rotation[k] = (k === 1 ? -1 : 1) * r.basis.angle || 0;
    return { origin, rotation, from: origin.map((x, i) => round(x - half[i])), to: origin.map((x, i) => round(x + half[i])) };
  }
  function discPoints({ center: [x, y], radius: radius2, sides: sides2, phase }) {
    return Array.from({ length: sides2 }, (_, i) => {
      const a = phase * Math.PI / 180 + (2 * i - 1) * Math.PI / sides2;
      return [round(x + radius2 * Math.cos(a)), round(y + radius2 * Math.sin(a))];
    });
  }
  function fitDisc(spec, { rotation }) {
    const { center, radius: radius2, sides: sides2, phase, maxCubes, depth } = spec;
    const count = sides2 === 4 ? 1 : sides2 / 2;
    const a = Math.PI / sides2, apothem = radius2 * Math.cos(a), half = radius2 * Math.sin(a);
    const relief2 = 0.011, inset = (count - 1) * relief2;
    if (maxCubes < count) throw Error(`sides=${sides2} \u7684\u5706\u76D8\u9700 maxCubes \u2265 ${count}\uFF0C\u5F53\u524D\u4E3A ${maxCubes}`);
    if (depth <= 2 * inset + EPS2) throw Error(`\u5706\u76D8\u539A\u5EA6\u4E0D\u8DB3\u4EE5\u9519\u5F00\u7AEF\u9762\uFF1Adepth=${depth}\uFF0C\u5EFA\u8BAE\u589E\u81F3 ${round(2 * inset + 1e-5)} \u6216\u66F4\u5927`);
    const cubes = Array.from({ length: count }, (_, i) => {
      const angle = phase + i * 360 / sides2, quarter = Math.round(angle / 90);
      const tilt = angle - quarter * 90;
      if (rotation === "none" && Math.abs(tilt) > EPS2 || rotation === "java" && Math.abs(tilt - Math.round(tilt / 22.5) * 22.5) > EPS2) {
        throw Error(`\u5706\u76D8\u65CB\u8F6C\u9650\u5236\uFF1A${rotation === "none" ? "sides=4\uFF0Cphase \u4E3A 90\xB0 \u7684\u500D\u6570" : "sides \u53EF\u9009 4\u30018\u300116\uFF0Cphase \u4E3A 22.5\xB0 \u7684\u500D\u6570"}\uFF1B\u4FDD\u7559\u5F53\u524D\u53C2\u6570\u9700\u81EA\u7531\u65CB\u8F6C`);
      }
      const basis = frame(rotation === "free" ? tilt : Math.round(tilt / 22.5) * 22.5);
      const [x, y] = basis.local(center), [u, v] = quarter % 2 ? [half, apothem] : [apothem, half];
      const level = Math.min(2 * i, 2 * (count - i) - 1);
      return cube2({ basis, x: x - u, y: x + u, lo: y - v, hi: y + v, level }, spec, relief2);
    });
    const metrics = { method: "diameters", corners: sides2, radialError: radius2 - apothem, gap: 0, notch: 0, outside: 0, missingArea: 0, extraArea: 0, islands: 1, holes: 0 };
    return { cubes, metrics, samples: sides2, error: inset, warnings: [] };
  }
  function witnesses(ring, tolerance) {
    const result = [];
    const perimeter = edges(ring).reduce((sum, [a, b]) => sum + dist(a, b), 0);
    for (const [a, b] of edges(ring)) {
      const n = Math.max(1, Math.ceil(dist(a, b) / Math.max(tolerance / 2, perimeter / 480)));
      for (let i = 0; i < n; i++) result.push(mix2(a, b, i / n));
    }
    return result;
  }
  function boxDistance({ x, y, lo, hi }, [a, b]) {
    return Math.hypot(Math.max(x - a, a - y, 0), Math.max(lo - b, b - hi, 0));
  }
  function measure(target, placed, points2, union, tolerance) {
    const missing = import_polygon_clipping.default.difference([target], union), extra = import_polygon_clipping.default.difference(union, [target]);
    let gap = 0, outside = 0, notch = 0, worst;
    const boundary = edges(target);
    for (const p of points2) gap = Math.max(gap, Math.min(...placed.map((r) => boxDistance(r, r.basis.local(p)))));
    for (const [ring] of union) for (const p of witnesses(ring, tolerance)) {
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
    return { gap, notch, outside, worst, missingArea: totalArea(missing), extraArea: totalArea(extra), islands: union.length, holes: union.reduce((n, p) => n + p.slice(1).filter((h) => area(h) > EPS2).length, 0) };
  }
  function fitRail(path2, rotation, margin) {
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
        for (const m of rotation === "free" ? [slope] : slope === 0 ? [0] : legal.map((k) => Math.sign(slope) * k)) {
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
  function railsOf(ring) {
    const range = (i) => Math.max(...ring.map((p) => p[i])) - Math.min(...ring.map((p) => p[i]));
    const swap = range(1) > range(0);
    const project = ([x, y]) => swap ? [y, x] : [x, y];
    const pts = ring.map(project), xs = pts.map((p) => p[0]);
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
    return { rails, project, swap };
  }
  function capTip(paths, rails, left, width) {
    const index = left ? 0 : -1, key = left ? "start" : "end", sign = left ? -1 : 1;
    const [x, y] = rails[0].at(index);
    if (Math.abs(rails[1].at(index)[1] - y) > EPS2) return;
    const [bottom, top] = paths.map((p) => p.at(index));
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
  function railBoxes({ rails, project, swap }, rotation, tolerance, margin, relief2, width, maxCubes) {
    const paths = rails.map((r) => fitRail(r, rotation, margin));
    if (paths.some((p) => !p) || paths[0].length + paths[1].length > maxCubes) return;
    capTip(paths, rails, true, width);
    capTip(paths, rails, false, width);
    const sides2 = paths.flat().map(({ m, b, start, end }) => [[start, m * start + b], [end, m * end + b]]);
    const placed = [];
    for (const [index, path2] of paths.entries()) for (const [j, { start, end, m, b, cap }] of path2.entries()) {
      const scale2 = Math.hypot(1, m), dir = index ? -1 : 1;
      const u = (x2) => x2 * scale2 + b * m / scale2;
      const v = b / scale2;
      const segments = sides2.map((pair3) => pair3.map(([x2, y2]) => [(x2 + m * y2) / scale2, dir * ((y2 - m * x2) / scale2 - v)]));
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
      if (!prev && m * dir > 0 || !next && m * dir < 0) depth = Math.min(depth, tolerance * 0.8 * scale2 / Math.abs(m));
      depth = Math.max(width, depth - relief2 * 2);
      let angle = Math.atan(m) * 180 / Math.PI;
      if (swap) angle = 90 - angle;
      while (angle > 45) angle -= 90;
      while (angle < -45) angle += 90;
      const basis = frame(rotation === "java" ? Math.round(angle / 22.5) * 22.5 : angle);
      const local = (a, h) => basis.local(project([(a - m * h) / scale2, (h + m * a) / scale2]));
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
    const bounds = (pts, k) => {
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
        const [x, y] = bounds(points2, 0), [lo, hi] = bounds(points2, 1);
        const axis = y - x > hi - lo ? 0 : 1;
        for (const fraction of [1, 0.5, 0.25, 0.75]) {
          const cut = axis ? lo + (hi - lo) * fraction : x + (y - x) * fraction;
          const sections = [[], []];
          for (const [a, b] of edges(points2)) {
            sections[Number(a[axis] > cut)].push(a);
            if (a[axis] > cut !== b[axis] > cut) {
              const p = mix2(a, b, (cut - a[axis]) / (b[axis] - a[axis]));
              sections[0].push(p);
              sections[1].push(p);
            }
          }
          for (const section of sections) {
            if (!section.length) continue;
            const [x2, y2] = bounds(section, 0), [lo2, hi2] = bounds(section, 1);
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
  function fitBands(ring, points2, { depth, tolerance, maxCubes }, rotation, relief2) {
    const options2 = angles(ring, rotation).flatMap((a) => candidates(ring, a, tolerance));
    if (!options2.length) throw Error(`\u8F6E\u5ED3\u5185\u65E0\u5019\u9009\u65B9\u76D2\uFF1B\u51CF\u5C0F tolerance\uFF08\u5F53\u524D ${tolerance}\uFF09\u6216\u52A0\u5BBD\u8F6E\u5ED3`);
    const remaining = new Set(points2.keys()), placed = [];
    const size2 = area(ring), weight = size2 / points2.length;
    const interior = [];
    const xs = ring.map((p) => p[0]), start = Math.min(...xs), step = (Math.max(...xs) - start) / 40;
    const sides2 = edges(ring);
    for (let i = 0; i < 40; i++) {
      const x = start + (i + 0.5) * step;
      const ys = sides2.filter(([a, b]) => a[0] > x !== b[0] > x).map(([a, b]) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])).sort((a, b) => a - b);
      for (let j = 0; j < ys.length; j += 2) {
        const count = Math.max(1, Math.min(40, Math.ceil(640 * step * (ys[j + 1] - ys[j]) / size2)));
        const h = (ys[j + 1] - ys[j]) / count;
        for (let k = 0; k < count; k++) interior.push({ point: [x, ys[j] + (k + 0.5) * h], weight: step * h });
      }
    }
    const projections = /* @__PURE__ */ new Map();
    for (const r of options2) {
      if (!projections.has(r.basis)) projections.set(r.basis, [...points2, ...interior.map((p) => p.point)].map(r.basis.local));
      r.hits = [];
      projections.get(r.basis).forEach(([a, b], i) => {
        const dx = Math.max(r.x - a, a - r.y, 0), dy = Math.max(r.lo - b, b - r.hi, 0);
        if (dx * dx + dy * dy <= (i < points2.length ? tolerance * tolerance * 0.81 : EPS2 * EPS2)) r.hits.push(i);
      });
    }
    let union = [], metrics;
    while (placed.length < maxCubes) {
      let best;
      const repair = metrics?.notch > tolerance ? metrics.worst : null;
      for (const r of options2) {
        if (r.used) continue;
        r.score = r.hits.reduce((n, i) => n + (i < points2.length ? remaining.has(i) ? weight : 0 : interior[i - points2.length].weight), 0);
        if (repair && !boxDistance(r, r.basis.local(repair))) r.score += size2;
      }
      options2.sort((a, b) => b.score - a.score || b.area - a.area);
      let tries = 0;
      for (const r of options2) {
        if (r.used) continue;
        if (r.score <= EPS2 || tries >= 32) break;
        const exact = { ...r, lo: r.minimum, hi: r.maximum };
        const inside = !repair && exact.hi - exact.lo >= Math.min(r.hi - r.lo, tolerance * 0.75) - EPS2 && r.hits.every((i) => !remaining.has(i) || boxDistance(exact, projections.get(r.basis)[i]) <= tolerance * 0.68);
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
      for (const i of remaining) if (boxDistance(rect, rect.basis.local(points2[i])) <= tolerance * 0.9) remaining.delete(i);
      for (const p of interior) if (p.weight && boxDistance(rect, rect.basis.local(p.point)) <= EPS2) p.weight = 0;
      if (!remaining.size || placed.length === maxCubes) {
        metrics = measure(ring, placed, points2, union, tolerance);
        if (metrics.notch <= tolerance + EPS2) break;
      }
    }
    if (!placed.length) throw Error(`\u8F6E\u5ED3\u672A\u80FD\u653E\u5165\u9996\u4E2A\u65B9\u76D2\uFF1B\u52A0\u5BBD\u8F6E\u5ED3\u6216\u51CF\u5C0F tolerance\uFF08\u5F53\u524D ${tolerance}\uFF09`);
    return { placed, union, metrics };
  }
  function finish({ placed, union, metrics }, ring, points2, relief2, spec, method) {
    const { tolerance } = spec;
    metrics ??= measure(ring, placed, points2, union, tolerance);
    const error = Math.max(metrics.gap, metrics.notch, metrics.outside, ...placed.map((r) => r.level * relief2));
    metrics.method = method;
    const visible3 = union[0][0].filter((p, i, a) => !i || dist(p, a[i - 1]) > EPS2);
    metrics.corners = simplify2(visible3, Math.min(tolerance / 10, 0.025)).length - 1;
    const warnings = [];
    if (error > tolerance + EPS2) warnings.push("\u8F6E\u5ED3\u8D85\u5DEE\uFF1A\u68C0\u67E5 metrics \u7684 gap\uFF08\u7F3A\u53E3\uFF09\u3001notch\uFF08\u5185\u51F9\uFF09\u3001outside\uFF08\u5916\u51F8\uFF09\u548C\u539A\u5EA6\u8BA9\u5C42");
    if (metrics.islands > 1 || metrics.holes) warnings.push("\u52A0\u5BBD\u8F6E\u5ED3\u7A84\u6BB5\u6216\u589E\u52A0\u62DF\u5408\u76D2\u6570\u4EE5\u8FDE\u901A\u3001\u8865\u5B54");
    return { cubes: placed.map((r) => cube2(r, spec, relief2)), error, metrics, warnings, samples: points2.length };
  }
  function fitProfile(spec, { rotation }) {
    const { depth, tolerance, maxCubes } = spec;
    const ring = profilePoints(spec), points2 = witnesses(ring, tolerance);
    const relief2 = Math.min(0.011, depth / 50, tolerance / 12);
    const best = finish(fitBands(ring, points2, spec, rotation, relief2), ring, points2, relief2, spec, "bands");
    if (rotation === "none" || best.metrics.missingArea + best.metrics.extraArea < EPS2 || best.metrics.corners <= 5 && !best.warnings.length) return best;
    const rails = railsOf(ring);
    if (!rails) return best;
    const width = tolerance * 0.82;
    for (const ratio of [0.82, 0.65, 0.94]) {
      const placed = railBoxes(rails, rotation, tolerance, tolerance * ratio, relief2, width, maxCubes);
      if (!placed) continue;
      let union = import_polygon_clipping.default.union(...placed.map((r) => [polygon(r)]));
      if (union.length !== 1) continue;
      union = fillHoles(placed, union, relief2, maxCubes, width);
      if (placed.some((r) => r.level * relief2 >= depth * 0.25)) continue;
      const fit = finish({ placed, union }, ring, points2, relief2, spec, "rails");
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
  function fitSphere(spec, { rotation }) {
    if (rotation !== "free") throw Error("sphere \u9700\u652F\u6301\u591A\u8F74\u81EA\u7531\u65CB\u8F6C\u7684\u683C\u5F0F\uFF0C\u4E14 axisOnly \u4E3A false \u6216\u7701\u7565");
    const { rows, scale: scale2, cap, half, bound } = plan2(spec), cubes = [];
    const box = (sizes2, rotation2) => {
      const origin = spec.origin.slice();
      const corner = (sign) => origin.map((x, i) => x + sign * sizes2[i] * scale2);
      cubes.push({ origin, rotation: rotation2, from: corner(-1), to: corner(1) });
    };
    for (const [i, row] of rows.entries()) for (let j = 0; j < row.n; j++) {
      box([row.w, 1, row.h], [90 - row.lat * 180 / PI, azimuth(i, j, row.n) * 180 / PI, 0]);
    }
    box([sin(half), cap, sin(half)], [0, 0, 0]);
    const error = spec.radius - scale2;
    const metrics = { method: "latitude", sectors: rows.map((r) => r.n), innerRadius: scale2, outerRadius: scale2 * bound, radialError: error };
    return { cubes, metrics, samples: cubes.length * 2, error, warnings: [] };
  }

  // desktop/curve.js
  var label = { type: "string", minLength: 1, maxLength: 128 };
  var number = { type: "number", minimum: -65536, maximum: 65536 };
  var positive = { ...number, minimum: 1e-4 };
  var vec = (n) => ({ type: "array", items: number, minItems: n, maxItems: n });
  var points = (n) => ({ type: "array", items: vec(n), minItems: 2, maxItems: 64 });
  var common = {
    name: label,
    group: label,
    texture: label,
    depth: positive,
    tolerance: positive,
    maxCubes: { type: "integer", minimum: 1, maximum: 128 },
    axisOnly: { type: "boolean", description: "true \u4EC5\u7528\u8F74\u5BF9\u9F50\u65B9\u76D2\u3002" }
  };
  var interpolation = { type: "string", enum: ["linear", "bezier", "catmull"] };
  var sizes = { width: positive, endWidth: { ...number, minimum: 0 } };
  var plane = { plane: { type: "string", enum: ["xy", "xz", "yz"] }, offset: number };
  var modes = {
    profile: { ...plane, outline: points(2), upper: points(2), lower: points(2), interpolation },
    disc: { ...plane, center: vec(2), radius: positive, sides: { type: "integer", minimum: 4, maximum: 256 }, phase: number },
    sphere: { origin: vec(3), radius: positive },
    path: { points: points(3), interpolation, ...sizes },
    helix: { start: vec(3), end: vec(3), radius: positive, turns: { ...number, minimum: -32, maximum: 32 }, phase: number, ...sizes }
  };
  var curveHint = '\u5F27\u8FB9\u3001\u5706\u76D8\u3001\u5B9E\u5FC3\u7403\u3001\u6E10\u7F29\u8DEF\u5F84\u548C\u87BA\u65CB\u53EF\u7528\u7EAF\u65B9\u76D2\u62DF\u5408\uFF1A\u67E5 bb_catalog(name="curve")\uFF0C\u7528 op:"fit" \u53EA\u8BFB\u8BD5\u7B97\u3002';
  var curvesSchema = { type: "array", minItems: 1, maxItems: 8, description: '\u65B9\u76D2\u62DF\u5408\uFF1Aprofile \u8F6E\u5ED3\u3001disc \u5706\u76D8\u3001sphere \u5B9E\u5FC3\u7403\u3001path \u8DEF\u5F84\u3001helix \u87BA\u65CB\u3002\u53C2\u6570\u89C1 bb_catalog(name="curve")\u3002', items: {
    type: "object",
    required: ["mode", "name"],
    additionalProperties: false,
    properties: { mode: { type: "string", enum: Object.keys(modes) }, ...common, ...modes.profile, ...modes.disc, ...modes.sphere, ...modes.path, ...modes.helix }
  } };
  var curveIndex = [
    ...Object.keys(modes),
    ...Object.keys(curvesSchema.items.properties),
    ...interpolation.enum,
    "fit sample \u7EAF\u65B9\u76D2 Cube \u66F2\u7EBF\u62DF\u5408 \u5E73\u9762\u8F6E\u5ED3 \u4E09\u7EF4\u8DEF\u5F84 \u5B9E\u5FC3\u5706\u76D8 \u5B9E\u5FC3\u7403 \u5706\u5FC3 \u7403\u5FC3 \u534A\u5F84 \u8FB9\u6570 \u63A7\u5236\u70B9 \u5BB9\u5DEE \u504F\u5DEE \u65CB\u8F6C"
  ].join(" ").toLowerCase();
  var curveTerms = /弧形|圆弧|弧边|弧线|弧刃|弯刀|曲面轮廓|曲线拟合|圆形|圆盘|正多边形|球体|球形|实心球|渐缩|弯曲|弯管|缠绕|螺旋|贝塞尔|贝兹|\b(?:arc|bezier|tapered|disc|disk|sphere|helix|spiral)\b/i;
  var matchesCurve = (query) => curveIndex.includes(query) || curveTerms.test(query);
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
\u63D0\u4EA4\u540E\u7528 bb_audit \u68C0\u67E5\u9759\u6001\u63A5\u89E6\uFF0C\u7528 bb_render \u4ECE\u6B63\u53CD\u9762\u548C\u63A0\u89C6\u89D2\u590D\u6838\u642D\u63A5\u3001\u900F\u660E\u8D34\u56FE\u53CA\u52A8\u753B\u7A7F\u63D2\u3002`;
  function valid(value, schema) {
    if (schema.enum) return schema.enum.includes(value);
    if (schema.type === "array") return Array.isArray(value) && value.length >= schema.minItems && value.length <= schema.maxItems && value.every((v) => valid(v, schema.items));
    if (schema.type === "string") return typeof value === "string" && value.trim().length && value.length <= schema.maxLength;
    if (schema.type === "boolean") return typeof value === "boolean";
    return Number.isFinite(value) && (schema.type !== "integer" || Number.isInteger(value)) && value >= schema.minimum && value <= schema.maximum;
  }
  function expected(schema) {
    if (schema.enum) return schema.enum.join("\u3001");
    if (schema.type === "string") return `\u975E\u7A7A\u5B57\u7B26\u4E32\uFF08\u6700\u591A ${schema.maxLength} \u5B57\u7B26\uFF09`;
    if (schema.type === "boolean") return "true \u6216 false";
    if (schema.type === "array") return schema.items.type === "array" ? `${schema.minItems}\u2013${schema.maxItems} \u4E2A ${expected(schema.items)}` : `${schema.minItems} \u7EF4\u70B9\uFF08\u5404\u5750\u6807\u4E3A ${expected(schema.items)}\uFF09`;
    return `[${schema.minimum},${schema.maximum}] \u5185\u7684${schema.type === "integer" ? "\u6574\u6570" : "\u6709\u9650\u6570\u503C"}`;
  }
  function normalize2(input, sample = false) {
    if (!input || !Object.hasOwn(modes, input.mode)) throw Error("curve.mode \u9700\u8981 profile\u3001disc\u3001sphere\u3001path \u6216 helix");
    const fields2 = { ...common, ...modes[input.mode] };
    for (const [key, value] of Object.entries(input)) {
      if (key === "mode") continue;
      if (!Object.hasOwn(fields2, key)) throw Error(`mode:"${input.mode}" \u4E0D\u63A5\u53D7\u53C2\u6570 ${key}`);
      if (!valid(value, fields2[key])) throw Error(`curve.${key} \u5E94\u4E3A ${expected(fields2[key])}`);
    }
    const spec = { tolerance: 0.25, maxCubes: 16, ...input };
    if (spec.mode === "sphere") {
      if (!spec.radius || spec.depth !== void 0) throw Error("sphere \u5FC5\u586B radius\uFF0C\u7701\u7565 depth");
      spec.origin ??= [0, 0, 0];
      spec.maxCubes = input.maxCubes ?? 128;
    } else if (spec.mode === "disc") {
      if (!spec.radius || !spec.sides || spec.sides % 2) throw Error("disc \u5FC5\u586B radius \u548C sides\uFF084\u2013256 \u7684\u5076\u6570\uFF09");
      spec.depth ??= 1;
      spec.center ??= [0, 0];
      spec.phase ??= 0;
    } else if (spec.mode === "profile") spec.depth ??= 1;
    else if (!sample && !spec.width) throw Error(`${spec.mode} \u62DF\u5408\u5FC5\u586B width\uFF08\u8D77\u59CB\u5BBD\u5EA6\uFF09`);
    return spec;
  }
  function curveSample(input) {
    const spec = normalize2(input, true);
    if (spec.mode === "sphere") return spherePoints(spec);
    if (spec.mode === "disc") return discPoints(spec);
    return spec.mode === "profile" ? profilePoints(spec) : samplePath(spec);
  }
  function solveCurve(input, format) {
    const spec = normalize2(input);
    if (!spec.name) throw Error("\u63D0\u4EA4\u66F2\u7EBF\u5FC5\u586B name");
    const java = ["java_block", "java_item"].includes(format.id);
    const rotation = spec.axisOnly || format.rotate_cubes === false ? "none" : java || format.rotation_limit === true ? "java" : "free";
    let result;
    try {
      const fit = { disc: fitDisc, sphere: fitSphere, profile: fitProfile, path: fitPath, helix: fitPath }[spec.mode];
      result = fit(spec, { rotation });
    } catch (error) {
      if (error.code !== "PATH_ANGLE" || spec.mode !== "path") throw error;
      result = planarPath(spec, { rotation });
      if (!result) throw error;
    }
    const { cubes, ...report } = result;
    const { name, mode, tolerance, maxCubes, group, texture } = spec;
    const blockers = [];
    if (report.error > tolerance + 1e-7) {
      const metric = mode === "disc" ? "\u5355\u9762\u539A\u5EA6\u8BA9\u5C42" : mode === "sphere" ? "\u534A\u5F84\u504F\u5DEE\u4E0A\u754C" : "\u91C7\u6837\u504F\u5DEE";
      const fix = mode === "disc" ? "\u51CF\u5C0F sides" : mode === "sphere" ? "\u51CF\u5C0F radius" : mode === "helix" ? "\u51CF\u5C11\u5708\u6570 |turns|" : "\u8C03\u6574\u63A7\u5236\u70B9";
      blockers.push(`${metric} ${Number(report.error.toFixed(7))} \u8D85\u8FC7\u5BB9\u5DEE tolerance=${tolerance}\uFF1B${fix}${mode !== "disc" && maxCubes < 128 ? " \u6216\u589E\u5927 maxCubes\uFF08\u4E0A\u9650 128\uFF09" : ""}`);
    }
    if (mode !== "sphere" && report.metrics && (report.metrics.holes || report.metrics.islands !== 1)) blockers.push(`\u8F6E\u5ED3\u9700\u8FDE\u6210\u4E00\u7247\u4E14\u65E0\u5B54\u6D1E\uFF0C\u5F53\u524D ${report.metrics.islands} \u7247\u3001${report.metrics.holes} \u5B54`);
    if (java && cubes.some((c) => [...c.from, ...c.to].some((x) => x < -16 - 1e-7 || x > 32 + 1e-7))) blockers.push("\u5E73\u79FB\u6216\u7F29\u653E\u65B9\u76D2\uFF0C\u4F7F Java \u7684 from/to \u5404\u5750\u6807\u843D\u5728 [-16,32]");
    if (cubes.some((c) => c.to.some((v, i) => Number(v.toFixed(5)) <= Number(c.from[i].toFixed(5))))) blockers.push("\u5BFC\u51FA\u4FDD\u7559 5 \u4F4D\u5C0F\u6570\u540E\u5B58\u5728\u96F6\u5C3A\u5BF8\u8F74\uFF1B\u589E\u5927\u5C3A\u5BF8\u4F7F\u5404\u8F74 to > from");
    if (format.integer_size && cubes.some((c) => c.to.some((v, i) => Math.abs(v - c.from[i] - Math.round(v - c.from[i])) > 1e-7))) blockers.push("\u5F53\u524D\u683C\u5F0F\u8981\u6C42\u5404\u8F74 to - from \u4E3A\u6574\u6570\uFF1B\u8C03\u6574\u5C3A\u5BF8\u6216\u6539\u7528\u652F\u6301\u5C0F\u6570\u7684\u683C\u5F0F");
    if (mode === "helix" && cubes.length < Math.abs(spec.turns) * 3) blockers.push(`turns=${spec.turns} \u9700 maxCubes \u2265 ${Math.ceil(Math.abs(spec.turns) * 3)}`);
    return { report: { name, mode, rotation, count: cubes.length, maxCubes, tolerance, ...report, blockers }, cubes: cubes.map((c, i) => ({
      name: `${name}_${String(i + 1).padStart(2, "0")}`,
      ...c,
      ...group && { group },
      ...texture && { texture }
    })) };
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
  function vector3(value, fallback, label3) {
    const result = value ?? fallback;
    if (!Array.isArray(result) || result.length !== 3 || result.some((part) => typeof part !== "number" || !Number.isFinite(part))) {
      throw new Error(`${label3} \u9700\u4E3A [x,y,z]\uFF0C\u5404\u9879\u4E3A\u6709\u9650\u6570\u503C\u3002`);
    }
    return result;
  }
  function add(a, b) {
    return a.map((value, index) => value + b[index]);
  }
  function subtract(a, b) {
    return a.map((value, index) => value - b[index]);
  }
  function scale(a, amount) {
    return a.map((value) => value * amount);
  }
  function dot2(a, b) {
    return a.reduce((sum, value, index) => sum + value * b[index], 0);
  }
  function length2(a) {
    return Math.sqrt(dot2(a, a));
  }
  function normalize3(a) {
    const size2 = length2(a);
    return size2 <= EPSILON ? [0, 0, 0] : scale(a, 1 / size2);
  }
  function rotate(value, degrees) {
    const [x, y, z] = degrees.map((angle) => angle * Math.PI / 180);
    const sx = Math.sin(x), cx = Math.cos(x), sy = Math.sin(y), cy = Math.cos(y), sz = Math.sin(z), cz = Math.cos(z);
    const afterX = [value[0], cx * value[1] - sx * value[2], sx * value[1] + cx * value[2]];
    const afterY = [cy * afterX[0] + sy * afterX[2], afterX[1], -sy * afterX[0] + cy * afterX[2]];
    return [cz * afterY[0] - sz * afterY[1], sz * afterY[0] + cz * afterY[1], afterY[2]];
  }
  function applyGroup(point2, group) {
    const pivot = vector3(group.origin, [0, 0, 0], `\u7EC4 ${group.name ?? ""} origin`);
    return add(pivot, rotate(subtract(point2, pivot), vector3(group.rotation, [0, 0, 0], `\u7EC4 ${group.name ?? ""} rotation`)));
  }
  function faceCorners(box, face2) {
    const origin = add(box.center, scale(box.axes[face2.axis], box.half[face2.axis] * face2.sign));
    const [a, b] = [0, 1, 2].filter((axis) => axis !== face2.axis).map((axis) => scale(box.axes[axis], box.half[axis]));
    return [add(add(origin, a), b), add(subtract(origin, a), b), subtract(subtract(origin, a), b), add(subtract(origin, b), a)];
  }
  function project2(point2, origin, basisA, basisB) {
    const relative = subtract(point2, origin);
    return [dot2(relative, basisA), dot2(relative, basisB)];
  }
  function signedArea(polygon2) {
    return polygon2.reduce((sum, point2, index) => {
      const next = polygon2[(index + 1) % polygon2.length];
      return sum + point2[0] * next[1] - point2[1] * next[0];
    }, 0) / 2;
  }
  function clipPolygon(subject, clip) {
    let output = subject;
    const orientation = Math.sign(signedArea(clip)) || 1;
    for (let edge = 0; edge < clip.length && output.length; edge += 1) {
      const start = clip[edge], end = clip[(edge + 1) % clip.length];
      const inside = (point2) => orientation * ((end[0] - start[0]) * (point2[1] - start[1]) - (end[1] - start[1]) * (point2[0] - start[0])) >= -EPSILON;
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
  function collectBoxes(elements, firstGenerated = 0) {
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
      boxes: cubes.map((cube3, index) => {
        const name = cube3.name || `\u65B9\u76D2 ${index + 1}`;
        const from = vector3(cube3.from, null, `${name} from`), to = vector3(cube3.to, null, `${name} to`);
        if (from.some((value, axis) => to[axis] < value)) throw new Error(`${name} \u5404\u8F74\u9700\u6EE1\u8DB3 from \u2264 to\u3002`);
        const origin = vector3(cube3.origin, [0, 0, 0], `${name} origin`);
        const rotation = vector3(cube3.rotation, [0, 0, 0], `${name} rotation`);
        const half = from.map((value, axis) => (to[axis] - value) / 2 + (cube3.inflate ?? 0));
        if (half.some((value) => !Number.isFinite(value) || value < 0)) throw new Error(`${name} \u5404\u8F74\u5C3A\u5BF8 to - from + 2 \xD7 inflate \u9700\u4E3A\u975E\u8D1F\u6709\u9650\u6570\u503C\u3002`);
        let center = from.map((value, axis) => (value + to[axis]) / 2);
        let axes5 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
        center = add(origin, rotate(subtract(center, origin), rotation));
        axes5 = axes5.map((axis) => rotate(axis, rotation));
        const groups = groupPath(cube3.parent);
        const scaled = cube3.rescale || cube3.stretch?.some((value) => value !== 1);
        let reliable = !scaled;
        for (const group of groups) {
          center = applyGroup(center, group);
          const groupRotation = vector3(group.rotation, [0, 0, 0], `\u7EC4 ${group.name ?? ""} rotation`);
          axes5 = axes5.map((axis) => rotate(axis, groupRotation));
          if (group.type !== "group" && group.constructor?.name !== "Group") reliable = false;
          if (group.scale && group.scale.some((value) => value !== 1)) {
            reliable = false;
            notes.push(`\u672A\u8BA1\u5165\u7EC4\u201C${group.name ?? "\u672A\u547D\u540D"}\u201D\u7684 scale\u3002`);
          }
        }
        axes5 = axes5.map(normalize3);
        if (scaled) notes.push(`\u672A\u8BA1\u5165 ${name} \u7684 rescale \u6216 stretch\u3002`);
        if (half.some((value) => value <= EPSILON)) notes.push(`${name} \u6309\u96F6\u539A\u5EA6\u5904\u7406\uFF0C\u4EC5\u67E5\u6709\u9762\u79EF\u7684\u9762\u3002`);
        const extent = center.map((_, i) => axes5.reduce((sum, axis, j) => sum + Math.abs(axis[i]) * half[j], 0));
        const box = {
          name: `${name}#${cube3.uuid ?? index + 1}`,
          center,
          axes: axes5,
          half,
          extent,
          parent: cube3.parent ?? "root",
          reliable,
          generated: index >= oldCount
        };
        box.surfaces = FACE_AXES.filter(({ axis, face: face2 }) => cube3.faces?.[face2] && cube3.faces[face2].texture !== null && half.every((size2, i) => axis === i || size2 > EPSILON)).map((face2) => ({ ...face2, corners: faceCorners(box, face2), normal: scale(axes5[face2.axis], face2.sign) }));
        box.opaque = reliable && solid(cube3) && groups.every(solid) && box.surfaces.length === 6 && box.surfaces.every(({ face: face2 }) => opaqueFace(cube3.faces[face2], opacity));
        return box;
      }),
      notes: [...new Set(notes)]
    };
  }
  function cross3(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function radius(box, axis) {
    return box.axes.reduce((sum, direction, i) => sum + Math.abs(dot2(direction, axis)) * box.half[i], 0);
  }
  function intersects(a, b) {
    if (a.half.some((h) => h <= EPSILON) || b.half.some((h) => h <= EPSILON)) return false;
    const delta = subtract(a.center, b.center);
    const separated = (axis) => Math.abs(dot2(delta, axis)) >= radius(a, axis) + radius(b, axis) - EPSILON;
    if (a.axes.some(separated) || b.axes.some(separated)) return false;
    for (const u of a.axes) for (const v of b.axes) {
      const axis = cross3(u, v), size2 = length2(axis);
      if (size2 > EPSILON && separated(scale(axis, 1 / size2))) return false;
    }
    return true;
  }
  function contains(outer, inner) {
    const delta = subtract(inner.center, outer.center);
    return outer.axes.every((axis, i) => Math.abs(dot2(axis, delta)) + radius(inner, axis) < outer.half[i] - EPSILON);
  }
  function internalVolume(a, b, blockers) {
    if (a.parent !== b.parent || !a.reliable || !b.reliable) return false;
    if (a.opaque && contains(a, b) || b.opaque && contains(b, a)) return true;
    if (!blockers.length || blockers.length === 1 && blockers[0] === b) return false;
    const min = a.center.map((x, i) => Math.max(x - a.extent[i], b.center[i] - b.extent[i]));
    const max = a.center.map((x, i) => Math.min(x + a.extent[i], b.center[i] + b.extent[i]));
    const bound = { center: scale(add(min, max), 0.5), half: scale(subtract(max, min), 0.5), axes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
    return blockers.some((box) => box !== b && box.extent[0] > bound.half[0] + EPSILON && (contains(box, bound) || contains(box, a) || contains(box, b)));
  }
  function subtractCover(polygon2, planes, remaining) {
    const start = remaining.length;
    let inside = polygon2;
    for (const [u, v, offset] of planes) {
      const distance2 = (p) => u * p[0] + v * p[1] - offset;
      const next = [], outside = [];
      let previous = inside.at(-1), d = distance2(previous);
      for (const point2 of inside) {
        const t = distance2(point2);
        if (d < 0 !== t < 0) {
          const cut = add(previous, scale(subtract(point2, previous), d / (d - t)));
          next.push(cut);
          outside.push(cut);
        }
        if (t < 0) next.push(point2);
        else outside.push(point2);
        previous = point2;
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
    face2.blockers ??= blockers.filter((box) => Math.abs(dot2(face2.normal, subtract(origin, box.center))) < radius(box, face2.normal) - EPSILON);
    if (!face2.blockers.length) return area2;
    let patches = [polygon2];
    for (const box of face2.blockers) {
      if (box === right) continue;
      const delta = subtract(origin, box.center);
      const planes = FACE_AXES.map(({ axis, sign }) => {
        const normal = scale(box.axes[axis], sign);
        return [
          dot2(normal, basisA),
          dot2(normal, basisB),
          box.half[axis] - EPSILON - dot2(normal, delta) - Math.max(0, dot2(normal, shift2))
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
    const compare = (a, b) => Number(a.hidden) - Number(b.hidden) || priority[a.kind] - priority[b.kind] || b.area - a.area;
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
      for (const box of active) {
        if (box.center[0] + box.extent[0] < min) active.delete(box);
        else if (close(box)) neighbors.push(box);
      }
      const previous = neighbors.length;
      active.add(left);
      for (let j = i + 1; j < boxes.length; j++) {
        const box = boxes[j];
        if (box.center[0] - box.extent[0] > max) break;
        if (close(box)) neighbors.push(box);
      }
      const blockers = neighbors.filter((b) => b.opaque && b.parent === left.parent && left.reliable);
      for (const [index, right] of neighbors.entries()) {
        if (index < previous && right.generated) continue;
        if (intersects(left, right) && !internalVolume(left, right, blockers)) {
          stats.intersections++;
          const list3 = right.generated ? crossings : external;
          if (list3.length < limit) list3.push(`${left.name} \u2194 ${right.name}`);
        }
        const canClip = right.reliable && right.parent === left.parent && blockers.length > 0;
        for (const leftFace of left.surfaces) for (const rightFace of right.surfaces) {
          const normal = leftFace.normal;
          const alignment = dot2(normal, rightFace.normal);
          if (Math.abs(alignment) < 1 - 1e-10) continue;
          const origin = leftFace.corners[0];
          const offset = dot2(normal, subtract(rightFace.corners[0], origin));
          const separation = Math.abs(offset);
          if (separation > near + EPSILON) continue;
          const basisA = left.axes[(leftFace.axis + 1) % 3], basisB = left.axes[(leftFace.axis + 2) % 3];
          const project = (point2) => project2(point2, origin, basisA, basisB);
          leftFace.polygon ??= leftFace.corners.map(project);
          const overlap = clipPolygon(leftFace.polygon, rightFace.corners.map(project));
          const area2 = Math.abs(signedArea(overlap));
          if (area2 <= EPSILON) continue;
          const kind = alignment < 0 ? "\u53CD\u5411\u9762" : separation <= EPSILON ? "\u91CD\u5408\u9762" : "\u8FD1\u9762";
          raw[kind]++;
          const uncovered = canClip && length2(cross3(normal, rightFace.normal)) <= Number.EPSILON * 32 ? uncoveredArea(overlap, area2, blockers, right, leftFace, basisA, basisB, scale(normal, offset)) : area2;
          const hidden = uncovered === 0;
          if (alignment > 0) {
            if (hidden) stats.hidden++;
            else if (kind === "\u91CD\u5408\u9762") {
              stats.coplanar++;
              if (left.generated && right.generated) stats.internalCoplanar++;
            } else stats.near++;
          }
          const finding = { kind, left, right, leftFace, rightFace, separation, area: area2, uncovered, hidden };
          if (shown.length < limit || compare(finding, shown.at(-1)) < 0) {
            shown.push(finding);
            shown.sort(compare);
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
    const project = typeof Project === "undefined" ? null : Project;
    if (!project || !Array.isArray(project.elements)) throw new Error("\u8BF7\u5728 Blockbench \u6253\u5F00\u6216\u9009\u4E2D\u5F85\u68C0\u67E5\u7684\u5DE5\u7A0B\u3002");
    const { boxes, notes } = collectBoxes(project.elements);
    if (!boxes.length) throw new Error('\u5F53\u524D\u5DE5\u7A0B\u6CA1\u6709\u65B9\u76D2\uFF08type="cube"\uFF09\u3002');
    const { raw, shown, stats, crossings } = findingsFor(boxes, near, maxFindings);
    const total = raw.\u91CD\u5408\u9762 + raw.\u8FD1\u9762 + raw.\u53CD\u5411\u9762;
    const lines = [`${project.name || "\u672A\u547D\u540D"} \xB7 \u9759\u6001 ${boxes.length} \u76D2 \xB7 near=${near} \xB7 \u91CD\u5408\u9762 ${raw.\u91CD\u5408\u9762}\uFF0C\u8FD1\u9762 ${raw.\u8FD1\u9762}\uFF0C\u53CD\u5411\u9762 ${raw.\u53CD\u5411\u9762}${raw.\u53CD\u5411\u9762 ? "\uFF08\u53E6\u67E5\u5254\u9664\uFF09" : ""}\u3002`];
    if (raw.\u91CD\u5408\u9762 || raw.\u8FD1\u9762) lines.push(`\u540C\u5411\u9762\uFF1A\u5B8C\u5168\u5185\u85CF ${stats.hidden}\uFF0C\u5F85\u6838\u91CD\u5408 ${stats.coplanar}\u3001\u8FD1\u9762 ${stats.near}\u3002`);
    if (shown.length) lines.push(...shown.map((f) => {
      const status = f.hidden ? "\u5B8C\u5168\u5185\u85CF" : f.uncovered < f.area - EPSILON ? `\u90E8\u5206\u906E\u6321\uFF0C\u672A\u906E\u9762\u79EF ${Number(f.uncovered.toFixed(5))}` : "\u5F85\u6838";
      return `- ${f.kind}\uFF1A${pair(f)}\uFF1B\u95F4\u8DDD ${Number(f.separation.toFixed(5))}\uFF0C\u91CD\u53E0\u9762\u79EF ${Number(f.area.toFixed(5))}\uFF0C${status}\u3002`;
    }));
    if (total > shown.length) lines.push(`\u7701\u7565 ${total - shown.length} \u6761\u9762\u660E\u7EC6\uFF08maxFindings=${maxFindings}\uFF09\u3002`);
    if (stats.coplanar) lines.push(relief);
    lines.push(`\u4F53\u79EF\u76F8\u4EA4\u5019\u9009 ${stats.intersections} \u5BF9${crossings.length ? `\uFF08\u542B\u642D\u63A5\u548C\u659C\u7A7F\uFF09\uFF0C\u793A\u4F8B\uFF1A${crossings.slice(0, 5).join("\uFF1B")}` : "\u3002"}`);
    if (notes.length) lines.push(`\u590D\u6838\uFF1A${notes.join(" ")}`);
    return { text: lines.join("\n") };
  }

  // desktop/model.js
  var directions = ["north", "east", "south", "west", "up", "down"];
  var string = { type: "string", minLength: 1 };
  var vector4 = (length3) => ({ type: "array", items: { type: "number" }, minItems: length3, maxItems: length3 });
  var object = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
  var list2 = (items) => ({ type: "array", items });
  var size = { type: "integer", minimum: 1, maximum: 4096 };
  var color = { type: "string", pattern: "^#[a-fA-F0-9]{6}([a-fA-F0-9]{2})?$" };
  var face = object({ uv: vector4(4), texture: string, rotation: { type: "integer", enum: [0, 90, 180, 270] } }, ["uv"]);
  var faceMap = (item) => ({ ...object(Object.fromEntries(directions.map((key) => [key, item]))), minProperties: 1 });
  var transform = { from: vector4(3), to: vector4(3), origin: vector4(3), rotation: vector4(3) };
  var shape = {
    name: string,
    ...transform,
    texture: { ...string, description: "\u5DF2\u6709\u7EB9\u7406\u540D\u6216 UUID\u3002" },
    inflate: { type: "number", description: "\u6BCF\u9762\u5916\u6269\u91CF\uFF08\u6A21\u578B\u5355\u4F4D\uFF09\uFF0C\u8D1F\u503C\u5185\u6536\u3002" },
    uv: { anyOf: [vector4(2), vector4(4)], description: "\u5C55\u5F00\u8D77\u70B9 [u,v] \u6216\u516D\u9762\u5171\u7528\u77E9\u5F62 [u1,v1,u2,v2]\uFF0C\u4E0E faces \u4E92\u65A5\u3002" },
    faces: faceMap(face)
  };
  var editSchema = object({
    uvSize: { type: "array", items: size, minItems: 2, maxItems: 2, description: "\u5DE5\u7A0B\u903B\u8F91 UV [\u5BBD,\u9AD8]\uFF0C\u4EC5\u653E\u7F6E\u9996\u4E2A\u5143\u7D20\u524D\u53EF\u8BBE\u3002" },
    groups: list2(object({ name: string, origin: vector4(3), rotation: vector4(3), parent: string }, ["name"])),
    cubes: list2(object({ ...shape, group: string }, ["name", "from", "to"])),
    curves: curvesSchema,
    modify: { ...list2(object({ ...shape, uuid: string, faces: faceMap({ ...object(face.properties), minProperties: 1 }) })), description: "\u7528 uuid \u6216\u552F\u4E00 name \u5B9A\u4F4D\u65B9\u76D2\uFF0C\u53EA\u4F20\u6539\u52A8\u5B57\u6BB5\u3002" },
    texture: object({
      name: string,
      width: size,
      height: size,
      fill: color,
      rectangles: list2({ anyOf: [object({ uv: vector4(4), color }, ["uv", "color"]), ...["x y w h", "x y width height", "x1 y1 x2 y2"].map((fields2) => {
        const keys = fields2.split(" ");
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
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  function numbers(value, length3, label3) {
    check(Array.isArray(value) && value.length === length3 && value.every(Number.isFinite), `${label3} \u9700\u8981 ${length3} \u4E2A\u6709\u9650\u6570\u5B57`);
  }
  function resolve(items, id, kind) {
    const exact = items.find((item) => item.uuid && item.uuid === id);
    const found = exact ? [exact] : items.filter((item) => item.name === id);
    check(found.length, `\u627E\u4E0D\u5230${kind}\u201C${id}\u201D`);
    check(found.length === 1, `${kind}\u201C${id}\u201D\u91CD\u540D\uFF0C\u7528 UUID\uFF1A${found.slice(0, 4).map((item) => item.uuid).join(" ")}`);
    check(!found[0].locked, `${kind}\u201C${id}\u201D\u5DF2\u9501\u5B9A`);
    return found[0];
  }
  function normalizeRect(rect, index) {
    if (rect.uv !== void 0) return rect;
    const { x, y, w, h, width, height, x1, y1, x2, y2, color: color2 } = rect;
    if ([x1, y1, x2, y2].every(Number.isInteger)) return { uv: [x1, y1, x2, y2], color: color2 };
    const dx = w ?? width, dy = h ?? height;
    check([x, y, dx, dy].every(Number.isInteger), `texture.rectangles[${index}] \u9700\u6574\u6570\u5750\u6807\uFF1Auv:[\u5DE6,\u4E0A,\u53F3,\u4E0B]\u3001x/y/w/h\u3001x/y/width/height \u6216 x1/y1/x2/y2`);
    return { uv: [x, y, x + dx, y + dy], color: color2 };
  }
  function prepareTexture(spec) {
    if (!spec) return;
    check(spec.name?.trim(), "texture.name \u4E0D\u80FD\u4E3A\u7A7A");
    check(!Texture.all.some((t) => t.name === spec.name), `\u7EB9\u7406\u201C${spec.name}\u201D\u5DF2\u5B58\u5728`);
    check([spec.width, spec.height].every((n) => Number.isInteger(n) && n > 0 && n <= size.maximum), "texture.width \u548C height \u987B\u4E3A 1\u20134096 \u7684\u6574\u6570\uFF08\u50CF\u7D20\uFF09");
    const valid2 = new RegExp(color.pattern);
    if (spec.fill !== void 0) check(valid2.test(spec.fill), "texture.fill \u5E94\u4E3A #RRGGBB \u6216 #RRGGBBAA");
    for (const [index, rect] of (spec.rectangles ?? []).entries()) {
      const label3 = `texture.rectangles[${index}]`;
      numbers(rect.uv, 4, `${label3}.uv`);
      const [u, v, x, y] = rect.uv;
      check(rect.uv.every(Number.isInteger), `${label3} \u5750\u6807\u987B\u4E3A\u6574\u6570\u50CF\u7D20`);
      check(u >= 0 && v >= 0 && u < x && v < y && x <= spec.width && y <= spec.height, `${label3} \u9700\u6EE1\u8DB3 0 \u2264 \u5DE6 < \u53F3 \u2264 ${spec.width}\uFF0C0 \u2264 \u4E0A < \u4E0B \u2264 ${spec.height}`);
      check(valid2.test(rect.color), `${label3}.color \u5E94\u4E3A #RRGGBB \u6216 #RRGGBBAA`);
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
  function planEdit({ groups = [], cubes = [], curves: curves2 = [], modify = [], texture, uvSize }) {
    check(Array.isArray(curves2) && curves2.length <= 8, "curves \u6BCF\u6279\u6700\u591A 8 \u6761");
    check(groups.length || cubes.length || curves2.length || modify.length || texture || uvSize, "groups\u3001cubes\u3001curves\u3001modify\u3001texture\u3001uvSize \u81F3\u5C11\u4E00\u9879\u975E\u7A7A");
    if (uvSize !== void 0) {
      numbers(uvSize, 2, "uvSize");
      check(uvSize.every((n) => Number.isInteger(n) && n >= size.minimum && n <= size.maximum), "uvSize \u9700\u8981 1\u20134096 \u7684\u6574\u6570");
      check(!Outliner.elements.length, "\u5DE5\u7A0B\u5DF2\u6709\u5143\u7D20\uFF0C\u4E0D\u80FD\u66F4\u6539 uvSize");
    }
    if (texture?.rectangles) texture = { ...texture, rectangles: texture.rectangles.map(normalizeRect) };
    prepareTexture(texture);
    const bones = [...Group.all];
    const textures = [...Texture.all];
    if (texture) textures.push(texture);
    const parents = /* @__PURE__ */ new Map();
    function bindParent(spec, id) {
      if (id && !(id === "root" && !bones.some((b) => b.name === id))) parents.set(spec, resolve(bones, id, "\u5206\u7EC4"));
    }
    for (const [index, group] of groups.entries()) {
      check(group.name?.trim(), `groups[${index}].name \u4E0D\u80FD\u4E3A\u7A7A`);
      check(!bones.some((b) => b.name === group.name), `groups[${index}].name \u4E0E\u5206\u7EC4\u201C${group.name}\u201D\u91CD\u540D`);
      if (group.origin) numbers(group.origin, 3, `groups[${index}].origin`);
      if (group.rotation) numbers(group.rotation, 3, `groups[${index}].rotation`);
      bindParent(group, group.parent);
      bones.push(group);
    }
    const existing = Outliner.elements.filter((e) => e.type === "cube");
    const used = [];
    function reserve(faces) {
      for (const f of Object.values(faces)) {
        if (!f.uv || f.texture === null) continue;
        const [u, v, x, y] = f.uv;
        used.push([Math.min(u, x), Math.min(v, y), Math.max(u, x), Math.max(v, y)]);
      }
    }
    for (const cube3 of existing) reserve(cube3.faces);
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
    function planCube(spec, label3, target, expected2) {
      if (target) {
        check(!targets.has(target), `${label3} \u91CD\u590D\u4FEE\u6539\u65B9\u76D2\u201C${target.name}\u201D`);
        targets.add(target);
        check(Object.keys(spec).some((key) => !["name", "uuid"].includes(key)), `${label3} \u7F3A\u5C11\u4FEE\u6539\u5B57\u6BB5`);
      } else {
        check(spec.name?.trim(), `${label3}.name \u4E0D\u80FD\u4E3A\u7A7A`);
        bindParent(spec, spec.group);
      }
      const data = {};
      for (const key of Object.keys(transform)) {
        if (spec[key] === void 0) continue;
        numbers(spec[key], 3, `${label3}.${key}`);
        data[key] = [...spec[key]];
      }
      const from = data.from ?? target?.from;
      const to = data.to ?? target?.to;
      check(from && to, `${label3} \u9700\u8981 from \u548C to`);
      check(to.every((v, axis) => v > from[axis]), `${label3}.to [${to}] \u5FC5\u987B\u9010\u8F74\u5927\u4E8E from [${from}]`);
      if (spec.inflate !== void 0 || target?.inflate && (data.from || data.to)) {
        const inflate = spec.inflate ?? target.inflate;
        check(Format.inflate !== false || !inflate, `${label3}.inflate \u5F53\u524D\u683C\u5F0F\u53EA\u652F\u6301 0`);
        check(Number.isFinite(inflate), `${label3}.inflate \u9700\u4E3A\u6709\u9650\u6570\u503C`);
        check(to.every((v, axis) => v - from[axis] + 2 * inflate > 0), `${label3}.inflate=${inflate} \u4F1A\u4F7F\u65B9\u76D2\u67D0\u8F74\u5C3A\u5BF8\u5C0F\u4E8E\u6216\u7B49\u4E8E\u96F6`);
        data.inflate = inflate;
      }
      check(!(spec.uv && spec.faces), `${label3} \u7684 uv \u548C faces \u4E8C\u9009\u4E00`);
      if (Array.isArray(spec.uv) && spec.uv.length === 4) {
        check(!Format.box_uv || Format.optional_box_uv, `${label3} \u5F53\u524D\u683C\u5F0F\u4EC5\u652F\u6301\u76D2\u5F0F UV\uFF1Auv:[u,v]`);
        spec.faces = Object.fromEntries(directions.map((k) => [k, { uv: [...spec.uv] }]));
        delete spec.uv;
      }
      const materials = {};
      const textureOf = (id) => resolve(textures, id, "\u7EB9\u7406");
      const main = spec.texture ? textureOf(spec.texture) : !target ? texture : null;
      function bounds(material) {
        const local = Format.per_texture_uv_size && material;
        if (!local && uvSize) return uvSize;
        return ["width", "height"].map((axis) => local ? material["uv_" + axis] || material[axis] : Project["texture_" + axis] || material?.[axis] || Infinity);
      }
      const size2 = to.map((v, axis) => v - from[axis]);
      const perFace = expected2 && (Format.optional_box_uv || !Format.box_uv) && size2.some((v) => !Number.isInteger(v));
      const dims = perFace ? size2.map(Math.ceil) : size2;
      const box = !perFace && (Format.optional_box_uv ? !!Project.box_uv : !!Format.box_uv);
      if (expected2 && box) check(size2.every((v) => v >= 1), `${label3} \u76D2\u5F0F UV \u62DF\u5408\u8981\u6C42\u5404\u8F74\u5C3A\u5BF8 \u2265 1\uFF0C\u5F53\u524D [${size2}]`);
      if (!target && !spec.uv && !spec.faces) {
        const [width, height] = bounds(main);
        const offset = allocate(dims, [width, height]);
        if (offset) spec.uv = offset;
        else if (main) throw new Error(`${label3} \u81EA\u52A8\u5C55\u5F00\u7A7A\u95F4\u4E0D\u8DB3\uFF1A${Format.per_texture_uv_size ? "\u7EB9\u7406" : "\u5DE5\u7A0B"} UV ${width}\xD7${height}\uFF0C\u9700\u7A7A\u4F4D ${2 * (dims[0] + dims[2])}\xD7${dims[1] + dims[2]}`);
        else spec.blockout = true;
      }
      if (spec.uv) {
        numbers(spec.uv, 2, `${label3}.uv`);
        const [x, y, z] = dims;
        const [u, v] = spec.uv;
        const [width, height] = bounds(main);
        check(u >= 0 && v >= 0 && u + 2 * (x + z) <= width && v + y + z <= height, `${label3}.uv \u4ECE [${u},${v}] \u5C55\u5F00 ${2 * (x + z)}\xD7${y + z} \u8D85\u51FA ${width}\xD7${height}`);
        data.box_uv = box;
        const layout2 = unwrap(spec.uv, dims);
        if (box) {
          data.uv_offset = [...spec.uv];
          reserve(layout2);
        } else spec.faces = layout2;
      }
      if (spec.faces) {
        const keys = Object.keys(spec.faces);
        check(keys.length && keys.every((k) => directions.includes(k)), `${label3}.faces \u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u9762\uFF0C\u9762\u540D\u4E3A ${directions.join("/")}`);
        if (!target || keys.some((k) => spec.faces[k].uv !== void 0 || spec.faces[k].rotation !== void 0)) {
          check(target && !target.box_uv || directions.every((k) => spec.faces[k]?.uv), `${label3}.faces \u9700\u8981\u516D\u9762 UV\uFF0C\u7F3A\u5C11 ${directions.filter((k) => !spec.faces[k]?.uv).join("/")}`);
          data.box_uv = false;
        }
      }
      if (data.box_uv !== void 0 && !Format.optional_box_uv) check(data.box_uv === !!Format.box_uv, `${label3} \u683C\u5F0F\u8981\u6C42 ${Format.box_uv ? "uv:[u,v]" : "faces \u9010\u9762\u5E03\u5C40"}`);
      for (const key of directions) {
        const f = spec.faces?.[key];
        const material = f?.texture ? textureOf(f.texture) : main;
        if (material) materials[key] = material;
        if (!f) continue;
        const field = `${label3}.faces.${key}`;
        check(f.uv !== void 0 || f.texture || f.rotation !== void 0, `${field} \u81F3\u5C11\u9700\u8981 uv\u3001texture \u6216 rotation \u4E4B\u4E00`);
        check(f.rotation === void 0 || face.properties.rotation.enum.includes(f.rotation), `${field}.rotation \u53EF\u9009 0\u300190\u3001180\u3001270\uFF08\u5EA6\uFF09`);
        if (f.uv === void 0) continue;
        numbers(f.uv, 4, `${field}.uv`);
        const [width, height] = bounds(material);
        check(f.uv[0] !== f.uv[2] && f.uv[1] !== f.uv[3], `${field}.uv \u5BBD\u9AD8\u4E0D\u80FD\u4E3A\u96F6`);
        check(f.uv.every((v, i) => v >= 0 && v <= (i % 2 ? height : width)), `${field}.uv \u8D85\u51FA ${width}\xD7${height}`);
      }
      if (spec.faces) reserve(spec.faces);
      return { spec, data, materials, target, expected: expected2 };
    }
    const plans = cubes.map((c, i) => planCube({ ...c }, `cubes[${i}]`));
    modify.forEach((c, i) => plans.push(planCube({ ...c }, `modify[${i}]`, resolve(existing, c.uuid || c.name, "\u65B9\u76D2"))));
    let fit;
    if (curves2.length) {
      const results = curves2.map((spec) => solveCurve(spec, Format));
      const generated = results.flatMap((result) => result.cubes);
      check(generated.length <= 256, "\u6BCF\u6279\u6700\u591A\u751F\u6210 256 \u4E2A\u66F2\u7EBF\u65B9\u76D2");
      const first = plans.length;
      generated.forEach((c) => plans.push(planCube({ ...c }, c.name, void 0, c)));
      const nodes = /* @__PURE__ */ new Map();
      const parentOf = (spec) => nodes.get(parents.get(spec)) ?? parents.get(spec) ?? "root";
      for (const group of groups) nodes.set(group, { ...group, type: "group", parent: parentOf(group) });
      const elements = existing.filter((c) => !targets.has(c));
      const firstGenerated = elements.length + first;
      for (const { spec, data, materials, target } of plans) {
        const faces = Object.fromEntries(directions.map((key) => {
          const material = materials[key];
          const face2 = target?.faces[key];
          if (material) return [key, { ...face2, texture: material.uuid ?? material.name, getTexture: () => material }];
          const implicit = Format.single_texture && textures.length;
          return [key, face2 ?? { texture: implicit ? "unresolved" : false }];
        }));
        elements.push({ ...target, type: "cube", name: target?.name ?? spec.name, ...data, faces, parent: target?.parent ?? parentOf(spec) });
      }
      const contacts = inspectContacts(elements, 0.01, firstGenerated);
      const reports = results.map((r) => r.report);
      const blockers = reports.flatMap((r) => r.blockers.map((reason) => `${r.name}\uFF1A${reason}`));
      if (contacts.coplanar) blockers.push(`\u540C\u5411\u91CD\u9762 ${contacts.coplanar} \u5904\u672A\u786E\u8BA4\u5185\u85CF\uFF1A${contacts.examples[0]}`);
      fit = { reports, contacts, blockers, generated, unwrapped: plans.slice(first).filter((p) => p.spec.blockout).length };
    }
    return { plans, parents, groups, texture, targets, fit };
  }
  function curve({ op = "fit", page: page2 = 0, ...spec }) {
    check(Number.isInteger(page2) && page2 >= 0, "page \u5E94\u4E3A\u975E\u8D1F\u6574\u6570");
    if (op === "create") {
      check(!page2, "create \u4E0D\u63A5\u53D7\u5206\u9875");
      return edit({ curves: [spec] });
    }
    check(op === "sample" || op === "fit", "curve.op \u5E94\u4E3A sample\u3001fit \u6216 create");
    const fit = op === "fit" ? planEdit({ curves: [{ name: "curve", ...spec }] }).fit : null;
    const items = fit ? fit.generated : curveSample(spec);
    const limit = fit ? 8 : 32, start = page2 * limit;
    check(start < items.length, `page \u8D85\u51FA\u8303\u56F4 0\u2013${Math.ceil(items.length / limit) - 1}`);
    const summary = fit ? { ...fit.reports[0], contacts: fit.contacts, unwrapped: fit.unwrapped, blockers: fit.blockers, canCreate: !fit.blockers.length } : {};
    const output = { ...summary, total: items.length, page: page2, pages: Math.ceil(items.length / limit), [fit ? "cubes" : "points"]: items.slice(start, start + limit) };
    return { text: JSON.stringify(output) };
  }
  function edit(args = {}) {
    check(globalThis.Project && globalThis.Format, "\u6CA1\u6709\u6253\u5F00\u7684\u5DE5\u7A0B\u6216\u7F3A\u5C11\u5DE5\u7A0B\u683C\u5F0F");
    check(!Undo.current_save, "\u7F16\u8F91\u5668\u6709\u672A\u5B8C\u6210\u7684\u4FEE\u6539");
    const { plans, parents, groups, texture, targets, fit } = planEdit(args);
    if (fit?.blockers.length) throw Error(`\u66F2\u7EBF\u672A\u63D0\u4EA4\uFF1A${fit.blockers.join("\uFF1B")}`);
    const aspects = { elements: [...targets], outliner: !!(groups.length || plans.length > targets.size) };
    if (groups.length) aspects.groups = [];
    if (args.uvSize) aspects.uv_mode = true;
    if (texture) Object.assign(aspects, { textures: [], bitmap: true });
    const created = /* @__PURE__ */ new Map();
    function mount(item, spec, list3) {
      list3.push(item);
      const parent = parents.get(spec);
      if (parent) item.addTo(created.get(parent) ?? parent);
      item.init();
      created.set(spec, item);
    }
    Undo.initEdit(aspects);
    try {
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
      for (const { spec, data, materials, target, expected: expected2 } of plans) {
        const cube3 = target ?? new Cube({ name: spec.name, ...data, autouv: 0 });
        if (target) Object.assign(cube3, data);
        for (const key of directions) {
          const f = spec.faces?.[key];
          if (f) {
            if (f.uv !== void 0) cube3.faces[key].uv = [...f.uv];
            if (f.rotation !== void 0) cube3.faces[key].rotation = f.rotation;
          }
          const material = materials[key];
          if (material) cube3.faces[key].texture = (created.get(material) ?? material).uuid;
        }
        if (!target) mount(cube3, spec, aspects.elements);
        if (expected2) for (const key of ["from", "to", "origin", "rotation"]) {
          check(expected2[key].every((v, i) => Math.abs(v - cube3[key]?.[i]) < 1e-6), `${spec.name} \u7684 ${key} \u88AB\u5F53\u524D\u683C\u5F0F\u8C03\u6574\uFF0C\u65E0\u6CD5\u4FDD\u7559\u62DF\u5408\u7ED3\u679C`);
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
      Undo.finishEdit("Blockbench-new: \u7F16\u8F91\u6A21\u578B");
      const unwrapped = plans.filter((p) => p.spec.blockout).length;
      let text = `\u65B0\u589E ${groups.length} \u4E2A\u5206\u7EC4\u3001${plans.length - targets.size} \u4E2A\u65B9\u76D2\u3001${texture ? 1 : 0} \u5F20\u7EB9\u7406\uFF0C\u4FEE\u6539 ${targets.size} \u4E2A\u65B9\u76D2\u3002` + (unwrapped ? `UV \u7A7A\u95F4\u4E0D\u8DB3\uFF0C${unwrapped} \u4E2A\u767D\u6A21\u672A\u5C55\u5F00\u3002` : "");
      if (fit) {
        for (const r of fit.reports) {
          text += `
${r.name} \xB7 ${r.count}/${r.maxCubes} \u76D2\uFF0C`;
          if (r.mode === "disc") text += `\u6B63 ${r.samples} \u8FB9\uFF0C\u8F83\u771F\u5706\u6700\u5927\u5185\u7F29 ${r.metrics.radialError.toFixed(4)}\uFF0C\u5355\u9762\u539A\u5EA6\u8BA9\u5C42 ${r.error.toFixed(4)}\u3002`;
          else if (r.mode === "sphere") text += `\u534A\u7403\u5206\u6BB5 ${r.metrics.sectors.join("/")}\uFF0C\u534A\u5F84\u504F\u5DEE\u4E0A\u754C ${r.error.toFixed(4)}\u3002`;
          else text += `${r.samples} \u91C7\u6837\uFF0C\u504F\u5DEE\u7EA6 ${r.error.toFixed(4)}${r.metrics ? `\uFF0C\u8D8A\u754C/\u7F3A\u5931\u9762\u79EF ${r.metrics.extraArea.toFixed(4)}/${r.metrics.missingArea.toFixed(4)}` : ""}\u3002${r.warnings.join("\uFF1B")}`;
        }
        const c = fit.contacts;
        text += `
\u9759\u6001\u7B5B\u67E5\uFF1A\u5185\u85CF\u540C\u5411\u9762 ${c.hidden}\uFF0C\u5F85\u6838\u91CD\u9762 ${c.coplanar}\u3001\u8FD1\u9762 ${c.near}\u3001\u76F8\u4EA4\u5019\u9009 ${c.intersections} \u5BF9\uFF08\u542B\u642D\u63A5\uFF09\u3002${c.examples.join("\uFF0C")}`;
      }
      return { text };
    } catch (error) {
      try {
        Undo.cancelEdit(true);
      } catch (rollback) {
        throw new Error(`${error.message}\uFF0C\u56DE\u6EDA\u5931\u8D25\uFF1A${rollback.message}`);
      }
      throw error;
    }
  }

  // desktop/motion.js
  var channels = ["position", "rotation", "scale"];
  var interpolations = ["linear", "catmullrom", "bezier", "step"];
  var easings = ["linear", ...["Sine", "Quad", "Cubic"].flatMap((shape2) => ["easeIn", "easeOut", "easeInOut"].map((prefix) => prefix + shape2))];
  var curves = { interpolation: { type: "string", enum: interpolations, description: "linear\u3001catmullrom\u3001bezier\u3001step\u3002" }, easing: { type: "string", enum: easings, description: "\u4EC5 GeckoLib\uFF0C\u4F5C\u7528\u4E8E\u5230\u8FBE\u8BE5\u952E\u7684\u6BB5\u3002" } };
  var pair2 = { type: "array", items: { type: "number" }, minItems: 2, maxItems: 2 };
  var loops = ["once", "loop", "hold"];
  var motionSchema = {
    type: "object",
    additionalProperties: false,
    properties: {
      animation_id: { type: "string", minLength: 1, description: "\u5DF2\u6709\u52A8\u753B\u7684 UUID \u6216\u552F\u4E00\u540D\u79F0\u3002" },
      name: { type: "string", minLength: 1, description: "\u65B0\u52A8\u753B\u540D\u79F0\uFF0C\u81EA\u52A8\u52A0 animation. \u524D\u7F00\u3002\u4E0E animation_id \u4E8C\u9009\u4E00\u3002" },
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
\u6BCF\u8F68\u7528 bone \u6216 controller \u4E8C\u9009\u4E00\u3002controller \u6309\u540D\u79F0\u6216 UUID \u6307\u5B9A\u63A7\u5236\u5668\u6216\u6781\u70B9\u7A7A\u7269\u4F53\uFF0C\u53EA\u5199 position\uFF0C\u76F8\u5BF9\u521D\u59CB\u4F4D\u7F6E\u504F\u79FB\u3002bone \u4E5F\u53EF\u6307\u5B9A\u63A7\u5236\u5668\uFF0C\u540C\u540D\u65F6\u4F18\u5148\u9AA8\u9ABC\u7EC4\u3002IK \u9700\u5728\u5F53\u524D\u52A8\u753B\u7ED9\u63A7\u5236\u5668\u81F3\u5C11\u4E00\u4E2A\u4F4D\u7F6E\u952E\uFF0C\u56FA\u5B9A\u76EE\u6807\u53EF\u5728 0 \u79D2\u5199\u96F6\u504F\u79FB\u3002
\u591A\u9AA8\u52A8\u753B\u5148\u67E5 bb_catalog(name="constraint")\uFF0C\u7528 bb_call(name="constraint",args:{}) \u56DE\u8BFB\u5E76\u590D\u7528\u3002\u8DE8\u94FE\u8DDF\u968F\u7528 copy_position\uFF0C\u6BD4\u4F8B\u6216\u53CD\u5411\u4F20\u52A8\u7528 copy_rotation\uFF0C\u5173\u8282\u6D3B\u52A8\u8303\u56F4\u548C\u6ED1\u8F68\u884C\u7A0B\u7528 limit_rotation / limit_position\u3002\u590D\u5236\u8F74\u53EA\u7ED9\u9A71\u52A8\u7AEF\u6253\u952E\uFF1B\u9650\u4F4D\u8F74\u4ECD\u9700\u52A8\u4F5C\u8F93\u5165\u3002\u7EA6\u675F\u4F5C\u7528\u4E8E\u6574\u4E2A\u5DE5\u7A0B\uFF0C\u4E34\u65F6\u63A5\u89E6\u4E0D\u8981\u7ED1\u6C38\u4E45\u8DDF\u968F\u3002
\u843D\u811A\u652F\u6491\u3001\u6293\u63E1\u3001\u51FB\u6253\u7B49\u6709\u660E\u786E\u672B\u7AEF\u76EE\u6807\u65F6\u7528 IK\uFF1B\u63A7\u5236\u5668\u653E\u5728\u53D7\u63A7\u94FE\u5916\uFF0C\u6309\u9700\u7528 pole \u6307\u5B9A\u8098\u819D\u5F2F\u66F2\u65B9\u5411\u3002\u81EA\u7531\u6446\u52A8\u53EF\u7528 FK\u3002\u5DF2\u6709 upper \u2192 forearm \u2192 hand \u4E09\u7EA7\u7EC4\uFF0Chand \u521D\u59CB\u8F74\u5FC3\u4E3A [4,0,0] \u65F6\uFF1A
\u5148 bb_call\uFF1A{"revision":"1","name":"rig","args":{"items":[{"type":"ik","name":"grip","source":"upper","target":"hand","position":[4,0,0]}]}}
\u518D bb_motion\uFF08\u7528\u6700\u65B0 revision\uFF09\uFF1A{"revision":"2","name":"reach","tracks":[{"controller":"grip","channel":"position","keyframes":[{"time":0,"value":0},{"time":0.5,"value":[0,2,-1]}]}]}
\u7528 bb_render(rig:true) \u68C0\u67E5\u4E2D\u95F4\u5E27\u548C\u63A5\u89E6\u70B9\uFF0C\u786E\u8BA4\u5F53\u524D\u7247\u6BB5\u7684\u76EE\u6807\u6709\u4F4D\u7F6E\u952E\uFF1B\u6781\u70B9\u952E\u4E0D\u80FD\u6FC0\u6D3B\u76EE\u6807\u3002\u4FDD\u7559\u63A7\u5236\u5668\uFF0C\u5BFC\u51FA\u52A8\u753B\u65F6\u518D\u70D8\u7119\u3002
\u539F\u751F Bezier \u7684 handles \u653E\u5728\u8D77\u70B9\u952E\uFF0C\u5305\u542B outgoing \u548C incoming \u63A7\u5236\u70B9\u3002\u8BE5\u952E\u4E0E\u4E0B\u4E00\u952E\u5747\u8BBE bezier\u3002GeckoLib \u7528 linear \u63D2\u503C\u548C\u7EC8\u70B9\u952E easing\uFF0C\u5982 easeInOutSine\u3002\u66FF\u6362\u540C\u4E00\u65F6\u95F4\u7684\u5355\u503C\u952E\u9700 replace:true\u3002\u7701\u7565 length \u65F6\u53D6\u539F\u65F6\u957F\u4E0E\u672C\u6B21\u672B\u952E\u65F6\u95F4\u7684\u8F83\u5927\u503C\uFF0C\u663E\u5F0F\u503C\u4E0D\u53EF\u77ED\u4E8E\u8BE5\u503C\u3002\u5FAA\u73AF\u68C0\u67E5\u9996\u5C3E\u59FF\u6001\uFF0C\u5B8C\u6574\u8F6C\u5708\u53EF\u7528 360\xB0\u3002`;
  function resolve2(items, id, kind) {
    const exact = items.find((item) => item.uuid === id);
    if (exact) return exact;
    const matches = items.filter((item) => item.name === id);
    if (!matches.length) throw new Error(`\u627E\u4E0D\u5230${kind}\u201C${id}\u201D\u3002`);
    if (matches.length > 1) throw new Error(`${kind}\u201C${id}\u201D\u91CD\u540D\uFF0C\u7528 UUID\uFF1A${matches.slice(0, 4).map((item) => item.uuid).join("\u3001")}\u3002`);
    return matches[0];
  }
  var axes2 = ["x", "y", "z"];
  function planTracks(args, animation, gecko) {
    if (!Array.isArray(args.tracks) || !args.tracks.length) throw new Error("tracks \u81F3\u5C11\u9700\u8981 1 \u6761\u8F68\u9053\u3002");
    const seen = /* @__PURE__ */ new Set();
    const controllers = globalThis.NullObject?.all ?? [];
    return args.tracks.map((track, index) => {
      if (track.bone !== void 0 === (track.controller !== void 0)) throw new Error(`tracks[${index}] \u9700\u6307\u5B9A bone \u6216 controller\uFF0C\u4E8C\u9009\u4E00\u3002`);
      const idOrName = track.controller ?? track.bone;
      const control = track.controller !== void 0 || controllers.some((o) => o.uuid === idOrName) || !Group.all.some((o) => o.uuid === idOrName || o.name === idOrName) && controllers.some((o) => o.name === idOrName);
      const group = control ? resolve2(controllers, idOrName, "\u63A7\u5236\u5668") : resolve2(Group.all, idOrName, "\u9AA8\u9ABC");
      const { channel, keyframes } = track;
      const label3 = `${group.name}.${channel}`;
      if (control && channel !== "position") throw new Error(`\u63A7\u5236\u5668 ${label3} \u4EC5\u652F\u6301 position \u901A\u9053\u3002`);
      if (control && group.locked) throw new Error(`\u63A7\u5236\u5668 ${group.name} \u5DF2\u9501\u5B9A\u3002`);
      if (!channels.includes(channel)) throw new Error(`${label3} \u4E0D\u652F\u6301\u901A\u9053\u201C${channel}\u201D\uFF0C\u53EF\u9009 ${channels.join("\u3001")}\u3002`);
      if (!Array.isArray(keyframes) || !keyframes.length) throw new Error(`${label3}.keyframes \u81F3\u5C11\u9700\u8981 1 \u4E2A\u5173\u952E\u5E27\u3002`);
      const id = `${group.uuid}.${channel}`;
      if (seen.has(id)) throw new Error(`${label3} \u91CD\u590D\u3002`);
      seen.add(id);
      const old = animation?.animators[group.uuid]?.[channel] ?? [];
      const keys = keyframes.map(({ time, value, handles, ...options2 }, index2) => {
        if (!Number.isFinite(time) || time < 0 || index2 && time - keyframes[index2 - 1].time < 1e-3) throw new Error(`${label3}.keyframes[${index2}].time=${time}\uFF0C\u9700\u975E\u8D1F\u4E14\u6BD4\u4E0A\u4E00\u952E\u81F3\u5C11\u5927 0.001 \u79D2\u3002`);
        const xyz2 = Array.isArray(value) ? value : [value, value, value];
        if (xyz2.length !== 3 || !xyz2.every(Number.isFinite)) throw new Error(`${label3} ${time}s \u7684 value \u9700\u4E3A\u6709\u9650\u6807\u91CF\u6216 3 \u4E2A\u6709\u9650 XYZ \u6570\u503C\u3002`);
        const matches = old.filter((key) => Math.abs(key.time - time) < 1e-3);
        const existing = matches[0];
        if (matches.length > 1) throw new Error(`${label3} ${time}s \u9644\u8FD1\u6709 ${matches.length} \u4E2A\u5173\u952E\u5E27\uFF0C\u9700\u5148\u5C06\u5B83\u4EEC\u9519\u5F00\u81F3\u5C11 0.001 \u79D2\u3002`);
        if (existing && Math.abs(existing.time - time) > 1e-7) throw new Error(`${label3} ${time}s \u4E0E\u5DF2\u6709\u5173\u952E\u5E27 ${existing.time}s \u95F4\u9694\u4E0D\u8DB3 0.001 \u79D2\u3002`);
        if (existing && !args.replace) throw new Error(`${label3} \u5DF2\u6709 ${time}s \u5173\u952E\u5E27\uFF0C\u66FF\u6362\u9700\u8BBE replace:true\u3002`);
        if (existing && (existing.data_points.length !== 1 || axes2.some((axis) => !Number.isFinite(Number(existing.get(axis)))))) throw new Error(`${label3} ${time}s \u542B\u591A\u503C\u6216\u8868\u8FBE\u5F0F\uFF0Creplace \u4EC5\u652F\u6301\u5355\u503C\u6570\u503C\u952E\u3002`);
        const interpolation2 = options2.interpolation ?? track.interpolation ?? existing?.interpolation ?? "linear";
        const easing = options2.easing ?? track.easing;
        if (!interpolations.includes(interpolation2)) throw new Error(`\u672A\u77E5 interpolation \u201C${interpolation2}\u201D\uFF0C\u53EF\u9009 ${interpolations.join("\u3001")}\u3002`);
        if (gecko && ["bezier", "step"].includes(interpolation2)) throw new Error(`GeckoLib \u4E0D\u652F\u6301 interpolation \u201C${interpolation2}\u201D\uFF0C\u6539\u7528 linear \u548C easing\u3002`);
        if (easing !== void 0 && (!gecko || !easings.includes(easing) || interpolation2 !== "linear")) throw new Error(`easing \u201C${easing}\u201D \u65E0\u6548\uFF0C\u4EC5 GeckoLib \u7684 linear \u63D2\u503C\u652F\u6301 ${easings.join("\u3001")}\u3002`);
        if (handles) {
          const points2 = [handles.outgoing, handles.incoming];
          if (points2.some((p) => !Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite) || p[0] < 0 || p[0] > 1)) throw new Error(`${label3} Bezier handles \u9700\u4E3A [\u65F6\u95F4\u6BD4\u4F8B,\u503C\u6BD4\u4F8B]\uFF0C\u4E24\u9879\u6709\u9650\u6570\u4E14\u65F6\u95F4\u6BD4\u4F8B\u5728 0\u20131\u3002`);
        }
        return { time, xyz: xyz2, interpolation: interpolation2, easing, existing, handles };
      });
      keys.forEach((key, i) => {
        if (!key.handles) return;
        const next = keys[i + 1];
        if (key.interpolation !== "bezier" || next?.interpolation !== "bezier" || old.some((frame2) => frame2.time > key.time && frame2.time < next.time)) throw new Error(`${label3} ${key.time}s \u7684 handles \u5E94\u653E\u5728\u8D77\u70B9\u952E\uFF0C\u9700\u540C\u65F6\u4F20\u5165\u76F8\u90BB\u7684\u7EC8\u70B9\u952E\uFF0C\u4E24\u952E\u5747\u8BBE bezier\u3002`);
        const { outgoing, incoming } = key.handles;
        const duration = next.time - key.time;
        const delta = next.xyz.map((v, j) => v - key.xyz[j]);
        key.right = delta.map((d) => outgoing[1] * d);
        next.left = delta.map((d) => (incoming[1] - 1) * d);
        if (![...key.right, ...next.left].every(Number.isFinite)) throw new Error(`${label3} Bezier \u63A7\u5236\u67C4\u6570\u503C\u6EA2\u51FA\u3002`);
        key.rightTime = duration * outgoing[0];
        next.leftTime = duration * (incoming[0] - 1);
      });
      return { group, channel, keys, label: label3 };
    });
  }
  function writeTrack(animation, { group, channel, keys, label: label3 }, gecko) {
    const animator = animation.getBoneAnimator(group);
    if (!animator) throw new Error(`${label3} \u6CA1\u6709\u53EF\u7528\u7684\u9AA8\u9ABC\u52A8\u753B\u5668\u3002`);
    const quaternion = Format.per_animator_rotation_interpolation ? animator.quaternion_interpolation : Format.quaternion_interpolation;
    if (channel === "rotation" && quaternion && keys.some((key) => ["bezier", "catmullrom"].includes(key.interpolation))) throw new Error(`${label3} \u4F7F\u7528\u56DB\u5143\u6570\u65CB\u8F6C\uFF0C${keys.find((key) => ["bezier", "catmullrom"].includes(key.interpolation)).interpolation} \u63D2\u503C\u65E0\u6548\u3002`);
    for (const key of keys) {
      const { time, interpolation: interpolation2, xyz: xyz2, easing } = key;
      const frame2 = key.existing ?? animator.addKeyframe({ time, channel, interpolation: interpolation2, data_points: [{}] });
      if (!frame2 || !animator[channel].includes(frame2)) throw new Error(`${label3} ${time}s \u5173\u952E\u5E27\u672A\u5199\u5165\u3002`);
      frame2.interpolation = interpolation2;
      if (frame2.uniform && new Set(xyz2).size > 1) frame2.uniform = false;
      axes2.forEach((axis, index) => frame2.set(axis, xyz2[index]));
      if (gecko && (easing !== void 0 || interpolation2 !== "linear")) {
        frame2.easing = easing;
        frame2.easingArgs = void 0;
      }
      for (const side of ["left", "right"]) {
        if (!key[side]) continue;
        frame2.bezier_linked = false;
        frame2[`bezier_${side}_time`] = Array(3).fill(key[side + "Time"]);
        frame2[`bezier_${side}_value`] = key[side];
      }
    }
    if (animation.loop !== "loop") return;
    const ordered = [...animator[channel]].sort((a, b) => a.time - b.time);
    const start = ordered[0], end = ordered.at(-1);
    if ([start, end].some((key) => key.data_points.length !== 1)) return `${label3} \u9996\u5C3E\u542B\u591A\u503C\uFF0C\u9700\u6838\u5BF9\u5FAA\u73AF\u63A5\u7F1D`;
    for (const axis of axes2) {
      const diff = Number(end.get(axis)) - Number(start.get(axis));
      if (!Number.isFinite(diff)) return `${label3} \u9996\u5C3E\u542B\u8868\u8FBE\u5F0F\uFF0C\u9700\u6838\u5BF9\u5FAA\u73AF\u63A5\u7F1D`;
      const gap = channel === "rotation" ? diff - 360 * Math.round(diff / 360) : diff;
      if (Math.abs(gap) > 1e-6) return `${label3} \u9996\u5C3E ${channel} \u4E0D\u4E00\u81F4\uFF0C\u5FAA\u73AF\u53EF\u80FD\u8DF3\u53D8`;
    }
  }
  function motion(args) {
    if (!globalThis.Project || !globalThis.Format?.animation_mode) throw new Error("\u5F53\u524D\u5DE5\u7A0B\u683C\u5F0F\u4E0D\u652F\u6301\u52A8\u753B\u3002");
    if (Boolean(args.name) === Boolean(args.animation_id)) throw new Error("name \u4E0E animation_id \u4E8C\u9009\u4E00\uFF1A\u65B0\u5EFA\u7528 name\uFF0C\u4FEE\u6539\u7528 animation_id\u3002");
    if (args.loop !== void 0 && !loops.includes(args.loop)) throw new Error(`loop \u201C${args.loop}\u201D \u65E0\u6548\uFF0C\u53EF\u9009 ${loops.join("\u3001")}\u3002`);
    const creating = !args.animation_id;
    const name = creating ? args.name.trim().replace(/^(?!animation\.)/, "animation.") : void 0;
    if (creating && (name === "animation." || Animation.all.some((item) => item.name === name))) throw new Error(name === "animation." ? "name \u4E0D\u80FD\u4E3A\u7A7A\u3002" : `\u52A8\u753B\u201C${name}\u201D\u5DF2\u5B58\u5728\uFF0C\u4FEE\u6539\u8BF7\u7528 animation_id\u3002`);
    let target = creating ? null : resolve2(Animation.all, args.animation_id, "\u52A8\u753B");
    const gecko = Format.id === "geckolib_model";
    const tracks = planTracks(args, target, gecko);
    const latest = tracks.reduce((max, track) => Math.max(max, track.keys.at(-1).time), target?.length ?? 0);
    const length3 = args.length ?? latest;
    if (!Number.isFinite(length3) || length3 < latest || length3 > 1e4) throw new Error(`length=${length3} \u79D2\uFF0C\u53EF\u7528\u8303\u56F4 ${latest}\u201310000 \u79D2\uFF08\u6309\u539F\u65F6\u957F\u548C\u672B\u952E\u65F6\u95F4\u8BA1\u7B97\uFF09\u3002`);
    if (Undo.current_save) throw new Error("\u7F16\u8F91\u5668\u6709\u672A\u5B8C\u6210\u7684\u4FEE\u6539\u3002");
    const animations = creating ? [] : [target];
    const warnings = [];
    const previous = target && { length: target.length, loop: target.loop, ids: Object.keys(target.animators) };
    Undo.initEdit({ animations });
    try {
      if (creating) {
        target = new Animation({ name, loop: args.loop ?? "once", length: length3 });
        animations.push(target);
        target.add(false);
      }
      target.length = length3;
      if (args.loop) target.loop = args.loop;
      for (const track of tracks) {
        const warning = writeTrack(target, track, gecko);
        if (warning) warnings.push(warning);
      }
      if (creating) target.calculateSnappingFromKeyframes?.();
      const fps = target.snapping;
      if (fps && tracks.some((track) => track.keys.some(({ time }) => Math.abs(time * fps - Math.round(time * fps)) > 0.01))) warnings.push(`\u90E8\u5206\u5173\u952E\u5E27\u4E0D\u5728 ${fps} fps \u7F51\u683C\uFF0C\u5BFC\u51FA\u53EF\u80FD\u53D6\u6574`);
      Undo.finishEdit(`\u52A8\u753B ${target.name}`, { animations });
    } catch (error) {
      try {
        Undo.cancelEdit(true);
        if (creating && Animation.all.includes(target)) target.remove(false);
        if (previous) {
          target.length = previous.length;
          target.loop = previous.loop;
          for (const id of Object.keys(target.animators)) if (!previous.ids.includes(id)) target.removeAnimator(id);
        }
      } catch (rollback) {
        throw new Error(`${error.message}\uFF0C\u64A4\u9500\u5931\u8D25\uFF1A${rollback.message}`);
      }
      throw error;
    }
    const count = tracks.reduce((sum, track) => sum + track.keys.length, 0);
    const result = { text: `\u5DF2${creating ? "\u521B\u5EFA" : "\u66F4\u65B0"}\u52A8\u753B ${target.name} ${target.uuid} \xB7 ${length3}s ${target.loop} \xB7 ${tracks.length}\u8F68 ${count}\u952E${warnings.length ? "\u3002" + warnings.slice(0, 4).join("\u3002") : ""}` };
    const mapped = gecko && Project[mappingKey];
    const report = Format.bone_rig && rigReport(Project, target);
    if (report?.preview || report?.advisory) result.text += `
${report.text}`;
    if (mapped || report?.preview) {
      const keys = [...new Set(tracks.flatMap((t) => t.keys.map((k) => k.time)))].sort((a, b) => a - b);
      const times = keys.length <= 3 ? keys : [keys[0], keys[Math.floor(keys.length / 2)], keys.at(-1)];
      if (mapped) {
        result.firstPersonPreview = { thirdPerson: true, scanAim: true, animation_id: target.uuid, times, width: 512, height: 288 };
        result.text += `
\u7B2C\u4E00\u3001\u7B2C\u4E09\u4EBA\u79F0\u53C2\u8003 \xB7 ${times.join("\u3001")} \u79D2\u3002\u7784\u51C6\u548C\u51FB\u53D1\u524D\u540E\u7528 bb_render \u52A0\u5BC6\u91C7\u6837\u68C0\u67E5\u51C6\u661F\u3002`;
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
    const unit2 = Math.max(1, Math.round(size2 / 330));
    const radius2 = Math.max(7, Math.round(size2 / 40));
    const gap = Math.max(2, unit2 * 2);
    const cx = x + width / 2, cy = y + height / 2;
    const weight = Math.max(2, unit2);
    const previous = ctx.fillStyle;
    for (const edge of [1, 0]) {
      ctx.fillStyle = edge ? "#10141ded" : "#ffffff";
      const w = weight + 2 * edge, h = radius2 - gap + 2 * edge;
      for (const start of [-radius2, gap]) {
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

  // desktop/rig-animation.js
  function preservePose(clip) {
    const time = Timeline.time;
    const tracks = { ...clip.animators };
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
      for (const key of Object.keys(clip.animators)) if (!Object.hasOwn(tracks, key)) delete clip.animators[key];
      Object.assign(clip.animators, tracks);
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
      Animator.stackAnimations([clip], false, {}, { effects: false });
      for (const track of ikTracks) {
        const { rotation } = track.group.mesh;
        if (track.lastIK) for (const axis of axes3) {
          const turn = 2 * Math.PI;
          const delta = track.lastIK[axis] - rotation[axis];
          if (Math.abs(delta) > Math.PI) rotation[axis] += turn * Math.round(delta / turn);
        }
        track.lastIK = rotation.clone();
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
    for (const [group, channels2] of scope) {
      if (Group.all.filter((g) => g.name === group.name).length !== 1) throw Error(`\u5BFC\u51FA\u9700\u8981\u552F\u4E00\u9AA8\u540D\uFF1A${group.name}`);
      for (const channel of channels2) tracks.push({ group, channel, ik: channel === "rotation" && ikBones.has(group), keys: {} });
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
  var axes3 = ["x", "y", "z"];
  function sampleTrack(track, time) {
    const { group, channel } = track;
    const mesh = group.mesh;
    const rest = mesh["fix_" + channel];
    const rotation = channel === "rotation";
    const value = axes3.map((axis, i) => {
      let v = mesh[channel][axis] - rest[axis];
      if (rotation) v *= 180 / Math.PI;
      if (i === 0 || rotation && i === 1) v = -v;
      if (!Number.isFinite(v)) throw Error(`\u9AA8\u9ABC\u300C${group.name}\u300D${time}s \u7684 ${channel} \u65E0\u6548`);
      return +v.toFixed(6);
    });
    const stamp = String(+time.toFixed(6));
    track.keys[stamp.includes(".") ? stamp : stamp + ".0"] = value;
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
    const gap = tip.model.distanceTo(control.model);
    const beyond = demand > 1 + 1e-5;
    return {
      root,
      tip,
      control,
      joints,
      gap,
      stretch,
      beyond,
      color: beyond ? over : demand >= 0.9 ? taut : slack,
      selected: n.selected || joints.some((p) => p.node.selected) || points2.get(n.ik_pole)?.node.selected
    };
  }
  function limitReached(node, rule) {
    const rotation = rule.type === "limit_rotation";
    const key = rotation ? "rotation" : "position";
    const rest = node.mesh["fix_" + key];
    if (!rest) return false;
    return [...rule.axes].some((axis) => {
      const i = "xyz".indexOf(axis);
      const value = (node.mesh[key][axis] - rest[axis]) * (rotation ? 180 / Math.PI : 1);
      return value <= (rule.min?.[i] ?? -Infinity) + 1e-5 || value >= (rule.max?.[i] ?? Infinity) - 1e-5;
    });
  }
  function drawBones(preview, layer) {
    const { clientWidth: w, clientHeight: h, offsetLeft, offsetTop } = preview.canvas;
    if (!w || !h) return;
    const scale2 = preview.offscreen ? 1 : window.devicePixelRatio || 1;
    if (layer.width !== Math.round(w * scale2) || layer.height !== Math.round(h * scale2)) {
      layer.width = Math.round(w * scale2);
      layer.height = Math.round(h * scale2);
      layer.style.width = w + "px";
      layer.style.height = h + "px";
    }
    layer.style.left = offsetLeft + "px";
    layer.style.top = offsetTop + "px";
    const ctx = layer.getContext("2d");
    ctx.setTransform(scale2, 0, 0, scale2, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = ctx.lineJoin = "round";
    const points2 = /* @__PURE__ */ new Map(), chains = [];
    const inverse = Project.model_3d?.matrixWorld.clone().invert();
    const controls2 = new Set(NullObject.all);
    for (const n of Project.elements ?? []) if (n instanceof NullObject) controls2.add(n);
    for (const node of [...Group.all, ...Locator.all, ...globalThis.ArmatureBone?.all ?? [], ...controls2]) {
      if (node.visibility === false || !node.mesh) continue;
      const model = new THREE.Vector3().setFromMatrixPosition(node.mesh.matrixWorld);
      const p = model.clone().project(preview.camera);
      if (!(p.z >= -1 && p.z <= 1) || !Number.isFinite(p.x + p.y)) continue;
      if (inverse) model.applyMatrix4(inverse);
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
    let label3;
    for (const { root, tip, control, gap, stretch, beyond, selected, color: color2 } of chains) {
      if (gap >= 5e-3) line(tip, control, beyond ? over : taut, [2, 4], 3);
      arrow(root, control, color2, selected ? 2.5 : 1.5, stretch >= 98 ? 7 : 0);
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 9, 0, Math.PI * 2);
      stroke(color2);
      const priority = control.node.selected ? 4 : selected ? 3 : beyond ? 2 : 1;
      if ((selected || preview.offscreen) && (!label3 || priority > label3.priority)) {
        const miss = gap >= 5e-3 ? ` \xB7 ${beyond ? "\u8D85\u8DDD" : "\u5DEE"} ${+gap.toFixed(2)}` : "";
        label3 = { p: control, color: color2, text: `\u4F38\u5C55 ${stretch}%${miss}`, priority };
      }
    }
    const rules = Project[constraintKey];
    if (Array.isArray(rules)) for (const rule of rules) {
      const p = points2.get(rule?.bone);
      if (!p || typeof rule.axes !== "string" || typeof rule.type !== "string") continue;
      const source = points2.get(rule.source);
      const rotation = rule.type.endsWith("rotation");
      if (rule.source) {
        if (!source) continue;
        arrow(source, p, follow, 1.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, -Math.PI * 0.8, Math.PI * 0.8);
        stroke(follow, 1.5);
        if (!label3 && (p.node.selected || source.node.selected)) label3 = { p, color: follow, text: `${rotation ? "\u590D\u5236\u65CB\u8F6C" : "\u4F4D\u7F6E\u8DDF\u968F"} ${rule.axes.toUpperCase()}` };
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
        if (!label3 && p.node.selected) label3 = { p, color: color2, text: `${rotation ? "\u65CB\u8F6C" : "\u4F4D\u79FB"}\u9650\u4F4D ${rule.axes.toUpperCase()}${hit ? " \xB7 \u5230\u9650" : ""}` };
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
    if (label3 && w > 60 && h > 30) {
      const { p, color: color2, text } = label3;
      ctx.font = "600 12px sans-serif";
      ctx.textBaseline = "middle";
      const width = Math.min(w - 8, Math.ceil(ctx.measureText(text).width) + 18);
      const x = Math.max(4, Math.min(w - width - 4, p.x + 12));
      const y = Math.max(4, Math.min(h - 26, p.y < 36 ? p.y + 12 : p.y - 34));
      ctx.fillStyle = "#101d2bf0";
      ctx.fillRect(x, y, width, 22);
      ctx.fillStyle = color2;
      ctx.fillRect(x, y, 3, 22);
      ctx.fillText(text, x + 10, y + 11, width - 16);
    }
  }

  // desktop/render.js
  var renderSchema = {
    type: "object",
    properties: {
      fps: { type: "integer", minimum: 3, maximum: 24, description: "GIF \u5E27\u7387\uFF0C\u9ED8\u8BA4 20\u3002\u4F20 .gif \u8DEF\u5F84\u548C animation_id\uFF0C\u5355\u89C6\u89D2\uFF1Btimes \u53EF\u586B [\u8D77\u79D2,\u6B62\u79D2]\u3002" },
      animation_id: { type: "string", minLength: 1, description: "\u52A8\u753B\u540D\u79F0\u6216 UUID\u3002" },
      times: { type: "array", items: { type: "number", minimum: 0 }, minItems: 1, maxItems: 64, description: "\u91C7\u6837\u65F6\u95F4\uFF08\u79D2\uFF09\uFF0C1\u201364 \u9879\uFF0C\u7701\u7565\u65F6\u7528\u5F53\u524D\u65F6\u95F4\u8F74\u4F4D\u7F6E\u6216\u52A8\u753B 0 \u79D2\u3002" },
      width: { type: "integer", minimum: 128, maximum: 1024, description: "\u5355\u5E27\u5BBD\u5EA6\uFF08\u50CF\u7D20\uFF09\uFF0C128\u20131024\u3002\u9ED8\u8BA4 384\uFF0C\u7B2C\u4E00\u4EBA\u79F0 640\u3002" },
      height: { type: "integer", minimum: 128, maximum: 1024, description: "\u5355\u5E27\u9AD8\u5EA6\uFF08\u50CF\u7D20\uFF09\uFF0C128\u20131024\u3002\u9ED8\u8BA4 384\uFF0C\u7B2C\u4E00\u4EBA\u79F0 360\u3002" },
      columns: { type: "integer", minimum: 1, maximum: 8, default: 3, description: "\u62FC\u56FE\u5217\u6570\uFF0C1\u20138\u3002" },
      firstPerson: { type: "boolean", description: "\u6620\u5C04\u81C2\u7684\u56FA\u5B9A\u900F\u89C6\u4E0E\u51C6\u661F\u906E\u6321\u91C7\u6837\uFF0C\u4E0E views \u4E92\u65A5\u3002" },
      thirdPerson: { type: "boolean", description: "\u540C\u4E00\u8F68\u9053\u6620\u5C04\u81F3\u7AD9\u59FF\u73A9\u5BB6\uFF0C\u652F\u6301 views\uFF1B\u4E5F\u53EF\u540C\u65F6\u5F00 firstPerson \u4F5C\u4E24\u6392\u5BF9\u7167\u3002" },
      views: { type: "object", minProperties: 1, maxProperties: 4, description: "1\u20134 \u4E2A\u76F8\u673A\u65B9\u5411\u3002\u952E\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001_ \u6216 -\u3002\u503C\u4E3A\u4ECE\u6A21\u578B\u4E2D\u5FC3\u6307\u5411\u76F8\u673A\u7684\u975E\u96F6 [x,y,z]\u3002", additionalProperties: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 } },
      background: { type: "string", description: "\u62FC\u56FE\u80CC\u666F\u989C\u8272\uFF0C\u5982 #20242a\u3002\u7701\u7565\u65F6\u81EA\u52A8\u9009\u62E9\u3002" },
      rig: { type: "boolean", description: "\u663E\u793A\u9AA8\u9ABC\u3001IK \u7275\u5F15\u65B9\u5411\u548C\u4F38\u5C55\u72B6\u6001\u53E0\u5C42\u3002\u4E0E firstPerson:true\u3001thirdPerson:true \u4E92\u65A5\uFF0C\u9700\u5355\u72EC\u53D6\u666E\u901A\u9AA8\u67B6\u5E27\u3002" }
    },
    required: []
  };
  var renderHelp = `\u8FD4\u56DE\u5F53\u524D\u5DE5\u7A0B\u7684 PNG \u62FC\u56FE\u3002\u6BCF\u5E27\u5BBD\u9AD8 128\u20131024 \u50CF\u7D20\uFF0Ctimes \u4E3A 1\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF0Cviews \u4E3A 1\u20134 \u4E2A\u975E\u96F6\u65B9\u5411 [x,y,z]\u3002\u6BCF\u4E2A\u89C6\u89D2\u72EC\u7ACB\u53D6\u666F\uFF0C\u540C\u4E00\u89C6\u89D2\u5171\u7528\u5404\u5E27\u8303\u56F4\u3002\u8BBE\u7F6E rig:true \u53EF\u67E5\u770B\u9AA8\u9ABC\u548C IK \u4F38\u5C55\u53E0\u5C42\u3002
\u793A\u4F8B\uFF1A{"animation_id":"animation.idle","times":[0,0.4,0.8],"columns":3,"views":{"front":[0,0,-1],"side":[1,0,0]}}
\u4EC5\u4F20 animation_id \u4ECE 0 \u79D2\u91C7\u6837\u3002\u7701\u7565 animation_id \u548C times \u65F6\u622A\u5F53\u524D\u753B\u9762\u3002
\u5F55\u5236\uFF1A{"animation_id":"animation.idle","path":"idle.gif","fps":20}\u30023\u201324 fps\uFF0C\u9ED8\u8BA4 20\uFF1B\u5355\u89C6\u89D2\uFF0C\u4E0D\u4F20 columns\u3002\u9ED8\u8BA4\u6574\u6BB5\uFF0Ctimes:[\u8D77\u79D2,\u6B62\u79D2] \u5DE6\u95ED\u53F3\u5F00\u3002\u8D85\u8FC7 240 \u5E27\u6216 6400 \u4E07\u603B\u50CF\u7D20\u5206\u6BB5\u5F55\u5236\u3002
rig:true \u4E0E firstPerson:true\u3001thirdPerson:true \u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u4FDD\u7559\u76F8\u540C animation_id\u3001times\uFF0C\u53BB\u6389\u4E24\u4E2A\u6620\u5C04\u6807\u8BB0\u540E\u5355\u72EC\u8C03\u7528 bb_render(rig:true)\u3002
GeckoLib \u6620\u5C04\u81C2\u5148\u67E5 bb_catalog(name="first_person") \u6216 bb_catalog(name="third_person")\u3002firstPerson:true \u56FA\u5B9A\u955C\u5934\u5E76\u68C0\u67E5\u51C6\u661F\uFF1BthirdPerson:true \u7528\u7AD9\u59FF\u73A9\u5BB6\u5E76\u652F\u6301 views\uFF1B\u540C\u65F6\u4F20\u4E24\u4E2A true \u53EF\u540C\u523B\u5BF9\u7167\u4E24\u89C6\u89D2\uFF0C\u4E0D\u80FD\u4F20 views\u3002\u7528 third_person \u7684 show \u5BF9\u7167\u5F53\u524D\u7AD9\u59FF\u77E9\u9635\uFF0Ccode \u53D6\u73A9\u5BB6\u5C42\u63A5\u5165\u4EE3\u7801\u3002`;
  var DEFAULT_VIEWS = { front: [0, 0, -1] };
  var DEFAULT_SIZE = 384;
  var MAX_PIXELS = 16777216;
  function validate(args) {
    const options2 = args ?? {};
    if (options2.firstPerson !== void 0 && typeof options2.firstPerson !== "boolean") throw Error("firstPerson \u9700\u4E3A\u5E03\u5C14\u503C");
    if (options2.thirdPerson !== void 0 && typeof options2.thirdPerson !== "boolean") throw Error("thirdPerson \u9700\u4E3A\u5E03\u5C14\u503C");
    if (options2.rig !== void 0 && typeof options2.rig !== "boolean") throw Error("rig \u9700\u4E3A\u5E03\u5C14\u503C");
    if (options2.rig && (options2.firstPerson || options2.thirdPerson)) throw Error("rig:true \u4E0E\u6620\u5C04\u89C6\u89D2\u4E92\u65A5\u3002\u67E5\u9AA8\u67B6\u8BF7\u4FDD\u7559\u76F8\u540C animation_id\u3001times\uFF0C\u4E0D\u4F20 firstPerson\u3001thirdPerson\uFF0C\u5355\u72EC\u8C03\u7528 bb_render(rig:true)\u3002");
    if (options2.firstPerson && (options2.views !== void 0 || options2.fitHeight)) throw Error("firstPerson \u4E0E views\u3001fitHeight \u4E92\u65A5");
    const width = options2.width ?? (options2.firstPerson ? 640 : DEFAULT_SIZE);
    const height = options2.height ?? (options2.firstPerson ? 360 : DEFAULT_SIZE);
    const views = options2.views ?? (options2.thirdPerson ? { player: thirdView } : DEFAULT_VIEWS);
    const times = options2.times ?? [options2.animation_id !== void 0 ? 0 : Timeline.time];
    const paired = options2.firstPerson && options2.thirdPerson;
    const requestedColumns = options2.columns ?? (paired ? Math.min(times.length, 3) : 3);
    if (!Number.isInteger(width) || width < 128 || width > 1024 || !Number.isInteger(height) || height < 128 || height > 1024) {
      throw new Error(`width=${width}\u3001height=${height}\uFF0C\u5E27\u5BBD\u9AD8\u9700\u4E3A 128\u20131024 \u50CF\u7D20\u6574\u6570\u3002`);
    }
    if (!Number.isInteger(requestedColumns) || requestedColumns < 1 || requestedColumns > 8) throw new Error(`columns=${requestedColumns}\uFF0C\u62FC\u56FE\u5217\u6570\u9700\u4E3A 1\u20138\u3002`);
    if (!Array.isArray(times) || times.length < 1 || times.length > 64 || times.some((time) => !Number.isFinite(time) || time < 0)) {
      throw new Error(`times \u9700\u542B 1\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF0C\u6536\u5230 ${Array.isArray(times) ? times.length : typeof times} \u9879\u3002`);
    }
    const entries = Object.entries(views);
    const { minProperties, maxProperties } = renderSchema.properties.views;
    if (entries.length < minProperties || entries.length > maxProperties) throw new Error(`views \u6709 ${entries.length} \u9879\uFF0C\u9700\u4E3A 1\u20134 \u4E2A\u76F8\u673A\u65B9\u5411\u3002`);
    for (const [name, direction] of entries) {
      if (!/^[a-z][a-z0-9_-]*$/i.test(name)) throw new Error(`views \u952E\u201C${name}\u201D\u9700\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001_ \u6216 -\u3002`);
      if (!Array.isArray(direction) || direction.length !== 3 || !direction.every(Number.isFinite)) throw new Error(`views.${name} \u9700\u4E3A 3 \u4E2A\u6709\u9650\u6570 [x,y,z]\u3002`);
      if (Math.hypot(...direction) === 0) throw new Error(`views.${name} \u65B9\u5411\u4E0D\u80FD\u4E3A [0,0,0]\u3002`);
    }
    if (/\.gif$/i.test(options2.path)) {
      if (!options2.animation_id || paired || entries.length !== 1 || options2.columns !== void 0) throw Error("GIF \u9700 animation_id \u548C\u5355\u4E00\u89C6\u89D2\uFF0C\u4E0D\u4F20 columns\u3002");
      const fps = options2.fps ?? 20;
      if (!Number.isInteger(fps) || fps < 3 || fps > 24) throw Error("GIF fps \u9700\u4E3A 3\u201324 \u7684\u6574\u6570");
      return { width, height, columns: 1, rows: 1, views: entries, times, background: options2.background, rig: options2.rig, fps };
    }
    if (options2.fps !== void 0) throw Error("fps \u4EC5\u7528\u4E8E .gif \u8DEF\u5F84");
    const cells = times.length * (entries.length + (paired ? 1 : 0));
    const columns = Math.min(paired ? times.length : cells, requestedColumns);
    const rows = paired ? 2 * Math.ceil(times.length / columns) : Math.ceil(cells / columns);
    const sheetHeight = (height + 24) * rows;
    if (sheetHeight > 16384) throw new Error(`\u62FC\u56FE\u9AD8\u5EA6 ${sheetHeight} \u8D85\u8FC7 16384 \u50CF\u7D20\uFF0C\u589E\u5927 columns \u6216\u51CF\u5C11\u91C7\u6837\u5E27\u6570\u3002`);
    if (width * columns * sheetHeight > MAX_PIXELS) throw new Error(`\u62FC\u56FE ${columns * width}\xD7${sheetHeight} \u8D85\u8FC7 ${MAX_PIXELS} \u50CF\u7D20\uFF0C\u51CF\u5C0F width\u3001height \u6216\u5206\u6279\u4F20 times\u3002`);
    return { width, height, columns, rows, views: entries, times, background: options2.background, rig: options2.rig === true };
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
    const options2 = validate(args);
    const { fps } = options2;
    const module = fps && await Promise.resolve().then(() => __toESM(require_gifenc(), 1));
    const codec = module?.GIFEncoder ? module : module?.default;
    const gif = fps && codec.GIFEncoder();
    let backdrop = options2.background;
    let clip = args.times ? Animation.selected : null;
    if (args.animation_id !== void 0) {
      const id = args.animation_id;
      if (typeof id !== "string" || !id.trim()) throw new Error("animation_id \u9700\u4E3A\u975E\u7A7A\u52A8\u753B\u540D\u79F0\u6216 UUID\u3002");
      clip = Animation.all.find((animation) => animation.uuid === id);
      if (!clip) {
        const matches = Animation.all.filter((animation) => animation.name === id);
        if (matches.length > 1) throw new Error(`\u52A8\u753B\u201C${id}\u201D\u91CD\u540D\uFF0C\u7528 UUID\u3002`);
        if (!matches.length) throw new Error(`\u627E\u4E0D\u5230\u52A8\u753B\u201C${id}\u201D\u3002`);
        clip = matches[0];
      }
    }
    if (!clip && args.times) throw new Error("\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u52A8\u753B\uFF0C\u91C7\u6837 times \u9700\u6307\u5B9A animation_id\u3002");
    if (clip?.length > 0 && options2.times.some((time) => time > clip.length)) {
      const time = options2.times.find((value) => value > clip.length);
      throw new Error(`times \u4E2D\u7684 ${time}s \u8D85\u51FA\u52A8\u753B\u201C${clip.name}\u201D\u8303\u56F4 0\u2013${clip.length}s\u3002`);
    }
    if (gif) {
      const [start, end] = args.times ?? [0, clip.length];
      if (args.times && args.times.length !== 2 || !Number.isFinite(end) || end <= start || end > clip.length) throw Error("GIF \u9700\u6B63\u65F6\u957F\u52A8\u753B\u6216\u8303\u56F4\u5185 times:[\u8D77\u79D2,\u6B62\u79D2]");
      const count = Math.max(1, Math.ceil((end - start) * fps - 1e-8));
      if (count > 240 || count * options2.width * options2.height > 64e6) throw Error("GIF \u8D85\u8FC7 240 \u5E27\u6216 6400 \u4E07\u603B\u50CF\u7D20\uFF0C\u8BF7\u7528 times \u5206\u6BB5\u6216\u964D\u4F4E\u5C3A\u5BF8\u3002");
      options2.times = Array.from({ length: count }, (_, i) => start + i / fps);
    }
    const restorePose = clip && preservePose(clip);
    const originalBackground = Canvas.scene.background;
    const sheet = document.createElement("canvas");
    const context = sheet.getContext("2d");
    const labels = [];
    const coverage = [];
    const gaps = [];
    const matrices = [];
    let aimScan = "";
    let failure;
    let first, third;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    try {
      if (args.firstPerson) first = createMappedScene(Project, false, args.firstAdjust);
      if (args.thirdPerson) third = createMappedScene(Project, true, args.thirdAdjust);
      if (!first && !third) Canvas.scene.background = null;
      const seek = (time) => {
        if (clip) {
          evaluatePose(clip, time);
          Animator.displayMeshDeformation();
        }
        Canvas.scene.updateMatrixWorld(true);
      };
      const views = first && !third ? [] : options2.views.map(([name, direction]) => {
        const camera = new THREE.OrthographicCamera();
        camera.position.fromArray(direction).normalize();
        if (!direction[0] && !direction[2]) camera.up.set(0, 0, -1);
        camera.lookAt(0, 0, 0);
        camera.updateMatrixWorld(true);
        return { name: third ? args.views ? `\u7B2C\u4E09\u4EBA\u79F0 \xB7 ${name}` : "\u7B2C\u4E09\u4EBA\u79F0" : name, camera, bounds: new THREE.Box3(), frame: third };
      });
      const transform2 = new THREE.Matrix4();
      const box = new THREE.Box3();
      if (views.length) for (const time of options2.times) {
        seek(time);
        const include = (mesh) => {
          if (!mesh?.geometry || mesh.visible === false) return;
          mesh.geometry.computeBoundingBox();
          for (const { camera, bounds } of views) {
            transform2.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
            bounds.union(box.copy(mesh.geometry.boundingBox).applyMatrix4(transform2));
          }
        };
        const includePoint = (mesh) => {
          if (!options2.rig || !mesh) return;
          for (const { camera, bounds } of views) {
            const point2 = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
            bounds.expandByPoint(point2);
          }
        };
        if (third) {
          const gap = third.sync();
          if (args.matrices) matrices.push({ time: clip ? time : "\u5F53\u524D", ...third.reference(gap) });
          if (gap !== void 0) gaps.push(`${Number(time.toFixed(3))}s ${gap.toFixed(2)}`);
          third.scene.updateMatrixWorld(true);
          third.scene.traverseVisible(include);
        } else for (const node of Project.elements ?? Cube.all) {
          if (!node.constructor.behavior?.hide_in_screenshot && node.type !== "null_object") include(node.mesh);
        }
        if (options2.rig && !third) {
          const controls2 = new Set(NullObject.all);
          for (const node of Project.elements ?? []) if (node instanceof NullObject) controls2.add(node);
          const nodes = [...Group.all, ...Locator.all, ...controls2];
          const byId = new Map(nodes.map((node) => [node.uuid, node]));
          const resolve3 = (ref) => typeof ref === "string" ? byId.get(ref) : ref;
          for (const control of controls2) {
            includePoint(control.mesh);
            let chain;
            try {
              chain = control.constructor.animator?.getIKChain(control);
            } catch {
            }
            for (const joint of chain?.bones ?? []) includePoint(joint.mesh);
            for (const ref of [control.ik_target, control.ik_pole]) includePoint(resolve3(ref)?.mesh);
          }
        }
      }
      if (views[0]?.bounds.isEmpty()) throw new Error("\u5F53\u524D\u5DE5\u7A0B\u6CA1\u6709\u53EF\u6E32\u67D3\u7684\u51E0\u4F55\u4F53\u3002");
      if (first) views.unshift({ name: `\u7B2C\u4E00\u4EBA\u79F0 \xB7 ${first.camera.fov}\xB0`, camera: first.camera, frame: first });
      const { width, columns } = options2;
      let height = options2.height;
      if (args.fitHeight) {
        const heights = views.map(({ bounds }) => {
          const size2 = bounds.getSize(new THREE.Vector3());
          return Math.ceil(width * size2.y / Math.max(size2.x, 1e-6));
        });
        height = Math.min(height, Math.max(128, ...heights));
      }
      sheet.width = columns * width;
      sheet.height = gif ? height : options2.rows * (height + 24);
      for (const { name, camera, bounds, frame: frame2 } of views) {
        const eyes = !!first && frame2 === first;
        const frameWidth = eyes ? Math.round(Math.min(width, height * camera.aspect)) : width;
        const frameHeight = eyes ? Math.round(Math.min(height, width / camera.aspect)) : height;
        renderer.setSize(frameWidth, frameHeight, false);
        if (eyes && args.scanAim === true && clip?.length > 0) {
          const extra = scanTimes(options2.times, clip.length);
          const sample = document.createElement("canvas");
          sample.width = frameWidth;
          sample.height = frameHeight;
          const ctx = sample.getContext("2d", { willReadFrequently: true });
          ctx.globalCompositeOperation = "copy";
          const hits = [];
          for (const time of extra) {
            seek(time);
            frame2.sync();
            renderer.render(frame2.scene, camera);
            ctx.drawImage(renderer.domElement, 0, 0);
            const aim = aimCoverage(ctx, 0, 0, frameWidth, frameHeight);
            if (aim.blocked) hits.push(`${Number(time.toFixed(3))}s ${aim.percent}%`);
          }
          if (extra.length) aimScan = `\u989D\u5916\u62BD\u67E5 ${extra.length} \u5E27\uFF1A${hits.length ? "\u538B\u51C6\u661F " + hits.join("\uFF1B") : "\u672A\u547D\u4E2D\u4E2D\u5FC3"}`;
        }
        if (!eyes) {
          const center = bounds.getCenter(new THREE.Vector3());
          const size2 = bounds.getSize(new THREE.Vector3());
          const scale2 = Math.max(size2.x / width, size2.y / height, 1e-8) / 0.92;
          camera.left = center.x - width * scale2 / 2;
          camera.right = center.x + width * scale2 / 2;
          camera.top = center.y + height * scale2 / 2;
          camera.bottom = center.y - height * scale2 / 2;
          camera.translateZ(bounds.max.z + 1);
          camera.near = 0.01;
          camera.far = size2.z + 2;
          camera.updateProjectionMatrix();
        }
        for (const time of options2.times) {
          seek(time);
          const stamp = `${Number(time.toFixed(3))}s`;
          let renderError;
          let rendered = false;
          if (frame2) {
            frame2.sync();
            renderer.render(frame2.scene, camera);
            rendered = true;
          } else Canvas.withoutGizmos(() => {
            try {
              renderer.render(Canvas.scene, camera);
              rendered = true;
            } catch (error) {
              renderError = error;
            }
          });
          if (renderError) throw renderError;
          if (!rendered || renderer.getContext().isContextLost()) throw new Error("Blockbench \u79BB\u5C4F\u6E32\u67D3\u5668\u5931\u8D25\u6216 WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\u3002");
          const cell = labels.length + (first && !eyes ? options2.rows / 2 * columns - options2.times.length : 0);
          const x = cell % columns * width;
          const y = gif ? -24 : Math.floor(cell / columns) * (height + 24);
          const left = x + Math.floor((width - frameWidth) / 2), top = y + 24 + Math.floor((height - frameHeight) / 2);
          context.drawImage(renderer.domElement, left, top, frameWidth, frameHeight);
          if (options2.rig && !frame2) {
            const overlay = document.createElement("canvas");
            drawBones({ camera, clip, offscreen: true, canvas: { clientWidth: frameWidth, clientHeight: frameHeight, offsetLeft: 0, offsetTop: 0 } }, overlay);
            context.drawImage(overlay, left, top, frameWidth, frameHeight);
          }
          let text = clip ? `${name} \xB7 ${stamp}` : name;
          if (eyes) {
            const { blocked, percent } = aimCoverage(context, left, top, frameWidth, frameHeight);
            coverage.push(`${stamp} ${blocked ? "\u538B\u51C6\u661F" : "\u4E2D\u5FC3\u7A7A"} ${percent}%`);
            if (blocked) text = `\u538B\u51C6\u661F \xB7 ${clip ? stamp : "\u5F53\u524D"} \xB7 ${percent}%`;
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
            const delay = 10 * (tick(cell + 1) - tick(cell));
            gif.writeFrame(codec.applyPalette(data, palette, "rgb565"), width, height, { palette, delay, repeat: 0 });
            context.clearRect(0, 0, width, height);
          }
          labels.push({ x, y, text });
        }
      }
      options2.viewCount = views.length;
    } catch (error) {
      failure = error;
    } finally {
      Canvas.scene.background = originalBackground;
      try {
        if (clip) {
          restorePose();
          Animator.displayMeshDeformation();
        }
        Canvas.scene.updateMatrixWorld(true);
      } catch (restoreError) {
        failure ??= new Error(`\u6062\u590D Blockbench \u65F6\u95F4\u8F74\u72B6\u6001\u5931\u8D25\uFF1A${restoreError.message}`);
      }
      first?.dispose();
      third?.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    }
    if (failure) throw failure;
    if (gif) {
      gif.finish();
      const bytes = gif.bytesView();
      let binary = "";
      for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
      return { text: `GIF \xB7 ${fps} fps \xB7 ${labels.length} \u5E27 \xB7 ${sheet.width}\xD7${sheet.height} \xB7 ${clip.name}`, mimeType: "image/gif", image: btoa(binary) };
    }
    context.globalCompositeOperation = "destination-over";
    context.fillStyle = options2.background ?? (lightPixels(context, sheet.width, sheet.height) ? "#151b24" : "#e6ecf2");
    context.fillRect(0, 0, sheet.width, sheet.height);
    context.globalCompositeOperation = "source-over";
    context.fillStyle = lightPixels(context, 1, 1) ? "#151b24" : "#fff";
    context.font = "14px sans-serif";
    for (const { text, x, y } of labels) context.fillText(text, x + 8, y + 17, options2.width - 16);
    const png = sheet.toDataURL("image/png");
    if (!png.startsWith("data:image/png;base64,")) throw new Error("\u753B\u5E03\u672A\u8FD4\u56DE PNG base64 \u6570\u636E\u3002");
    const diagnostics = [
      options2.rig && !first && !third && rigReport(Project, clip).text,
      coverage.length && `\u51C6\u661F\u68C0\u67E5\uFF08\u77ED\u8FB9 8% \u65B9\u533A\u8986\u76D6\u7387\uFF09\uFF1A${coverage.join("\uFF1B")}`,
      aimScan,
      gaps.length && `\u7B2C\u4E09\u4EBA\u79F0\u8F85\u52A9\u638C\u5230\u76EE\u6807\u8DDD\u79BB\uFF08\u6A21\u578B\u5355\u4F4D\uFF0C\u677E\u624B\u65F6\u53EF\u5FFD\u7565\uFF09\uFF1A${gaps.join("\uFF1B")}`,
      first && args.firstAdjust !== void 0 && `\u7B2C\u4E00\u4EBA\u79F0\u53EA\u8BFB\u8BD5\u6446\uFF0C\u672A\u5199\u5165\u5DE5\u7A0B\uFF1A${JSON.stringify(args.firstAdjust)}`,
      third && args.thirdAdjust !== void 0 && `\u7B2C\u4E09\u4EBA\u79F0\u53EA\u8BFB\u8BD5\u6446\uFF0C\u672A\u5199\u5165\u5DE5\u7A0B\uFF1A${JSON.stringify(args.thirdAdjust)}`,
      matrices.length && `\u7B2C\u4E09\u4EBA\u79F0\u77E9\u9635\uFF1A${JSON.stringify(matrices)}`
    ].filter(Boolean).join("\n");
    return {
      text: `${first ? `\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u5782\u76F4 ${first.camera.fov}\xB0 \xB7 \u5BBD\u9AD8\u6BD4 ${first.camera.aspect} \xB7 ` : ""}${third ? "\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u7AD9\u59FF \xB7 " : ""}\u5DF2\u6E32\u67D3 ${options2.times.length} \u4E2A\u65F6\u95F4\u70B9 \xD7 ${options2.viewCount} \u4E2A\u79BB\u5C4F\u89C6\u89D2\uFF0C\u5171 ${labels.length} \u5E27\uFF0C\u65F6\u95F4\u8F74\u548C\u7528\u6237\u89C6\u53E3\u5DF2\u6062\u590D\u3002${diagnostics ? "\n" + diagnostics : ""}`,
      diagnostics,
      image: png.slice("data:image/png;base64,".length)
    };
  }

  // desktop/first-person-view.js
  function orbit(layer) {
    const view = new THREE.Spherical().setFromVector3(new THREE.Vector3(...thirdView));
    view.radius = 128;
    let span = 44;
    layer.style.cursor = "grab";
    layer.onpointerdown = (event) => {
      if (event.button !== 0) return;
      layer.setPointerCapture(event.pointerId);
      layer.style.cursor = "grabbing";
    };
    layer.onpointermove = (event) => {
      if (!layer.hasPointerCapture(event.pointerId)) return;
      view.theta -= event.movementX * 0.01;
      view.phi = Math.max(0.01, Math.min(Math.PI - 0.01, view.phi - event.movementY * 0.01));
    };
    layer.onlostpointercapture = () => {
      layer.style.cursor = "grab";
    };
    layer.onwheel = (event) => {
      event.preventDefault();
      event.stopPropagation();
      span = Math.max(6, Math.min(200, span * Math.exp(event.deltaY * 1e-3)));
    };
    return (camera, w, h) => {
      const scale2 = span / Math.min(w, h) / 2;
      camera.left = -w * scale2;
      camera.right = w * scale2;
      camera.bottom = -h * scale2;
      camera.top = h * scale2;
      camera.position.setFromSpherical(view).add(new THREE.Vector3(0, 18, -4));
      camera.lookAt(0, 18, -4);
      camera.updateProjectionMatrix();
    };
  }
  function installFirstPerson() {
    if (typeof Property === "undefined" || typeof ModelProject === "undefined" || typeof Blockbench.on !== "function") return;
    const property = new Property(ModelProject, "object", mappingKey, {
      exposed: false,
      default: () => void 0,
      condition: (project) => project?.format?.id === "geckolib_model"
    });
    const handles = [property];
    const buttons = /* @__PURE__ */ new Map();
    let active;
    const on = (event, callback) => handles.push(Blockbench.on(event, callback));
    on("create_undo_save", ({ save, aspects }) => {
      if (aspects?.[mappingKey]) save[mappingKey] = structuredClone(Project[mappingKey] ?? null);
    });
    on("load_undo_save", ({ save }) => {
      if (!Object.hasOwn(save, mappingKey)) return;
      if (save[mappingKey] == null) delete Project[mappingKey];
      else Project[mappingKey] = structuredClone(save[mappingKey]);
    });
    function stop() {
      if (!active) return;
      const { layer, button, frame: frame2, renderer, third } = active;
      active = void 0;
      layer.remove();
      button.textContent = third ? "\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0";
      button.title = third ? "\u67E5\u770B\u73A9\u5BB6\u6301\u63E1\uFF0C\u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E" : "\u9884\u89C8\u5F53\u524D\u65F6\u95F4\u8F74\u59FF\u6001\u548C\u51C6\u661F";
      button.setAttribute("aria-pressed", "false");
      frame2?.dispose();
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
        const { project, binding, renderer, layer, frame: frame2, crosshair } = active;
        if (Project !== project || binding !== project[mappingKey] || !layer.isConnected) return stop();
        const w = layer.clientWidth, h = layer.clientHeight;
        if (!w || !h) return;
        const aspect = active.third ? w / h : frame2.camera.aspect;
        const scale2 = Math.min(w / aspect, h);
        const width = Math.max(1, Math.round(scale2 * aspect)), height = Math.max(1, Math.round(scale2));
        active.orbit?.(frame2.camera, w, h);
        const canvas = renderer.domElement;
        if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false);
        if (crosshair && (crosshair.width !== width || crosshair.height !== height)) {
          crosshair.width = width;
          crosshair.height = height;
          drawCrosshair(crosshair.getContext("2d"), 0, 0, width, height);
        }
        frame2.sync();
        renderer.render(frame2.scene, frame2.camera);
        if (renderer.getContext().isContextLost()) throw Error("WebGL \u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931");
      } catch (error) {
        stop();
        Blockbench.showQuickMessage(`\u6620\u5C04\u9884\u89C8\u5931\u8D25\uFF1A${error.message}`);
      }
    }
    function toggle(preview, button, third) {
      const closing = active?.button === button;
      stop();
      if (closing) return;
      try {
        const layer = document.createElement("div");
        active = { project: Project, binding: Project[mappingKey], layer, button, third };
        const frame2 = active.frame = createMappedScene(Project, third);
        const renderer = active.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        layer.className = "bb-new-eyes";
        layer.append(renderer.domElement);
        layer.onmousedown = (event) => event.stopPropagation();
        if (third) active.orbit = orbit(layer);
        else {
          active.crosshair = document.createElement("canvas");
          active.crosshair.width = 0;
          layer.append(active.crosshair);
        }
        preview.node.append(layer);
        button.textContent = "\u8FD4\u56DE\u6A21\u578B";
        button.setAttribute("aria-pressed", "true");
        button.title = third ? "\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E \xB7 \u8FD4\u56DE\u7F16\u8F91\u89C6\u89D2" : `\u7B2C\u4E00\u4EBA\u79F0 \xB7 ${frame2.camera.fov}\xB0 \xB7 \u8FD4\u56DE\u7F16\u8F91\u89C6\u89D2`;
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
        for (const third of [false, true]) {
          const button = document.createElement("button");
          button.textContent = third ? "\u7B2C\u4E09\u4EBA\u79F0" : "\u7B2C\u4E00\u4EBA\u79F0";
          button.title = third ? "\u67E5\u770B\u73A9\u5BB6\u6301\u63E1\uFF0C\u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E" : "\u9884\u89C8\u5F53\u524D\u65F6\u95F4\u8F74\u59FF\u6001\u548C\u51C6\u661F";
          button.type = "button";
          button.setAttribute("aria-pressed", "false");
          button.onclick = (event) => {
            event.stopPropagation();
            toggle(preview, button, third);
          };
          bar.append(button);
        }
        preview.node.append(bar);
        buttons.set(preview, bar);
      }
      draw();
    }
    handles.push(Blockbench.addCSS(`
    .preview .bb-new-eyes-toggle { position:absolute; z-index:6; bottom:12px; right:12px; display:flex; gap:4px; max-width:calc(100% - 24px); flex-wrap:wrap; justify-content:flex-end; }
    .preview .bb-new-eyes-toggle button { width:auto; padding:0 12px; background:var(--color-button); color:var(--color-text); }
    .preview .bb-new-eyes-toggle button:hover,.preview .bb-new-eyes-toggle button[aria-pressed=true] { background:var(--color-accent); color:var(--color-accent_text); }
    .preview .bb-new-eyes { position:absolute; inset:0; z-index:5; display:grid; grid-template:100% / 100%; place-items:center; background:var(--color-back); overflow:hidden; }
    .preview .bb-new-eyes canvas { position:static; grid-area:1 / 1; width:auto; height:auto; pointer-events:none; }
    .preview .bb-new-eyes canvas:first-child { background:#202733; }
  `));
    on("render_frame", update);
    on("unselect_project", reset);
    on("select_no_project", reset);
    function refreshFrame() {
      if (!active || active.project !== Project || !Project?.[mappingKey]) return stop();
      try {
        const frame2 = createMappedScene(Project, active.third);
        active.frame.dispose();
        active.frame = frame2;
        active.binding = Project[mappingKey];
      } catch (error) {
        stop();
        Blockbench.showQuickMessage(error.message);
      }
    }
    on("finished_edit", refreshFrame);
    on("undo", refreshFrame);
    on("redo", refreshFrame);
    return () => {
      reset();
      for (const handle of handles) handle?.delete();
    };
  }

  // desktop/rig.js
  var rigHelp = `GeckoLib/\u57FA\u5CA9\u65B9\u76D2\u5B9E\u4F53\u7528 bb_edit.groups \u5EFA\u9AA8\u9ABC\uFF0Cbb_inspect(section="groups") \u67E5\u5C42\u7EA7\u4E0E\u8F74\u5FC3\u3002\u6B64\u5904\u7A7A\u67E5\u4E0D\u542B\u666E\u901A\u7EC4\uFF0C\u8FD4\u56DE [] \u4E0D\u8868\u793A\u6CA1\u6709\u7EC4\u9AA8\u9ABC\u3002
\u9AA8\u67B6 items\uFF1Atype\uFF08armature/bone/locator/ik\uFF09\u3001name\u3001parent\u3001origin \u6216 position\uFF1Bid \u6309\u540D\u79F0\u6216 UUID \u4FEE\u6539\uFF0C\u7236\u8282\u70B9\u5728\u524D\u3002bind:[{mesh,armature}]\u3002
IK \u7528 type:ik\uFF0Cposition \u4E3A\u521D\u59CB\u4F4D\u7F6E\u3002target \u4E3A\u672B\u7AEF\u7EC4\u3001\u9AA8\u9ABC\u6216\u5B9A\u4F4D\u5668\uFF0Csource \u4E3A\u53C2\u4E0E\u6C42\u89E3\u7684\u8D77\u59CB\u7956\u5148\u9AA8\u9ABC\u7EC4\u6216\u9AA8\u9ABC\uFF1B\u7701\u7565 source \u4ECE\u63A7\u5236\u5668\u7236\u7EA7\u4EE5\u4E0B\u5F00\u59CB\u3002pole \u6307\u5B9A\u7EC4\u3001\u5B9A\u4F4D\u5668\u6216\u53E6\u4E00\u7A7A\u7269\u4F53\u63A7\u5236\u5F2F\u66F2\u65B9\u5411\uFF1Block_ik_target_rotation \u9501\u5B9A\u672B\u7AEF\u671D\u5411\u3002parent\u3001target\u3001source\u3001pole \u7528\u7A7A\u4E32\u89E3\u9664\u3002\u65E0 target \u7684 ik \u53EF\u4F5C\u6781\u70B9\u3002
\u7528 bb_motion \u7684 controller \u540D\u79F0\u6216 UUID \u5199 position \u504F\u79FB\uFF0C\u81F3\u5C11\u4E00\u4E2A\u4F4D\u7F6E\u952E\u624D\u542F\u52A8 IK\u3002\u7A7A\u53C2\u6570\u8FD4\u56DE [\u7C7B\u578B,\u540D\u79F0,UUID,\u7236UUID,\u539F\u70B9,\u4F4D\u7F6E,IK\u8BBE\u7F6E?]\uFF0CIK \u8BBE\u7F6E\u7684\u5F15\u7528\u4E3A UUID\u3002`;
  var types2 = { armature: () => Armature, bone: () => ArmatureBone, locator: () => Locator, ik: () => NullObject };
  var allowed = {
    target: ["group", "armature_bone", "locator"],
    source: ["group", "armature_bone"],
    pole: ["group", "locator", "null_object"]
  };
  function lookup(id, field) {
    if (typeof id !== "string" || !id.trim()) throw Error(`${field} \u9700\u4E3A\u540D\u79F0\u6216 UUID`);
    const nodes = [...Group.all, ...Outliner.elements];
    const exact = nodes.find((node) => node.uuid === id);
    if (exact) return exact;
    const matches = nodes.filter((node) => node.name === id);
    if (!matches.length) throw Error(`${field}=${id} \u672A\u5339\u914D\u5230\u5BF9\u8C61\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216 UUID`);
    if (matches.length > 1) throw Error(`${field}=${id} \u5339\u914D\u591A\u4E2A\u5BF9\u8C61\uFF0C\u8BF7\u6539\u7528 UUID`);
    return matches[0];
  }
  function describe(node) {
    const row = [node.type, node.name, node.uuid, node.parent?.uuid, node.origin, node.position];
    if (node.type === "null_object") row.push({
      target: node.ik_target || "",
      source: node.ik_source || "",
      pole: node.ik_pole || "",
      lock_ik_target_rotation: !!node.lock_ik_target_rotation
    });
    return row;
  }
  function attributes(item, label3) {
    const data = {};
    if (item.name !== void 0) {
      if (typeof item.name !== "string" || !item.name.trim()) throw Error(`${label3}.name \u4E0D\u80FD\u4E3A\u7A7A`);
      data.name = item.name;
    }
    for (const key of ["origin", "position", "rotation"]) {
      const value = item[key];
      if (value === void 0) continue;
      if (!Array.isArray(value) || value.length !== 3 || !value.every(Number.isFinite)) throw Error(`${label3}.${key} \u9700\u8981\u4E09\u4E2A\u6709\u9650\u6570\u503C`);
      data[key] = value;
    }
    if (item.type === "ik" || item.type === "locator") {
      if (data.origin && !data.position) data.position = data.origin;
      delete data.origin;
    }
    if (item.type === "bone" && data.position && !data.origin) data.origin = data.position;
    for (const key of ["length", "width", "connected", "lock_ik_target_rotation"]) {
      if (item[key] === void 0) continue;
      if (["length", "width"].includes(key) ? !Number.isFinite(item[key]) : typeof item[key] !== "boolean") throw Error(`${label3}.${key} \u7C7B\u578B\u65E0\u6548`);
      data[key] = item[key];
    }
    return data;
  }
  function setParent(node, id, label3) {
    const parent = id === "" || id === null ? "root" : lookup(id, label3);
    if (parent !== "root") {
      if (!Array.isArray(parent.children)) throw Error(`${label3} \u9700\u8981\u80FD\u5BB9\u7EB3\u5B50\u8282\u70B9\u7684\u7236\u7EA7`);
      if (parent.locked) throw Error(`${label3}\u300C${parent.name}\u300D\u5DF2\u9501\u5B9A`);
      for (let p = parent; p && p !== "root"; p = p.parent) {
        if (p === node) throw Error(`${label3} \u4E0D\u80FD\u4EA7\u751F\u5FAA\u73AF\u7236\u7EA7`);
      }
    }
    if (parent !== node.parent) node.addTo(parent);
    if (node.parent !== parent) throw Error(`${label3} \u4E0D\u662F\u6709\u6548\u7236\u7EA7`);
  }
  function resolveIK(node, item, label3, byId) {
    const refs = {}, data = {};
    for (const [key, kinds] of Object.entries(allowed)) {
      const field = `ik_${key}`;
      const id = item[key] === void 0 ? node[field] : item[key];
      if (id !== "" && id != null) {
        const ref = item[key] === void 0 ? byId.get(id) : lookup(id, `${label3}.${key}`);
        if (!ref) throw Error(`${label3}.${key} \u5F15\u7528\u7684\u5BF9\u8C61 ${id} \u5DF2\u4E0D\u5B58\u5728\uFF0C\u8BF7\u7528 rig \u6539\u7ED1\u6216\u89E3\u9664\u5F15\u7528`);
        if (!kinds.includes(ref.type) || ref === node) throw Error(`${label3}.${key} \u9700\u5F15\u7528\u5176\u4ED6 ${kinds.join(" / ")} \u8282\u70B9`);
        refs[key] = ref;
      }
      data[field] = refs[key]?.uuid ?? "";
    }
    const { target, source, pole } = refs;
    if (target) {
      const boundary = source ?? node.parent;
      const chain = /* @__PURE__ */ new Set();
      for (let p = target; p !== boundary; p = p.parent) {
        if (!p || p === "root" || chain.has(p)) throw Error(`${label3}.source \u6216\u63A7\u5236\u5668\u7236\u7EA7\u9700\u4E3A target \u7684\u7956\u5148`);
        chain.add(p);
      }
      if (source) chain.add(source);
      if (chain.size < 2) throw Error(`${label3} IK \u94FE\u8FC7\u77ED\uFF0C\u9700\u81F3\u5C11\u4E00\u6839\u53C2\u4E0E\u65CB\u8F6C\u7684\u9AA8\u9ABC\u548C\u672B\u7AEF`);
      for (const anchor of [node, pole]) {
        const seen = /* @__PURE__ */ new Set();
        for (let p = anchor; p && p !== "root"; p = p.parent) {
          if (seen.has(p)) throw Error(`${label3} \u63A7\u5236\u5668\u6216 pole \u7684\u7236\u7EA7\u5F62\u6210\u5FAA\u73AF`);
          seen.add(p);
          if (chain.has(p)) throw Error(`${label3} \u63A7\u5236\u5668\u6216 pole \u4E0D\u80FD\u4F4D\u4E8E\u81EA\u8EAB\u9A71\u52A8\u7684 IK \u94FE\u5185`);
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
      const ids = ikFields.map((key) => node[key]);
      const parents = /* @__PURE__ */ new Map();
      for (const start of [node, ...ids.map((id) => before.get(id))]) {
        for (let p = start; p && p !== "root" && !parents.has(p); p = p.parent) parents.set(p, p.parent);
      }
      bindings.set(node, { ids, parents });
    }
    return (edited, after = indexNodes()) => {
      for (const node of Outliner.elements) {
        if (node.type !== "null_object" || edited?.has(node)) continue;
        const previous = bindings.get(node);
        const label3 = `IK\u300C${node.name}\u300D`;
        if (previous) {
          const lost = ikFields.find((key, i) => previous.ids[i] && previous.ids[i] !== node[key]);
          if (lost) throw Error(`${label3}.${lost.slice(3)} \u5F15\u7528\u5DF2\u6539\u53D8\uFF0C\u8BF7\u5148\u7528 rig \u6539\u7ED1\u6216\u89E3\u9664\u5F15\u7528`);
          if (![...previous.parents].some(([p, parent]) => after.get(p.uuid) !== p || p.parent !== parent)) continue;
        }
        resolveIK(node, {}, label3, after);
      }
    };
  }
  function editRig({ items = [], bind = [] } = {}) {
    if (!Array.isArray(items) || !Array.isArray(bind)) throw Error("items \u548C bind \u5E94\u4E3A\u6570\u7EC4");
    if (!items.length && !bind.length) {
      const nodes = Outliner.elements.filter((o) => ["armature", "armature_bone", "locator", "null_object"].includes(o.type));
      return { text: JSON.stringify(nodes.map(describe)) };
    }
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    const aspects = { elements: [...Outliner.elements], outliner: true };
    Undo.initEdit(aspects);
    try {
      const verifyIK = watchIK();
      const nodes = items.map((item, index) => {
        const label3 = `items[${index}]`;
        if (!item || !Object.hasOwn(types2, item.type)) throw Error(`${label3}.type \u53EF\u9009 armature\u3001bone\u3001locator\u3001ik`);
        if (["armature", "bone"].includes(item.type) && !Format.armature_rig) throw Error(`${label3}.type=${item.type} \u9700\u8981\u652F\u6301\u9AA8\u67B6\u7684\u5DE5\u7A0B\u683C\u5F0F`);
        if (item.type === "ik" && !Format.animation_mode) throw Error(`${label3} IK \u9700\u8981\u652F\u6301\u52A8\u753B\u7684\u5DE5\u7A0B\u683C\u5F0F`);
        const Type = types2[item.type]();
        const node = item.id === void 0 ? new Type() : lookup(item.id, `${label3}.id`);
        if (!(node instanceof Type)) throw Error(`${label3}.id\u300C${item.id}\u300D\u4E0E type=${item.type} \u7C7B\u578B\u4E0D\u7B26`);
        if (node.locked) throw Error(`${label3} \u7684\u9AA8\u67B6\u5BF9\u8C61\u300C${node.name}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
        node.extend(attributes(item, label3));
        if (item.parent !== void 0) setParent(node, item.parent, `${label3}.parent`);
        if (item.id === void 0) {
          if (item.type === "ik") node.export = false;
          aspects.elements.push(node);
          node.init();
        }
        return node;
      });
      for (const [i, binding] of bind.entries()) {
        const mesh = lookup(binding?.mesh, `bind[${i}].mesh`);
        const armature = lookup(binding?.armature, `bind[${i}].armature`);
        if (!(mesh instanceof Mesh) || !(armature instanceof Armature)) throw Error(`bind[${i}] \u9700\u6307\u5B9A\u7F51\u683C\u4E0E\u9AA8\u67B6`);
        if (mesh.locked) throw Error(`bind[${i}].mesh \u5DF2\u9501\u5B9A`);
        setParent(mesh, armature.uuid, `bind[${i}].armature`);
      }
      const byId = indexNodes(), edited = /* @__PURE__ */ new Set();
      items.forEach((item, index) => {
        if (item.type !== "ik") return;
        const node = nodes[index];
        node.extend(resolveIK(node, item, `items[${index}]`, byId));
        edited.add(node);
      });
      verifyIK(edited, byId);
      Undo.finishEdit("Build rig");
      Canvas.updateAll();
      if (globalThis.Modes?.animate) Animator.preview();
      return { text: JSON.stringify(nodes.map((o) => [o.name, o.uuid])) };
    } catch (error) {
      if (Undo.current_save) Undo.cancelEdit(true);
      throw error;
    }
  }

  // desktop/rig-view.js
  var axes4 = ["x", "y", "z"];
  var options = (nodes) => Object.fromEntries(nodes.map((node) => [node.uuid, node.name]));
  var select = (label3, options2, value) => ({ type: "select", label: label3, options: options2, value });
  var vector5 = (label3, value) => ({ type: "vector", label: label3, value: value?.slice() ?? [0, 0, 0] });
  var parentField = (parent, groups) => select("\u7236\u9AA8\u9ABC", { root: "\u6839\u5C42\u7EA7", ...options(groups) }, parent?.uuid ?? "root");
  function boneDialog(open, bone) {
    const groups = Group.all.filter((g) => !bone || g !== bone && !g.isChildOf(bone));
    const cubes = bone ? [] : Cube.selected.filter((c) => !c.locked);
    const parent = bone ? bone.parent : Group.first_selected ?? cubes[0]?.parent;
    open(bone ? "\u4FEE\u6539\u9AA8\u9ABC" : "\u65B0\u589E\u9AA8\u9ABC", {
      name: { label: "\u540D\u79F0", value: bone?.name ?? "bone" },
      parent: parentField(parent, groups),
      origin: vector5("\u5173\u8282\u4F4D\u7F6E XYZ", bone?.origin ?? cubes[0]?.origin ?? parent?.origin),
      rotation: vector5("\u9759\u6B62\u65CB\u8F6C\uFF08\u5EA6\uFF09", bone?.rotation),
      ...cubes.length && { attach: { label: `\u7ED1\u5B9A\u9009\u4E2D\u65B9\u76D2\uFF08${cubes.length}\uFF09`, type: "checkbox", value: false } }
    }, ({ name, origin, rotation, parent: parent2, attach }) => {
      const target = parent2 === "root" ? "root" : Group.all.find((g) => g.uuid === parent2);
      if (!Modes.edit || bone?.locked || bone && !Group.all.includes(bone)) throw Error("\u8BF7\u5728\u7F16\u8F91\u6A21\u5F0F\u4E0B\u9009\u62E9\u672A\u9501\u5B9A\u7684\u9AA8\u9ABC");
      if (!target || target.locked || bone && target !== "root" && (target === bone || target.isChildOf(bone))) throw Error("\u7236\u9AA8\u9ABC\u65E0\u6548\u3001\u5DF2\u9501\u5B9A\u6216\u5C06\u9020\u6210\u5FAA\u73AF");
      const data = { name: name.trim(), origin, rotation };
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
      position: vector5("\u63A7\u5236\u70B9\u4F4D\u7F6E XYZ", node?.position ?? initial),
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
        value: Object.fromEntries(axes4.map((a) => [a, (rule?.axes ?? "xyz").includes(a)]))
      },
      ratio: { label: "\u8DDF\u968F\u500D\u6570", type: "number", value: rule?.ratio ?? 1, step: 0.1, condition: copy },
      offset: { ...vector5("\u504F\u79FB XYZ", rule?.offset), condition: copy },
      help: { type: "info", text: "\u4F4D\u7F6E\u8DDF\u968F\u4F7F\u7528\u6A21\u578B\u7A7A\u95F4\uFF0C\u65CB\u8F6C\u548C\u9650\u5236\u76F8\u5BF9\u5C40\u90E8\u9759\u6B62\u59FF\u6001\u3002\u65CB\u8F6C\u7528\u5EA6\uFF0C\u4F4D\u79FB\u7528\u6A21\u578B\u5355\u4F4D\u3002\u53D6\u6D88\u52FE\u9009\u7684\u4E0A\u4E0B\u9650\u4E0D\u751F\u6548\u3002" }
    };
    for (const [i, axis] of axes4.entries()) {
      for (const end of ["min", "max"]) {
        const value = rule?.[end]?.[i];
        form[axis + end] = {
          type: "number",
          label: `${axis.toUpperCase()} ${end === "min" ? "\u4E0B\u9650" : "\u4E0A\u9650"}`,
          toggle_enabled: true,
          toggle_default: value != null,
          value: value ?? 0,
          condition: (f) => !copy(f) && f.axes[axis]
        };
      }
    }
    if (rule) form.remove = { type: "checkbox", label: "\u79FB\u9664\u6B64\u7EA6\u675F", value: false };
    open(rule ? "\u4FEE\u6539\u9AA8\u9ABC\u7EA6\u675F" : "\u65B0\u589E\u9AA8\u9ABC\u7EA6\u675F", form, (f) => {
      if (rule && f.remove) return changeConstraints({ remove: [rule.id] });
      const active = axes4.filter((a) => f.axes[a]).join("");
      if (!active) throw Error("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u751F\u6548\u8F74");
      const item = { ...rule && { id: rule.id }, type: f.type, bone: f.bone, axes: active };
      if (copy(f)) Object.assign(item, { source: f.source, ratio: f.ratio, offset: f.offset });
      else for (const end of ["min", "max"]) {
        const values = axes4.map((a) => f.axes[a] ? f[a + end] : null);
        if (values.some((v) => v != null)) item[end] = values;
      }
      changeConstraints({ items: [item] });
    });
  }
  function installRigView() {
    if (typeof MenuBar === "undefined" || typeof Dialog === "undefined" || !globalThis.Blockbench?.on) return () => {
    };
    const layers = /* @__PURE__ */ new Map();
    let visible3 = false, dialog;
    const available = () => !!Project && Format.bone_rig && Format.animation_mode && (Modes.edit || Modes.animate);
    function clear() {
      for (const layer of layers.values()) layer.remove();
      layers.clear();
    }
    function draw() {
      if (!visible3 || !available() || !Canvas.show_gizmos) {
        if (layers.size) clear();
        return;
      }
      for (const [view, layer] of layers) {
        if (view.canvas.isConnected && layer.isConnected && Preview.all.includes(view)) continue;
        layer.remove();
        layers.delete(view);
      }
      for (const view of Preview.all) {
        if (view.offscreen || !view.canvas?.isConnected) continue;
        if (!layers.has(view)) {
          const layer = document.createElement("canvas");
          layer.style.cssText = "position:absolute;pointer-events:none;z-index:1";
          view.node.append(layer);
          layers.set(view, layer);
        }
        drawBones(view, layers.get(view));
      }
    }
    function reset() {
      clear();
      dialog?.close();
    }
    function open(title, form, save) {
      const project = Project;
      dialog = new Dialog("bb_new_rig_editor", {
        title,
        form,
        width: 500,
        onConfirm(values) {
          try {
            if (Project !== project || !available() || Undo.current_save) throw Error("\u8BF7\u5148\u7ED3\u675F\u5F53\u524D\u64CD\u4F5C\u5E76\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E");
            save(values);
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
    function actions(label3, icon, edit2, nodes, describe2 = (n) => n.name) {
      return [
        { name: `\u65B0\u589E${label3}`, icon, click: () => edit2(open) },
        {
          name: `\u4FEE\u6539${label3}`,
          icon: "edit",
          searchable: true,
          children: nodes.map((n) => ({ name: describe2(n), icon, marked: !!n.selected, click: () => edit2(open, n) }))
        }
      ];
    }
    const menu = { id: "bb_new_rig", name: "\u9AA8\u9ABC\u4E0E\u7EA6\u675F", icon: "account_tree", condition: available, children() {
      const names = options(Group.all);
      return [
        { name: "\u663E\u793A\u9AA8\u9ABC\u8FDE\u7EBF", icon: () => visible3, click() {
          visible3 = !visible3;
          draw();
        } },
        ...Modes.edit ? actions("\u9AA8\u9ABC", "account_tree", boneDialog, Group.all) : [],
        ...actions(" IK \u63A7\u5236\u5668", "control_camera", ikDialog, NullObject.all),
        ...actions("\u7EA6\u675F", "link", constraintDialog, listConstraints(), (rule) => `${names[rule.bone] ?? "\u7F3A\u5931\u9AA8\u9ABC"} \xB7 ${constraintLabels[rule.type]} ${rule.axes.toUpperCase()}${rule.source ? ` \u2190 ${names[rule.source] ?? "\u7F3A\u5931\u9AA8\u9ABC"}` : ""}`)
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
  function registerExtensions({ add: add3, change: change2, find: find2, info: info2 }) {
    async function decode(data) {
      const image = new Image();
      image.src = "data:image/png;base64," + data;
      await image.decode();
      return image;
    }
    add3("replace_texture", "\u5355\u72EC\u8C03\u7528\uFF1A\u7528\u5DE5\u4F5C\u533A\u540C\u5C3A\u5BF8 PNG\uFF08path\uFF09\u539F\u4F4D\u66FF\u6362\u7EB9\u7406 id\uFF08\u540D\u79F0\u6216 UUID\uFF09\u3002", async ({ id, data }) => {
      if (!data) throw Error("\u8BF7\u5355\u72EC\u8C03\u7528 replace_texture\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A\u5185\u7684 PNG");
      const project = Project, t = find2(Texture.all, id, "id"), history = Undo.history.at(-1), index = Undo.index;
      const image = await decode(data);
      if (Project !== project) throw Error("\u89E3\u7801 PNG \u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u5207\u56DE\u539F\u5DE5\u7A0B\u540E\u91CD\u8BD5");
      if (!Texture.all.includes(t)) throw Error(`\u7EB9\u7406 id\u300C${id}\u300D\u5DF2\u79FB\u9664\uFF0C\u7528 texture \u7684 list:true \u91CD\u9009`);
      if (history !== Undo.history.at(-1) || index !== Undo.index) throw Error("\u89E3\u7801 PNG \u65F6\u7F16\u8F91\u8BB0\u5F55\u5DF2\u53D8\u5316\uFF0C\u6838\u5BF9\u7EB9\u7406\u540E\u7528\u6700\u65B0 revision \u91CD\u8BD5");
      if (t.layers_enabled) throw Error(`\u7EB9\u7406 id\u300C${id}\u300D\u5DF2\u542F\u7528\u56FE\u5C42\uFF0C\u9700\u5148\u5408\u5E76\u56FE\u5C42`);
      if (t.locked) throw Error(`\u7EB9\u7406 id\u300C${id}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!t.internal) throw Error(`\u7EB9\u7406 id\u300C${id}\u300D\u5F15\u7528\u5916\u90E8\u6587\u4EF6\uFF0C\u9700\u5148\u8F6C\u4E3A\u5185\u5D4C\u7EB9\u7406`);
      if (image.width !== t.canvas.width || image.height !== t.canvas.height) throw Error(`path \u7684 PNG \u4E3A ${image.width}\xD7${image.height}\uFF0C\u9700\u5339\u914D\u7EB9\u7406\u5C3A\u5BF8 ${t.canvas.width}\xD7${t.canvas.height}`);
      return change2({ textures: [t], bitmap: true }, "Replace texture", () => {
        t.ctx.clearRect(0, 0, image.width, image.height);
        t.ctx.drawImage(image, 0, 0);
        t.updateChangesAfterEdit();
        return info2({ texture: t.uuid, name: t.name });
      });
    });
    add3("instances", '\u6309 ids\u3001faces\u3001filter \u67E5\u6750\u8D28\u5B9E\u4F8B\uFF1Bvalue \u8BBE\u540D\uFF0C"" \u6E05\u7A7A\u3002', ({ ids, faces, filter, value }) => {
      const cubes = ids ? ids.map((id, i) => find2(Cube.all, id, `ids[${i}]`)) : Cube.all.slice();
      const rows = cubes.flatMap((c) => Object.entries(c.faces).filter(([side, f]) => (!faces || faces.includes(side)) && (filter === void 0 || f.material_name === filter)).map(([side, f]) => [c, side, f]));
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
    add3("texture_set", "\u5355\u72EC\u8C03\u7528\uFF1A\u4ECE\u5DE5\u4F5C\u533A path\uFF08texture_set.json\uFF09\u5BFC\u5165\u6750\u8D28 name\u3002", async ({ name, maps, config }) => {
      if (!name) throw Error("name \u9700\u586B\u5199\u6750\u8D28\u540D\u79F0");
      if (!maps) throw Error("\u8BF7\u5355\u72EC\u8C03\u7528 texture_set\uFF0Cpath \u6307\u5411\u5DE5\u4F5C\u533A\u5185\u7684 texture_set.json");
      const project = Project;
      const images = await Promise.all(Object.entries(maps).map(async ([key, data]) => {
        if (!["color", "normal", "height", "mer"].includes(key)) throw Error(`maps.${key} \u4E0D\u53D7\u652F\u6301\uFF0C\u901A\u9053\u53EF\u9009 color\u3001normal\u3001height\u3001mer`);
        return [key, await decode(data)];
      }));
      if (Project !== project) throw Error("\u8BFB\u53D6\u7EB9\u7406\u96C6\u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u5207\u56DE\u539F\u5DE5\u7A0B\u540E\u91CD\u65B0\u5BFC\u5165");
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
    add3("copy_keys", "\u590D\u5236\u6570\u503C\u5173\u952E\u5E27 clip/bone\u2192targetClip/targetBone\uFF1Bchannel\u3001range\u3001offset \u79D2\u3001mirror \u8F74\u3001reverse\u3002", ({ clip, bone, targetClip = clip, targetBone = bone, channel, range = [0, Infinity], offset = 0, mirror, reverse }) => {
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
        if (mirror) for (const p of data.data_points) for (const axis of ["x", "y", "z"]) {
          if (key.channel === "position" && axis === mirror || key.channel === "rotation" && axis !== mirror) p[axis] = Number.isFinite(+p[axis]) ? String(-p[axis]) : `-(${p[axis]})`;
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
    add3("hytale", "\u67E5\u5F62\u72B6\u3001\u9644\u4EF6\u3001\u91CD\u540D\u3002items \u6309 id \u6539 stretch/shading_mode/double_sided\uFF0C\u6216\u7528 name/from/to/group \u5EFA\u5E73\u9762\u3002pieces:{\u7EC4\u540D:\u5E03\u5C14}\uFF1Bclip\u3001loop\u3001visibility:[{bone,time,visible}]\u3002", ({ items = [], pieces = {}, clip, loop, visibility = [] }) => {
      if (!["hytale_prop", "hytale_character"].includes(Format.id)) throw Error("Hytale \u9700\u4F7F\u7528 hytale_prop \u6216 hytale_character \u683C\u5F0F\u7684\u5DE5\u7A0B");
      const read = () => {
        const names = Group.all.map((g) => g.name);
        return info2({ format: Format.id, duplicates: names.filter((n, i) => names.indexOf(n) !== i), pieces: Group.all.filter((g) => g.is_piece).map((g) => g.name), attachments: (Project.collections ?? []).filter((c) => c.export_codec === "blockymodel").map((c) => [c.name, c.children]), shapes: Cube.all.map((c) => [c.name, c.uuid, c.stretch, c.shading_mode, c.double_sided]) });
      };
      if (!items.length && !Object.keys(pieces).length && !clip) return read();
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
        for (const [id, value] of Object.entries(pieces)) find2(Group.all, id, "pieces \u7684\u7EC4\u540D").is_piece = !!value;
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
        return read();
      });
    });
    add3("gecko", "\u8BFB\u5199 GeckoLib \u7684 mod\u3001object\u3001type\uFF08Entity/Block/Item/Armor/Object\uFF09\uFF0C\u6821\u9A8C\u9AA8\u9ABC\u540D\u3002", ({ mod, object: object2, type }) => {
      if (Format.id !== "geckolib_model") throw Error("\u8BF7\u5207\u6362\u5230 geckolib_model \u683C\u5F0F\u7684 GeckoLib \u5DE5\u7A0B");
      if (mod != null && !/^[a-z0-9_.-]+$/.test(mod)) throw Error("mod \u547D\u540D\u7A7A\u95F4\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u53EA\u80FD\u7528 a-z\u30010-9\u3001_\u3001.\u3001-");
      if (object2 != null && !/^[a-z0-9_./-]+$/.test(object2)) throw Error("object \u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u53EA\u80FD\u7528 a-z\u30010-9\u3001_\u3001.\u3001/\u3001-");
      if (type != null && !["Entity", "Block", "Item", "Armor", "Object"].includes(type)) throw Error("type \u53EF\u9009 Entity\u3001Block\u3001Item\u3001Armor\u3001Object\uFF0C\u533A\u5206\u5927\u5C0F\u5199");
      const values = { geckolib_modid: mod, model_identifier: object2, geckolib_model_type: type };
      const names = Group.all.map((g) => g.name);
      const result = () => info2({ mod: Project.geckolib_modid, object: Project.model_identifier, type: Project.geckolib_model_type, invalid: names.filter((n, i) => !/^[-a-zA-Z0-9_.]+$/.test(n) || names.indexOf(n) !== i) });
      if (Object.values(values).every((v) => v == null)) return result();
      return change2({ settings: true }, "GeckoLib settings", () => {
        for (const [key, value] of Object.entries(values)) if (value != null) Project[key] = value;
        return result();
      });
    });
    add3("layers", "\u8D34\u56FE id \u67E5\u56FE\u5C42\uFF0Citems:[{id?,name?,opacity?,visible?,fill?,remove?}] \u7F16\u8F91\u3002", ({ id, items }) => {
      const t = find2(Texture.all, id, "id");
      const list3 = () => info2(t.layers.map((l) => [l.name, l.uuid, l.opacity, l.visible]));
      if (!items) return list3();
      return change2({ textures: [t], bitmap: true }, "Layers", () => {
        if (!t.layers_enabled) t.activateLayers(false);
        for (const [i, s] of items.entries()) {
          const layer = s.id ? find2(t.layers, s.id, `items[${i}].id`) : new TextureLayer({ name: s.name }, t);
          if (!s.id) {
            layer.setSize(t.width, t.height);
            layer.addForEditing();
          }
          if (s.remove) {
            if (t.layers.length === 1) throw Error(`items[${i}].remove \u4E0D\u80FD\u5220\u9664\u6700\u540E\u4E00\u5C42`);
            layer.remove(false);
            continue;
          }
          for (const k of ["name", "opacity", "visible", "blend_mode", "offset"]) if (s[k] !== void 0) layer[k] = s[k];
          if (s.fill) {
            layer.ctx.fillStyle = s.fill;
            layer.ctx.fillRect(0, 0, t.width, t.height);
          }
        }
        t.updateLayerChanges(true);
        return list3();
      });
    });
    add3("effect", "\u67E5 clip \u7C92\u5B50\u5E27\uFF1B\u4F20 items:[{time,effect,locator?,script?}] \u8FFD\u52A0\u3002", ({ clip, items }) => {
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
    add3("particle", "\u7C92\u5B50 JSON\uFF1Aidentifier\u3001preset\uFF08spark/smoke/snow\uFF09\u3001color\u3001count\u3001speed\u3001life\u3001components\u3002\u5355\u72EC\u5BFC\u51FA\u7528 output \u6216 pack\uFF08\u65B0\u76EE\u5F55\uFF0C\u53EF\u9644 texture PNG\uFF09\u3002", ({ identifier, preset = "spark", color: color2, count = 6, speed, life, components }) => {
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
    add3("rig", rigHelp, editRig);
    add3("weights", "\u67E5 mesh \u6743\u91CD\uFF1B\u5199\u5165 items:[{bone,vertices:{\u9876\u70B9\u952E:\u6743\u91CD},clear?}]\uFF0Cclear \u5148\u6E05\u96F6\u3002", ({ mesh, items }) => {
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
    add3("material", "\u6750\u8D28\u7EC4\uFF1Aname \u65B0\u5EFA\uFF0Cid \u67E5\u6539\u3002channels \u6309 color/normal/height/mer \u7ED1\u7EB9\u7406\uFF0Cnull \u89E3\u7ED1\uFF1Bconfig \u8BBE\u7EDF\u4E00\u503C\u3002", ({ name, id, channels: channels2, config, material = true }) => {
      const groups = TextureGroup.all;
      if (!id && !name) return info2(groups.map((g2) => [g2.name, g2.uuid, g2.is_material]));
      const g = id ? find2(groups, id, "id") : new TextureGroup({ name, is_material: material });
      const result = () => info2({ name: g.name, id: g.uuid, channels: g.getTextures().map((t) => [t.pbr_channel, t.name]), config: g.is_material ? g.material_config.compileForBedrock() : void 0 });
      if (id && !channels2 && !config) return result();
      const aspects = { textures: [...Texture.all], texture_groups: id ? [g] : [] };
      return change2(aspects, "Configure material", () => {
        if (!id) {
          g.add(false);
          aspects.texture_groups.push(g);
        }
        for (const [ch, key] of Object.entries(channels2 ?? {})) {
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
    add3("display", "\u8BFB\u5199\u5C55\u793A\u4F4D slots:{\u4F4D\u7F6E:{rotation,translation,scale,mirror}}\u3002", ({ slots }) => {
      const read = () => info2(Object.fromEntries(Object.entries(Project.display_settings ?? {}).map(([k, s]) => [k, s.export?.() ?? s.getUndoCopy?.()])));
      if (!slots) return read();
      const ids = Object.keys(slots);
      if (!Format.display_mode) throw Error("\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301 slots\uFF0C\u8BF7\u6539\u7528\u6709\u5C55\u793A\u6A21\u5F0F\u7684\u5DE5\u7A0B");
      const invalid = ids.find((id) => !/^(gui|head|ground|fixed|(?:first|third)person_(?:right|left)hand)$/.test(id));
      if (invalid !== void 0) throw Error(`slots \u4E0D\u652F\u6301\u300C${invalid}\u300D\uFF0C\u53EF\u9009 gui\u3001head\u3001ground\u3001fixed\u3001firstperson_righthand\u3001firstperson_lefthand\u3001thirdperson_righthand\u3001thirdperson_lefthand`);
      return change2({ display_slots: ids }, "Display transforms", () => {
        for (const id of ids) (Project.display_settings[id] ??= new DisplaySlot(id)).extend(slots[id]);
        if (Modes.display) DisplayMode.updateDisplayBase();
        return read();
      });
    });
    add3("keys", "\u67E5\u5173\u952E\u5E27 clip/bone/channel/range:[\u8D77,\u6B62]\uFF1Breverse\u3001shift \u79D2\u3001scale\u3001easing\u3001easingArgs\u3001remove\u3002", ({ clip, bone, channel, range = [0, Infinity], reverse, shift: shift2, scale: scale2, easing, easingArgs, remove }) => {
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
            for (const p of key.data_points) for (const axis of ["x", "y", "z"]) if (Number.isFinite(+p[axis])) p[axis] = String(+p[axis] * scale2);
          }
        }
        return info2(keys.length);
      });
    });
    add3("bounds", "\u67E5\u65B9\u76D2\u4E16\u754C\u5305\u56F4\u76D2\uFF0Climit:[x,y,z] \u7B5B\u9009\u5C3A\u5BF8\u8D85\u9650\u9879\u3002", ({ limit }) => {
      const results = [];
      for (const c of Cube.all) {
        c.mesh.updateWorldMatrix(true, false);
        const box = new THREE.Box3(), point2 = new THREE.Vector3(), positions = c.mesh.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) box.expandByPoint(point2.fromBufferAttribute(positions, i).applyMatrix4(c.mesh.matrixWorld));
        const size2 = box.getSize(new THREE.Vector3()).toArray();
        if (!limit || size2.some((v, i) => v > limit[i])) results.push([c.name, box.min.toArray(), box.max.toArray(), size2]);
      }
      return info2(results);
    });
    add3("fps", "\u6D4B\u5E27\u7387\uFF0Cms:100\u20133000\u3002", async ({ ms = 500 }) => {
      if (!Number.isFinite(ms) || ms < 100 || ms > 3e3) throw Error("ms \u987B\u4E3A 100 \u5230 3000 \u4E4B\u95F4\u7684\u6570\u503C\uFF0C\u5355\u4F4D\u6BEB\u79D2");
      const start = performance.now();
      let frames = 0;
      await new Promise((resolve3) => {
        const tick = () => {
          frames++;
          if (performance.now() - start < ms) requestAnimationFrame(tick);
          else resolve3();
        };
        requestAnimationFrame(tick);
        setTimeout(resolve3, ms + 250);
      });
      return info2({ frames, fps: Math.round(frames * 1e3 / (performance.now() - start)) });
    });
  }

  // desktop/geometry.js
  function registerGeometry({ add: add3, change: change2, find: find2, info: info2, ops: ops2 }) {
    add3("ring", "\u7F51\u683C id \u56DB\u8FB9\u9762\u73AF\u5207\uFF0Cedge:[\u9876\u70B9\u952E,\u9876\u70B9\u952E]\uFF0Ccount \u6B21\u3002", ({ id, edge, count = 1 }) => {
      const mesh = find2(Mesh.all, id, "id");
      if (mesh.locked) throw Error(`\u7F51\u683C id\u300C${id}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!Number.isInteger(count) || count < 1 || count > 64) throw Error("count \u987B\u4E3A 1 \u5230 64 \u7684\u6574\u6570");
      if (edge?.length !== 2) throw Error('edge \u9700\u4F20\u56DB\u8FB9\u9762\u540C\u4E00\u6761\u8FB9\u7684\u4E24\u4E2A\u9876\u70B9\u952E\uFF0C\u5982 ["a","b"]');
      return change2({ elements: [mesh] }, "Loop cut", () => info2(cutRing(mesh, edge, count)));
    });
    add3("slice", "\u6309\u5C40\u90E8 cuts:{x:[0,8],y:[4]} \u6216 grid:16 \u5207\u5272\u65B9\u76D2 ids\uFF0C\u4FDD\u7559\u5916\u4FA7 UV\u3002", ({ ids, cuts = {}, grid }) => {
      if (Format.box_uv && !Format.optional_box_uv) throw Error("\u5F53\u524D\u683C\u5F0F\u4EC5\u652F\u6301\u76D2\u5F0F UV\uFF0C\u5207\u5272\u9700\u8981\u652F\u6301\u9010\u9762 UV \u7684\u683C\u5F0F");
      const originals = ids.map((id, i) => find2(Cube.all, id, `ids[${i}]`));
      if (new Set(originals).size !== ids.length) throw Error("ids \u591A\u6B21\u6307\u5411\u540C\u4E00\u65B9\u76D2\uFF0C\u8BF7\u4EC5\u4FDD\u7559\u4E00\u4E2A\u540D\u79F0\u6216 UUID");
      for (const [i, c] of originals.entries()) {
        if (c.locked) throw Error(`ids[${i}] \u65B9\u76D2\u300C${c.name}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
        if (c.inflate) throw Error(`ids[${i}] \u65B9\u76D2\u300C${c.name}\u300D\u9700\u5148\u5C06 inflate \u8BBE\u4E3A 0`);
      }
      const plans = originals.map((c) => splitBox(c, cuts, grid));
      const aspects = { elements: originals.slice(), outliner: true };
      return change2(aspects, "Slice cubes", () => {
        const ids2 = [];
        originals.forEach((c, i) => {
          const parts = plans[i];
          if (parts.length === 1) return;
          const template = c.getSaveCopy();
          delete template.uuid;
          parts.forEach(({ from, to, faces }, j) => {
            const part = j ? new Cube({ ...template, name: `${template.name}_${j}` }) : c;
            part.box_uv = false;
            part.autouv = 0;
            part.from = from;
            part.to = to;
            for (const [key, f] of Object.entries(faces)) {
              part.faces[key].uv = f.uv;
              if (f.inside) part.faces[key].texture = null;
            }
            if (j) {
              aspects.elements.push(part);
              part.addTo(c.parent).init();
            }
            part.preview_controller.updateGeometry(part);
            part.preview_controller.updateUV(part);
            ids2.push(part.uuid);
          });
        });
        return info2(ids2);
      });
    });
    add3("geometry", "\u5BFC\u5165 Bedrock \u51E0\u4F55 JSON data \u7684\u9AA8\u9ABC\u3001\u65B9\u76D2\u548C UV\uFF0Cindex \u9ED8\u8BA4 0\u3002", ({ data, index = 0 }) => {
      const model = data?.["minecraft:geometry"]?.[index];
      if (!model) throw Error(`\u672A\u627E\u5230 data["minecraft:geometry"][${index}]\uFF0C\u8BF7\u4F20\u5165 Bedrock \u51E0\u4F55 JSON\uFF0Cindex \u4ECE 0 \u5F00\u59CB`);
      if (!model.bones?.length) throw Error(`data["minecraft:geometry"][${index}].bones \u9700\u5305\u542B\u81F3\u5C11\u4E00\u6839\u9AA8\u9ABC`);
      const groups = [], cubes = [], remaining = new Set(model.bones);
      const point2 = ([x, y, z]) => [-x, y, z];
      while (remaining.size) {
        const bone = [...remaining].find((b) => !b.parent || groups.some((g) => g.name === b.parent));
        if (!bone) {
          const names = new Set(model.bones.map((b) => b.name));
          const missing = [...remaining].find((b) => !names.has(b.parent));
          if (missing) throw Error(`\u9AA8\u9ABC\u300C${missing.name}\u300D\u7684 parent\u300C${missing.parent}\u300D\u4E0D\u5B58\u5728\uFF0C\u9700\u6307\u5411 bones \u4E2D\u7684\u9AA8\u9ABC\u6216\u7559\u7A7A`);
          throw Error("bones \u7684 parent \u5F15\u7528\u6210\u73AF\uFF0C\u9700\u65AD\u5F00\u5FAA\u73AF\u5E76\u6307\u5411\u6839\u9AA8\u9ABC");
        }
        groups.push({ name: bone.name, parent: bone.parent, origin: point2(bone.pivot ?? [0, 0, 0]), rotation: bone.rotation?.map((v, i) => i === 2 ? v : -v) });
        for (const c of bone.cubes ?? []) {
          const from = point2(c.origin);
          from[0] -= c.size[0];
          const s = { name: `${bone.name}_${cubes.length}`, from, to: from.map((v, i) => v + c.size[i]), group: bone.name, origin: c.pivot && point2(c.pivot), rotation: c.rotation?.map((v, i) => i === 2 ? v : -v) };
          if (Array.isArray(c.uv)) s.uv = c.uv;
          else if (c.uv) s.faces = Object.fromEntries(Object.entries(c.uv).map(([k, f]) => [k, { uv: [...f.uv, ...f.uv.map((x, i) => x + f.uv_size[i])] }]));
          cubes.push(s);
        }
        remaining.delete(bone);
      }
      return ops2.edit.run({ groups, cubes });
    });
    add3("solids", "\u7F51\u683C items\uFF1Aname\u3001kind\uFF08sphere/cylinder/icosahedron/octahedron/dodecahedron\uFF09\u3001origin\u3001radius\u3001height\u3001segments\u3001detail\u3001group\u3001texture\u3002", ({ items }) => {
      const models = items.map((s, i) => {
        const { radius: radius2 = 1, height = 2, segments = 12, detail = 0 } = s;
        if (!Number.isInteger(segments) || segments < 3 || segments > 128) throw Error(`items[${i}].segments \u987B\u4E3A 3 \u5230 128 \u7684\u6574\u6570`);
        if (!Number.isInteger(detail) || detail < 0 || detail > 6) throw Error(`items[${i}].detail \u987B\u4E3A 0 \u5230 6 \u7684\u6574\u6570`);
        if (!(radius2 > 0)) throw Error(`items[${i}].radius \u987B\u5927\u4E8E 0`);
        if (!(height > 0)) throw Error(`items[${i}].height \u987B\u5927\u4E8E 0`);
        const shapes = { sphere: () => new THREE.SphereGeometry(radius2, segments, Math.max(2, Math.floor(segments / 2))), cylinder: () => new THREE.CylinderGeometry(radius2, radius2, height, segments, 1, !!s.open), icosahedron: () => new THREE.IcosahedronGeometry(radius2, detail), octahedron: () => new THREE.OctahedronGeometry(radius2, detail), dodecahedron: () => new THREE.DodecahedronGeometry(radius2, detail) };
        if (!Object.hasOwn(shapes, s.kind)) throw Error(`items[${i}].kind \u53EF\u9009 ${Object.keys(shapes).join("\u3001")}`);
        const geo = shapes[s.kind](), vertices = [], faces = [], indices = /* @__PURE__ */ new Map(), pos = geo.attributes.position;
        const count = geo.index?.count ?? pos.count;
        for (let i2 = 0; i2 < count; i2 += 3) {
          const face2 = [];
          for (let j = i2; j < i2 + 3; j++) {
            const p = geo.index?.getX(j) ?? j;
            const v = [pos.getX(p), pos.getY(p), pos.getZ(p)].map((n) => +n.toFixed(6)), key = v.join(",");
            if (!indices.has(key)) indices.set(key, vertices.push(v) - 1);
            face2.push(indices.get(key));
          }
          if (new Set(face2).size === 3) faces.push(face2);
        }
        geo.dispose();
        return { ...s, vertices, faces };
      });
      return ops2.mesh.run({ items: models });
    });
    add3("mesh_select", "\u9009\u62E9\u7F51\u683C id \u7684 vertices\u3001edges\uFF08\u9876\u70B9\u952E\u5BF9\uFF09\u6216 faces\uFF0C\u5747\u4F20\u952E\u6570\u7EC4\u3002", ({ id, vertices = [], edges: edges2 = [], faces = [] }) => {
      const m = find2(Mesh.all, id, "id");
      const edgeKeys = edges2.flat(), keys = /* @__PURE__ */ new Set([...vertices, ...edgeKeys, ...faces.flatMap((k) => m.faces[k]?.vertices ?? [null])]);
      for (const k of keys) if (!Object.hasOwn(m.vertices, k)) {
        const field = vertices.includes(k) ? "vertices" : edgeKeys.includes(k) ? "edges" : "faces";
        if (field === "faces" && k === null) throw Error(`faces \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9762\u300C${faces.find((f) => !m.faces[f]?.vertices)}\u300D\uFF0C\u8BF7\u7528 mesh_data \u67E5\u8BE2\u9762\u952E`);
        throw Error(`${field} \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9876\u70B9\u300C${k}\u300D\uFF0C\u8BF7\u7528 mesh_data \u67E5\u8BE2\u9876\u70B9\u952E`);
      }
      unselectAll();
      m.select();
      m.getSelectedVertices(true).replace([...keys]);
      m.getSelectedEdges(true).replace(edges2);
      m.getSelectedFaces(true).replace(faces);
      updateSelection();
      return info2([keys.size, edges2.length, faces.length]);
    }, true);
    add3("topology", "\u7F51\u683C id\uFF0Cfaces \u9ED8\u8BA4\u5168\u90E8\u3002op:delete\u3001extrude(offset)\u3001subdivide\u3001flip\u3001add(polygons)\u3001merge(vertices)\u3001uv(axes)\u3001rotate_uv(degrees)\u3002", ({ id, op, faces, offset = [0, 1, 0], polygons, vertices, axes: axes5 = [0, 1], degrees = 90 }) => {
      const m = find2(Mesh.all, id, "id"), chosen = faces ?? Object.keys(m.faces);
      if (m.locked) throw Error(`\u7F51\u683C id\u300C${id}\u300D\u5DF2\u9501\u5B9A\uFF0C\u89E3\u9501\u540E\u91CD\u8BD5`);
      if (!Array.isArray(chosen)) throw Error("faces \u9700\u4F20\u9762\u952E\u6570\u7EC4\uFF0C\u7701\u7565\u8868\u793A\u5168\u90E8\u9762");
      const missing = chosen.findIndex((k) => !Object.hasOwn(m.faces, k));
      if (missing !== -1) throw Error(`faces[${missing}] \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9762\u300C${chosen[missing]}\u300D\uFF0C\u7528 mesh_data \u67E5\u8BE2\u9762\u952E`);
      const check2 = (vs) => {
        const field = op === "add" ? "polygons" : "vertices";
        if (!Array.isArray(vs) || !vs.length) throw Error(`${field} \u9700\u4F20\u975E\u7A7A\u9876\u70B9\u952E\u6570\u7EC4`);
        const missing2 = vs.findIndex((v) => !Object.hasOwn(m.vertices, v));
        if (missing2 !== -1) throw Error(`${field} \u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u9876\u70B9\u300C${vs[missing2]}\u300D\uFF0C\u7528 mesh_data \u67E5\u8BE2\u9876\u70B9\u952E`);
      };
      const mean = (points2) => points2[0].map((_, i) => points2.reduce((sum, p) => sum + p[i], 0) / points2.length);
      const put = (vs, uv = {}, texture = false) => {
        check2(vs);
        const field = op === "add" ? "polygons \u7684\u6BCF\u4E00\u9879" : "\u65B0\u9762";
        if (![3, 4].includes(vs.length)) throw Error(`${field} \u9700\u8981 3 \u6216 4 \u4E2A\u9876\u70B9\u952E`);
        if (new Set(vs).size !== vs.length) throw Error(`${field} \u7684\u9876\u70B9\u952E\u4E0D\u80FD\u91CD\u590D`);
        m.addFaces(new MeshFace(m, { vertices: vs, uv, texture }));
      };
      const vertex = (p) => m.addVertices(p)[0];
      return change2({ elements: [m] }, "Topology", () => {
        const split = /* @__PURE__ */ new Map(), shifted = /* @__PURE__ */ new Map(), walls = /* @__PURE__ */ new Map();
        if (op === "merge") {
          check2(vertices);
          const dst = vertices[0];
          m.vertices[dst] = mean(vertices.map((k) => m.vertices[k]));
          for (const [id2, f] of Object.entries(m.faces)) {
            if (!f.vertices.some((v) => vertices.includes(v))) continue;
            for (const k of vertices.slice(1)) if (f.uv[k]) {
              f.uv[dst] ??= f.uv[k];
              delete f.uv[k];
            }
            f.vertices = [...new Set(f.vertices.map((k) => vertices.includes(k) ? dst : k))];
            if (f.vertices.length < 3) delete m.faces[id2];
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
            for (const v of vs) f.uv[v] = axes5.map((i) => m.vertices[v][i]);
            continue;
          }
          if (op === "rotate_uv") {
            const [cx, cy] = mean(vs.map((v) => f.uv[v])), angle = degrees * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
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
        const v = [...vs.slice(i), ...vs.slice(0, i)], id = signature(v[0], v[1]);
        if (!adjacency.has(id)) adjacency.set(id, []);
        adjacency.get(id).push({ key, face: face2, v });
      }
    }
    const sample = (a, b) => Array.from({ length: count + 2 }, (_, i) => a.map((x, d) => x + (b[d] - x) * i / (count + 1)));
    function divide(a, b) {
      const id = signature(a, b);
      if (!points2.has(id)) points2.set(id, [a, ...mesh.addVertices(...sample(mesh.vertices[a], mesh.vertices[b]).slice(1, -1)), b]);
      const row = points2.get(id);
      return row[0] === a ? row : row.slice().reverse();
    }
    while (queue.length) {
      const current = queue.pop();
      for (const { key, face: face2, v: [a, b, c, d] } of adjacency.get(signature(...current)) ?? []) {
        if (seen.has(key)) continue;
        seen.add(key);
        queue.push([d, c]);
        const row = divide(a, b), opp = divide(d, c), uv1 = sample(face2.uv[a], face2.uv[b]), uv2 = sample(face2.uv[d], face2.uv[c]);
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
    const axes5 = ["x", "y", "z"].map((axis, i) => {
      const start = c.from[i], end = c.to[i], p = cuts[axis]?.slice() ?? [];
      if (!(end > start)) throw Error(`${c.name ?? "\u65B9\u76D2"} \u7684 ${axis} \u8F74\u539A\u5EA6\u987B\u4E3A\u6B63\uFF0C\u5373 to[${i}] > from[${i}]`);
      if (grid) {
        if ((end - start) / grid > 1024) throw Error(`${axis} \u8F74\u5207\u5272\u8FC7\u5BC6\uFF0C\u8BF7\u589E\u5927 grid\uFF0C\u4F7F\u8F74\u957F\u4E0E grid \u7684\u6BD4\u503C\u4E0D\u8D85\u8FC7 1024`);
        const offset = i === 1 ? 0 : grid / 2;
        for (let k = 1; k <= Math.ceil((end - start) / grid); k++) p.push((Math.floor((start - offset) / grid) + k) * grid + offset);
      }
      return [start, ...new Set(p.filter((v) => Number.isFinite(v) && v > start && v < end).sort((a, b) => a - b)), end];
    });
    if (axes5.reduce((n, a) => n * (a.length - 1), 1) > 2048) throw Error("\u5355\u4E2A\u65B9\u76D2\u6700\u591A\u5207\u6210 2048 \u5757\uFF0C\u8BF7\u51CF\u5C11 cuts \u5207\u70B9\u6216\u589E\u5927 grid");
    const basis = { north: [-1, -2, -3], south: [1, -2, 3], west: [3, -2, -1], east: [-3, -2, 1], up: [1, 3, 2], down: [1, -3, -2] };
    const result = [];
    for (const x of axes5[0].slice(1)) for (const y of axes5[1].slice(1)) for (const z of axes5[2].slice(1)) {
      const to = [x, y, z], from = to.map((v, i) => axes5[i][axes5[i].indexOf(v) - 1]), faces = {};
      for (const [k, face2] of Object.entries(c.faces)) {
        let [u, v, n] = basis[k];
        for (let r = 0; r < (face2.rotation ?? 0); r += 90) [u, v] = [v, -u];
        const frac = (a, high) => {
          const i = Math.abs(a) - 1, lo = c.from[i], hi = c.to[i], p = (high === a > 0 ? to : from)[i];
          return (a > 0 ? p - lo : hi - p) / (hi - lo);
        };
        const uv = [u, v, u, v].map((a, i) => face2.uv[i % 2] + frac(a, i >= 2) * (face2.uv[i % 2 + 2] - face2.uv[i % 2]));
        faces[k] = { uv, inside: frac(n, true) < 1 };
      }
      result.push({ from, to, faces });
    }
    return result;
  }

  // desktop/controls.js
  var compact = (text) => String(text ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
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
  var settle = () => new Promise((resolve3) => setTimeout(resolve3, 32));
  var visible2 = (node) => node?.isConnected && node.getClientRects().length && getComputedStyle(node).visibility === "visible";
  var sensitive = (node) => node.matches("input[type=password],input[type=file]");
  var label2 = (node) => compact(node.getAttribute("aria-label") || node.title || node.placeholder || node.innerText || node.id);
  var controls = "button,input,textarea,select,[contenteditable=true],[role=button],[role=menuitem],[tabindex],.tool,.menu li,.panel_handle,.tab,canvas";
  var snapshots = /* @__PURE__ */ new Map();
  function scan(args, owner) {
    const root = args.root ? document.querySelector(args.root) : document;
    if (!root) throw Error("root \u672A\u5339\u914D\u5230\u8282\u70B9\uFF0C\u8BF7\u6838\u5BF9 CSS \u9009\u62E9\u5668\u6216\u7701\u7565 root \u626B\u63CF\u6574\u4E2A\u7A97\u53E3");
    const nodes = [...root.querySelectorAll(args.selector || controls)].filter((n) => visible2(n) && !sensitive(n));
    const token = crypto.randomUUID().slice(0, 12);
    const rows = nodes.map((n, i) => {
      const r = n.getBoundingClientRect();
      return [i, n.tagName.toLowerCase(), n.id, label2(n), ...[r.x, r.y, r.width, r.height].map(Math.round), !!n.disabled];
    });
    if (snapshots.size >= 32) snapshots.delete(snapshots.keys().next().value);
    snapshots.set(owner, { token, nodes, rows, project: Project, dialog: topDialog() });
    return { token, dialog: topDialog()?.id, ...page(rows, args) };
  }
  function resolveNode({ token, index, selector, x, y }, owner) {
    let node;
    if (index !== void 0) {
      const snap = snapshots.get(owner);
      if (!snap || snap.token !== token || snap.project !== Project || snap.dialog !== topDialog()) throw Error("token \u4E0E\u5F53\u524D\u5FEB\u7167\u4E0D\u7B26\uFF0C\u8BF7\u91CD\u65B0 scan \u83B7\u53D6 token \u548C index");
      node = snap.nodes[index];
      if (!node || label2(node) !== snap.rows[index][3]) throw Error(`index=${index} \u672A\u6307\u5411\u539F\u63A7\u4EF6\uFF0C\u8BF7\u91CD\u65B0 scan \u6838\u5BF9 index`);
    } else if (selector) {
      const matches = [...document.querySelectorAll(selector)].filter(visible2);
      if (matches.length !== 1) throw Error(`selector \u5339\u914D ${matches.length} \u4E2A\u53EF\u89C1\u63A7\u4EF6\uFF0C\u8BF7\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u6216\u7528 scan \u83B7\u53D6 token \u548C index`);
      node = matches[0];
    } else if (Number.isFinite(x) && Number.isFinite(y)) node = document.elementFromPoint(x, y);
    if (!visible2(node) || node.disabled || sensitive(node)) throw Error("\u8BF7\u7528 scan \u7684 token \u548C index \u6307\u5411\u53EF\u89C1\u4E14\u542F\u7528\u7684\u63A7\u4EF6\uFF1B\u4E0D\u652F\u6301\u5BC6\u7801\u6846\u6216\u6587\u4EF6\u6846");
    return node;
  }
  async function interact(args, owner) {
    const { op = "click", value, steps = 8, to, key, code, ctrl, alt, shift: shift2, meta } = args;
    const node = resolveNode(args, owner), box = node.getBoundingClientRect(), project = Project;
    const x = args.x ?? box.left + box.width / 2, y = args.y ?? box.top + box.height / 2;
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
      let point2 = {};
      try {
        emit(node, "mousedown", { buttons: 1 });
        for (let i = 1; i <= steps; i++) {
          if (Project !== project) throw Error("\u62D6\u52A8\u65F6\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u8BF7\u5148\u6838\u5BF9\u76EE\u6807\u5DE5\u7A0B\u548C\u63A7\u4EF6\u4F4D\u7F6E");
          point2 = { clientX: x + (to[0] - x) * i / steps, clientY: y + (to[1] - y) * i / steps };
          emit(document.elementFromPoint(point2.clientX, point2.clientY) ?? document, "mousemove", { ...point2, buttons: 1 });
          await new Promise((resolve3) => setTimeout(resolve3, 10));
        }
      } finally {
        emit(document, "mouseup", point2);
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
    if (Project !== project) return { switched: true };
    return { label: label2(node), dialog: topDialog()?.id, value: !sensitive(node) && node.matches("input,textarea,select") ? ["radio", "checkbox"].includes(node.type) ? node.checked : compact(node.value) : void 0 };
  }
  function registerControls({ add: add3, info: info2 }) {
    add3("panels", `\u5217\u51FA\u9762\u677F\u3002${paging}\u4F20\u9762\u677F id \u548C folded:true \u6298\u53E0\uFF0Cfalse \u5C55\u5F00\u3002`, (args) => {
      const panels = globalThis.Panels ?? Interface.Panels;
      if (args.folded !== void 0) {
        if (!Object.hasOwn(panels, args.id)) throw Error(`\u672A\u627E\u5230\u9762\u677F id=${args.id}\uFF0C\u7701\u7565 folded \u67E5\u770B\u53EF\u9009 id`);
        if (typeof args.folded !== "boolean") throw Error("folded \u9700\u4E3A true\uFF08\u6298\u53E0\uFF09\u6216 false\uFF08\u5C55\u5F00\uFF09");
        panels[args.id].fold(args.folded);
      }
      return info2(page(Object.entries(panels).map(([id, p]) => [id, compact(p.name), p.slot, p.folded, p.isVisible?.()]), args));
    }, true);
    add3("widget", `\u5217\u51FA\u5DE5\u5177\u680F\u63A7\u4EF6\u3002${paging}\u4F20 id \u8BFB\u53D6\u5F53\u524D\u503C\u548C\u53EF\u9009\u9879\u6216\u8303\u56F4\uFF1B\u53E6\u4F20 value \u8BBE\u7F6E\u6ED1\u5757\u6570\u503C\u3001\u4E0B\u62C9\u9009\u9879\u952E\u6216\u5F00\u5173\u5E03\u5C14\u503C\u3002`, async (args) => {
      const { id, value } = args;
      const kind = (a) => ["NumSlider", "BarSlider", "BarSelect", "Toggle"].find((k) => typeof globalThis[k] === "function" && a instanceof globalThis[k]);
      if (!id) return info2(page(Object.entries(BarItems).filter(([, a]) => kind(a)).map(([key, a]) => [key, compact(a.name), kind(a), enabled(a)]), args));
      const item = Object.hasOwn(BarItems, id) && BarItems[id], type = item && kind(item);
      if (!type || !enabled(item)) throw Error(`\u5DE5\u5177\u680F\u63A7\u4EF6 id=${id} \u4E0D\u53EF\u7528\uFF0C\u7701\u7565 id \u53EF\u67E5\u770B\u63A7\u4EF6\u53CA\u542F\u7528\u72B6\u6001`);
      const options2 = type === "BarSelect" ? Object.keys(item.options).filter((k) => enabled(item.options[k])) : void 0;
      const read = () => type === "Toggle" ? item.value : item.get();
      if (value !== void 0) {
        const event = new MouseEvent("click");
        if (type === "Toggle") {
          if (typeof value !== "boolean") throw Error(`\u5F00\u5173 ${id} \u7684 value \u9700\u4E3A true \u6216 false`);
          if (item.value !== value) item.trigger(event);
        } else if (options2) {
          if (!options2.includes(value)) throw Error(`${id} \u7684 value \u4E0D\u5728\u53EF\u7528\u9009\u9879\u4E2D\uFF0C\u4EC5\u4F20 id \u53EF\u67E5\u770B options`);
          item.change(value, event);
        } else {
          const before = Number(read());
          if (!Number.isFinite(value)) throw Error(`\u6ED1\u5757 ${id} \u7684 value \u9700\u4E3A\u6709\u9650\u6570`);
          if (!Number.isFinite(before)) throw Error(`\u65E0\u6CD5\u8BFB\u53D6\u6ED1\u5757 ${id} \u7684\u5F53\u524D\u6570\u503C\uFF0C\u8BF7\u5148\u6838\u5BF9\u63A7\u4EF6\u72B6\u6001`);
          item.onBefore?.(event);
          try {
            item.change(type === "NumSlider" ? () => value : value, event);
            item.update?.();
          } finally {
            item.onAfter?.(type === "NumSlider" ? Number(read()) - before : event);
          }
        }
        await settle();
      }
      return info2({ id, type, value: read(), options: options2, min: item.settings?.min, max: item.settings?.max });
    }, true);
    add3("scan", `\u626B\u63CF\u53EF\u89C1\u63A7\u4EF6\uFF0C\u6392\u9664\u5BC6\u7801\u6846\u548C\u6587\u4EF6\u6846\u3002\u7528 CSS \u9009\u62E9\u5668 root \u9650\u5B9A\u8303\u56F4\u3001selector \u6307\u5B9A\u63A7\u4EF6\u3002${paging}\u8FD4\u56DE token \u548C [index,\u6807\u7B7E,id,\u540D\u79F0,x,y,\u5BBD,\u9AD8,\u7981\u7528]\uFF0C\u4F9B ui \u5B9A\u4F4D\u3002`, (args, owner) => info2(scan(args, owner)), true);
    add3("ui", "\u7528\u6700\u65B0 scan \u7684 token \u548C index\u3001\u552F\u4E00 CSS selector \u6216\u7A97\u53E3\u5750\u6807 x\u3001y \u5B9A\u4F4D\u3002op \u9ED8\u8BA4 click\uFF0C\u53EF\u9009 read\u3001double\u3001right\u3001hover\u3001focus\u3001blur\u3001set\uFF08value\uFF09\u3001key\uFF08key\u3001code\uFF09\u3001scroll/wheel\uFF08dx\u3001dy \u9ED8\u8BA4 0\uFF09\u3001drag\uFF08to:[x,y]\uFF0Csteps \u9ED8\u8BA4 8\uFF0C\u6574\u6570 1\u201380\uFF09\u3002\u4FEE\u9970\u952E ctrl\u3001shift\u3001alt\u3001meta\u3002", async (args, owner) => info2(await interact(args, owner)), true);
    add3("actions", `\u5217\u51FA\u53EF\u7528\u52A8\u4F5C ID\uFF0Call:true \u5305\u542B\u7981\u7528\u9879\u3002details:true \u5206\u9875\u8FD4\u56DE\u540D\u79F0\u3001\u7C7B\u522B\u3001\u63D2\u4EF6\u548C\u53EF\u7528\u6027\u3002${paging}\u4F20 run \u76F4\u63A5\u89E6\u53D1\u52A8\u4F5C ID\uFF0C\u53EF\u914D ctrl\u3001shift\u3001alt\u3002`, async (args) => {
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
      for (const [id, a] of Object.entries(BarItems)) {
        const ok = enabled(a) && typeof a.trigger === "function";
        if (ok || all) rows.push([id, compact(a.name), a.category, a.plugin?.id ?? String(a.plugin ?? ""), ok]);
      }
      return info2(details ? page(rows, args) : rows.filter((r) => r.join(" ").toLowerCase().includes(search.toLowerCase())).map((r) => r[0]));
    }, true);
    add3("dialog", "\u8BFB\u53D6\u5F53\u524D\u5BF9\u8BDD\u6846\u7684\u8868\u5355\u503C\uFF08\u4E0D\u542B\u5BC6\u7801\u548C\u6587\u4EF6\uFF09\u3002details:true \u9644 id\u3001\u5B57\u6BB5\u7C7B\u578B\u548C\u9009\u9879\u3002\u53EF\u4F20 id \u6838\u5BF9\u76EE\u6807\uFF0Cvalues:{\u5B57\u6BB5\u540D:\u503C} \u586B\u8868\uFF0Cconfirm:true \u63D0\u4EA4\u6216 cancel:true \u53D6\u6D88\u3002", async ({ id, values, confirm, cancel, details }) => {
      const dialog = topDialog();
      if (!dialog) throw Error("\u5F53\u524D\u6CA1\u6709\u5BF9\u8BDD\u6846\uFF0C\u8BF7\u5148\u6253\u5F00\u76EE\u6807\u5BF9\u8BDD\u6846");
      if (id && id !== dialog.id) throw Error(`id=${id} \u4E0E\u5F53\u524D\u5BF9\u8BDD\u6846\u4E0D\u7B26\uFF0C\u5355\u4F20 details:true \u6838\u5BF9 id`);
      if (cancel && confirm) throw Error("confirm:true \u548C cancel:true \u53EA\u80FD\u9009\u4E00\u4E2A");
      if (cancel) {
        dialog.cancel();
        await settle();
        return info2({ cancelled: dialog.id });
      }
      const form = dialog.form_config ?? dialog.form?.config ?? {};
      const fields2 = Object.entries(form).filter(([, f]) => f && typeof f === "object").map(([k, f]) => [k, f.type ?? "text", compact(f.label), Object.keys(f.options ?? {})]);
      if (values) {
        dialog.setFormValues(values);
        await settle();
      }
      const result = { ...dialog.getFormResult?.() };
      for (const [key, type] of fields2) if (type === "password" || type === "file") delete result[key];
      if (confirm) {
        if (topDialog() !== dialog) throw Error("\u5BF9\u8BDD\u6846\u5DF2\u5207\u6362\uFF0C\u672A\u63D0\u4EA4\uFF1B\u5355\u4F20 details:true \u6838\u5BF9\u5F53\u524D id");
        dialog.confirm();
        await settle();
      }
      return info2(details ? { id: dialog.id, fields: fields2, values: result, active: topDialog()?.id } : result);
    }, true);
  }

  // desktop/native.js
  function find(list3, id, field = "\u76EE\u6807") {
    const matches = list3.filter((o) => o.uuid === id || o.name === id);
    if (!matches.length) throw Error(`${field}=${id} \u672A\u5339\u914D\u5230\u5BF9\u8C61\uFF0C\u8BF7\u6838\u5BF9\u540D\u79F0\u6216 UUID`);
    if (matches.length > 1) throw Error(`${field}=${id} \u5339\u914D\u591A\u4E2A\u5BF9\u8C61\uFF0C\u8BF7\u6539\u7528 UUID`);
    return matches[0];
  }
  function change(aspects, label3, fn, revert) {
    if (Undo.current_save) throw Error("\u8BF7\u5148\u5B8C\u6210\u6216\u53D6\u6D88\u5F53\u524D\u7F16\u8F91");
    Undo.initEdit(aspects);
    try {
      const value = fn();
      Undo.finishEdit(label3);
      Canvas.updateAll();
      return value;
    } catch (e) {
      if (Undo.current_save) Undo.cancelEdit(revert);
      throw e;
    }
  }
  function info(value) {
    return { text: JSON.stringify(value) ?? "\u5B8C\u6210" };
  }
  var ops = {};
  function add2(name, help, run, shared = false) {
    ops[name] = { help, run, shared };
  }
  registerExtensions({ add: add2, change, find, info });
  registerGeometry({ add: add2, change, find, info, ops });
  add2("edit", editHelp, edit);
  add2("curve", curveHelp, curve);
  add2("motion", motionHelp, motion);
  add2("constraint", constraintHelp, changeConstraints);
  for (const [name, help] of Object.entries(mappingHelp)) add2(name, help, ({ op, ...input }) => {
    if (op === "show") return { text: mappingInfo(resolveMapping(), name === "third_person") };
    if (op === "code") return { text: mappingCode(resolveMapping(), input), code: true };
    if (op === "preview") {
      const third = name === "third_person";
      const { adjust, matrices, ...options2 } = input;
      for (const key of Object.keys(options2)) if (![third ? "firstPerson" : "thirdPerson", "animation_id", "times", "views", "width", "height", "columns", "background", "rig"].includes(key)) throw Error(`\u8BD5\u6446\u672A\u77E5\u5B57\u6BB5 ${key}\uFF0C\u6821\u51C6\u53C2\u6570\u653E\u5165 adjust`);
      if (matrices !== void 0 && typeof matrices !== "boolean") throw Error("matrices \u9700\u4E3A\u5E03\u5C14\u503C");
      if (matrices && !third) throw Error("\u8981\u6838\u5BF9\u73A9\u5BB6\u5C42\u77E9\u9635\uFF0C\u8BF7\u7528 third_person \u7684 preview");
      if (matrices && options2.times?.length > 3) throw Error("\u77E9\u9635\u5BF9\u7167\u6BCF\u6B21\u6700\u591A 3 \u4E2A\u65F6\u95F4\u70B9");
      return render({ ...options2, [third ? "thirdPerson" : "firstPerson"]: true, [third ? "thirdAdjust" : "firstAdjust"]: adjust, matrices });
    }
    return changeMapping(op, input, name === "third_person");
  });
  add2("render", renderHelp, render);
  add2("audit", auditHelp, audit);
  add2("close_draft", "\u5173\u95ED\u5E76\u4E22\u5F03\u81EA\u5DF1\u521B\u5EFA\u4E14\u72EC\u5360\u7684\u672A\u4FDD\u5B58\u8349\u7A3F\u3002\u5355\u72EC\u8C03\u7528\uFF0Cname \u586B\u5B8C\u6574\u5DE5\u7A0B\u540D\uFF0Cconfirm \u586B\u5DE5\u7A0B UUID\u3002", () => {
    throw Error("close_draft \u4E0D\u80FD\u653E\u5728 batch \u4E2D\uFF0C\u8BF7\u5355\u72EC\u8C03\u7528");
  }, true);
  add2("environment", "\u67E5\u770B Blockbench \u7248\u672C\u3001\u683C\u5F0F ID\u3001\u6253\u5F00\u7684\u5DE5\u7A0B\u6570\u548C\u5B9E\u4F8B ID\u3002", () => info({ version: Blockbench.version, projects: ModelProject.all.length, formats: Object.keys(Formats), instance: instanceId }));
  add2("script", "code \u4E3A\u53EF\u4FE1\u7684\u5F02\u6B65 JS \u51FD\u6570\u4F53\uFF081\u20134000 \u5B57\u7B26\uFF09\uFF0Cproject \u6307\u5411\u5F53\u524D\u5DE5\u7A0B\u3002\u6BCF\u6B21\u9700\u672C\u673A\u786E\u8BA4\uFF0C\u4FEE\u6539\u6A21\u578B\u987B\u81EA\u884C\u5904\u7406 Undo\u3002", async ({ code }) => {
    if (typeof code !== "string" || !code.trim() || code.length > 4e3) throw Error("code \u9700\u4E3A\u975E\u7A7A JS \u5B57\u7B26\u4E32\uFF0C\u6700\u591A 4000 \u5B57\u7B26");
    if (!window.confirm(`\u811A\u672C\u80FD\u8BBF\u95EE\u6574\u4E2A Blockbench \u7A97\u53E3\u548C\u5176\u4ED6\u5DE5\u7A0B\u3002\u4EC5\u8FD0\u884C\u4F60\u4FE1\u4EFB\u7684\u5185\u5BB9\u3002
\u5F53\u524D\u5DE5\u7A0B ${Project.name}

${code}

\u786E\u8BA4\u8FD0\u884C\u6B64\u811A\u672C\uFF1F`)) throw Error("\u672C\u673A\u5DF2\u53D6\u6D88\uFF0C\u811A\u672C\u672A\u6267\u884C");
    const execute = new Function("project", `"use strict";return (async()=>{
${code}
})()`);
    return info(await execute(Project));
  }, true);
  add2("window", "\u622A\u56FE target\uFF1Aviewport \u5F53\u524D\u89C6\u53E3\uFF08\u9ED8\u8BA4\uFF09\u3001app \u6574\u4E2A\u7A97\u53E3\u3001texture \u8D34\u56FE\u7F16\u8F91\u5668\u3002\u56FE\u7247\u53EF\u80FD\u5305\u542B\u5176\u4ED6\u5DE5\u7A0B\u4FE1\u606F\u3002", ({ target = "viewport" }) => new Promise((resolve3, reject) => {
    const timer = setTimeout(() => reject(Error(`\u622A\u56FE\u8D85\u65F6\uFF088 \u79D2\uFF09\uFF0C\u8BF7\u68C0\u67E5 target=${target} \u5BF9\u5E94\u7684\u89C6\u56FE\u662F\u5426\u53EF\u7528`)), 8e3);
    const output = (url) => {
      clearTimeout(timer);
      resolve3({ text: target, image: url.split(",")[1], mimeType: url.slice(5, url.indexOf(";")) });
    };
    if (target === "app") Screencam.fullScreen({}, output);
    else if (target === "texture") Screencam.screenshot2DEditor({}, output);
    else Screencam.screenshotPreview(Preview.selected, {}, output);
  }), true);
  add2("viewport", "\u8BFB\u53D6\u6240\u6709\u89C6\u53E3\u3002\u53EF\u8C03\u6574\u6D3B\u52A8\u89C6\u89D2\uFF1Aposition \u548C target \u5747\u4E3A [x,y,z]\uFF0Czoom>0\uFF0C0<fov<180\uFF08\u5EA6\uFF09\u3002", ({ position, target, zoom, fov }) => {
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
  add2("click", "\u70B9\u51FB CSS selector \u9996\u4E2A\u5339\u914D\u63A7\u4EF6\uFF08\u9ED8\u8BA4\u53D6\u4E2D\u5FC3\uFF09\uFF0C\u6216\u6309\u7A97\u53E3\u5750\u6807 x\u3001y \u70B9\u51FB\u3002\u9ED8\u8BA4\u5DE6\u952E\uFF0Cright:true \u53F3\u952E\u3002\u4EC5\u9650\u72EC\u5360\u7F16\u8F91\u5668\u65F6\u4F7F\u7528\u3002", ({ selector, x, y, right }) => {
    const item = selector ? document.querySelector(selector) : document.elementFromPoint(x, y);
    if (!item || !item.getClientRects().length || item.disabled) throw Error("\u8BF7\u7528 selector \u6216 x\u3001y \u6307\u5411\u53EF\u89C1\u4E14\u5DF2\u542F\u7528\u7684\u63A7\u4EF6");
    const box = item.getBoundingClientRect();
    const init = { clientX: x ?? box.left + box.width / 2, clientY: y ?? box.top + box.height / 2, button: right ? 2 : 0, bubbles: true, cancelable: true };
    for (const event of ["mousedown", "mouseup", right ? "contextmenu" : "click"]) item.dispatchEvent(new MouseEvent(event, init));
    return info(item.id || item.tagName);
  }, true);
  add2("molang", "\u8BFB\u53D6\u9884\u89C8\u53D8\u91CF\u540D\u548C\u5360\u4F4D\u8868\u8FBE\u5F0F\u3002\u4F20 text \u66FF\u6362\u5168\u90E8\u8868\u8FBE\u5F0F\uFF0C\u7A7A\u5B57\u7B26\u4E32\u6E05\u7A7A\u3002", ({ text }) => {
    if (text !== void 0) {
      if (typeof text !== "string") throw Error("text \u9700\u4E3A\u5B57\u7B26\u4E32\uFF1B\u53EA\u8BFB\u65F6\u7701\u7565 text");
      Project.variable_placeholders = text;
      const panel = Panels.variable_placeholders?.inside_vue;
      if (panel) panel.text = text;
    }
    return info({ text: Project.variable_placeholders, variables: Object.keys(Animator.MolangParser?.global_variables ?? {}) });
  }, true);
  add2("checkpoint", "\u5217\u51FA\u672C\u5DE5\u7A0B\u68C0\u67E5\u70B9 [\u540D\u79F0,\u64A4\u9500\u4F4D\u7F6E]\u3002name \u4FDD\u5B58\u6216\u8986\u76D6\u68C0\u67E5\u70B9\uFF0Crestore \u586B\u540D\u79F0\uFF0C\u6CBF\u5F53\u524D\u5206\u652F\u64A4\u9500\u5230\u8BE5\u4F4D\u7F6E\u3002", ({ name, restore }, owner) => {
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
  add2("selection", "\u5217\u51FA\u5F53\u524D\u9009\u4E2D\u7684\u5143\u7D20\u548C\u7EC4\uFF0C\u8FD4\u56DE [\u540D\u79F0,UUID] \u6570\u7EC4\u3002", () => info([...Outliner.selected, ...Group.all.filter((g) => g.selected)].map((x) => [x.name, x.uuid])));
  add2("select", "\u7528 ids \u6570\u7EC4\u66FF\u6362\u5F53\u524D\u9009\u62E9\u3002\u6BCF\u9879\u4E3A\u5143\u7D20\u6216\u7EC4\u7684\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF0C[] \u6E05\u7A7A\u9009\u62E9\u3002", ({ ids }) => {
    const items = ids.map((id, i) => find([...Outliner.elements, ...Group.all], id, `ids[${i}]`));
    unselectAll();
    for (const item of items) item.selectLow?.() ?? (item.selected = true);
    updateSelection();
    return info(items.map((i) => i.uuid));
  }, true);
  add2("objects", "\u6279\u91CF\u4FEE\u6539\u5143\u7D20\u6216\u7EC4\u3002items \u6BCF\u9879\u542B id\uFF08\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF09\uFF0C\u53EF\u6539 name\u3001parent\uFF08\u7EC4\u540D\u3001UUID \u6216 root\uFF09\u3001rotation:[x,y,z]\uFF08\u5EA6\uFF09\u3001origin:[x,y,z]\u3001visibility\uFF08\u5E03\u5C14\uFF09\u3002duplicate:true \u5148\u590D\u5236\u518D\u6539\u526F\u672C\uFF0Cremove:true \u76F4\u63A5\u5220\u9664\u539F\u5BF9\u8C61\u3002", ({ items }) => {
    const objects = items.map((x, i) => find([...Outliner.elements, ...Group.all], x.id, `items[${i}].id`));
    const aspects = { outliner: true, elements: [...Outliner.elements], groups: [...Group.all] };
    return change(aspects, "Batch objects", () => {
      const verifyIK = items.some((s) => s.parent || s.remove || s.duplicate) && watchIK();
      const ids = items.map((s, i) => {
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
      return info(ids);
    }, true);
  });
  add2("history", "\u67E5\u770B\u64A4\u9500\u4F4D\u7F6E\u548C\u6700\u8FD1 10 \u6761\u8BB0\u5F55\u3002action \u7528 undo \u64A4\u9500\u6216 redo \u91CD\u505A\uFF0Csteps \u4E3A 1\u2013100 \u7684\u6574\u6570\uFF08\u9ED8\u8BA4 1\uFF09\u3002", ({ action, steps = 1 }) => {
    if (action) {
      if (!["undo", "redo"].includes(action)) throw Error("action \u53EA\u80FD\u662F undo \u6216 redo\uFF1B\u53EA\u8BFB\u65F6\u7701\u7565 action");
      if (!Number.isInteger(steps) || steps < 1 || steps > 100) throw Error("steps \u9700\u4E3A 1\u2013100 \u7684\u6574\u6570");
      for (let i = 0; i < steps; i++) Undo[action]();
    }
    return info({ index: Undo.index, recent: Undo.history.slice(-10).map((x) => x.action) });
  }, true);
  add2("modes", "\u67E5\u770B\u5F53\u524D\u6A21\u5F0F active \u548C\u53EF\u7528\u6A21\u5F0F available\u3002\u4F20 id \u5207\u6362\u6A21\u5F0F\u3002", ({ id }) => {
    if (id) {
      if (!Object.hasOwn(Modes.options, id) || !Condition(Modes.options[id].condition)) throw Error(`\u6A21\u5F0F id=${id} \u4E0D\u53EF\u7528\uFF0C\u7701\u7565 id \u67E5\u770B available`);
      Modes.options[id].trigger();
    }
    return info({ active: Modes.selected?.id, available: Object.keys(Modes.options).filter((k) => Condition(Modes.options[k].condition)) });
  }, true);
  registerControls({ add: add2, info });
  add2("timeline", "\u8BFB\u53D6\u5F53\u524D\u52A8\u753B\u7247\u6BB5\u548C\u65F6\u95F4\u3002clip \u6309\u552F\u4E00\u540D\u79F0\u6216 UUID \u9009\u7247\u6BB5\uFF0Ctime \u5B9A\u4F4D\u5230\u6307\u5B9A\u79D2\uFF0Cplay:true \u64AD\u653E\u3001false \u6682\u505C\u3002", ({ time, clip, play }) => {
    if (clip) find(Project.animations, clip, "clip").select();
    if (time != null) {
      Timeline.setTime(time);
      Animator.preview();
    }
    if (play === true) Timeline.start();
    if (play === false) Timeline.pause();
    return info({ time: Timeline.time, clip: Animation.selected?.name });
  }, true);
  add2("texture", "\u6309 id\uFF08\u552F\u4E00\u540D\u79F0\u6216 UUID\uFF09\u8BFB\u53D6\u8D34\u56FE\u56FE\u50CF\uFF0C\u7701\u7565\u65F6\u53D6\u9ED8\u8BA4\u8D34\u56FE\u3002list:true \u6539\u4E3A\u5217\u51FA [UUID,\u540D\u79F0,\u5BBD,\u9AD8]\u3002", ({ id, list: list3 }) => {
    if (list3) return info(Texture.all.map((t2) => [t2.uuid, t2.name, t2.width, t2.height]));
    const t = id ? find(Texture.all, id, "id") : Texture.getDefault();
    if (!t) throw Error("\u6CA1\u6709\u9ED8\u8BA4\u8D34\u56FE\uFF0C\u8BF7\u7528 list:true \u67E5\u770B\u53EF\u9009 id \u6216\u5148\u6DFB\u52A0\u8D34\u56FE");
    return { text: t.name, image: t.canvas.toDataURL().split(",")[1] };
  });
  add2("paint", "\u6309 id\uFF08\u8D34\u56FE\u540D\u6216 UUID\uFF09\u7ED8\u5236 strokes \u6570\u7EC4\uFF0C\u53D7 pixels \u9009\u533A\u9650\u5236\u3002\u6BCF\u9879\u53EF\u586B rect:[x,y,w,h]\u3001\u8FDE\u7EBF points:[[x,y],\u2026]\uFF08\u76F8\u90BB\u70B9\u5404\u8F74\u6700\u591A 8192 \u50CF\u7D20\uFF09\u6216\u540C\u56FE\u590D\u5236 copy:[\u6E90x,\u6E90y,\u6E90\u5BBD,\u6E90\u9AD8,\u76EE\u6807x,\u76EE\u6807y,\u76EE\u6807\u5BBD,\u76EE\u6807\u9AD8]\u3002\u5355\u9879\u53C2\u6570\u4F18\u5148\u4E8E brush \u9884\u8BBE\uFF1Acolor \u9ED8\u8BA4\u9ED1\u8272\uFF0Csize \u9ED8\u8BA4 1 \u50CF\u7D20\uFF0Cerase:true \u64E6\u9664\uFF0Cgradient:[\u8D77\u8272,\u7EC8\u8272] \u9700\u914D rect\u3002", ({ id, strokes }, owner) => {
    const t = find(Texture.all, id, "id");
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
  add2("mesh", "\u521B\u5EFA\u7F51\u683C\u3002items \u6BCF\u9879\u542B name\u3001vertices:[[x,y,z],\u2026] \u548C faces\uFF08\u6BCF\u9762 3 \u6216 4 \u4E2A\u9876\u70B9\u7D22\u5F15\uFF0C\u4ECE 0 \u8D77\uFF09\u3002\u53EF\u4F20 origin:[x,y,z]\u3001group \u548C texture\uFF08\u540D\u79F0\u6216 UUID\uFF09\u3002", ({ items }) => {
    if (!Format.meshes) throw Error("\u5F53\u524D\u683C\u5F0F\u4E0D\u652F\u6301 mesh\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301\u7F51\u683C\u7684\u5DE5\u7A0B\u683C\u5F0F\uFF08\u5982 free\uFF09");
    const aspects = { elements: [], outliner: true };
    return change(aspects, "Build meshes", () => info(items.map((s, index) => {
      const m = new Mesh({ name: s.name, origin: s.origin, vertices: {} });
      aspects.elements.push(m);
      const keys = m.addVertices(...s.vertices);
      const texture = s.texture ? find(Texture.all, s.texture, `items[${index}].texture`).uuid : false;
      for (const face2 of s.faces) {
        if (![3, 4].includes(face2.length) || face2.some((i) => !keys[i])) throw Error(`items[${index}].faces \u6BCF\u9762\u9700\u542B 3 \u6216 4 \u4E2A vertices \u7D22\u5F15\uFF0C\u4ECE 0 \u8D77\u4E14\u5C0F\u4E8E ${keys.length}`);
        const vertices = face2.map((i) => keys[i]);
        m.addFaces(new MeshFace(m, { vertices, texture }));
      }
      if (s.group) m.addTo(find(Group.all, s.group, `items[${index}].group`));
      m.init();
      return m.uuid;
    })));
  });
  add2("mesh_data", "\u6309 id\uFF08\u7F51\u683C\u540D\u6216 UUID\uFF09\u8BFB\u53D6\u9876\u70B9\u548C\u9762\u3002\u7528\u8FD4\u56DE\u7684\u952E\u4FEE\u6539 vertices:{\u9876\u70B9\u952E:[x,y,z]} \u6216\u66FF\u6362\u6307\u5B9A\u9762\u7684 uv:{\u9762\u952E:{\u9876\u70B9\u952E:[u,v]}}\u3002", ({ id, vertices, uv }) => {
    const m = find(Mesh.all, id, "id");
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
      return info(id);
    });
  });
  add2("codec", "\u6309\u5BFC\u51FA\u5668 id \u7F16\u8BD1\u5E76\u8FD4\u56DE\u6587\u672C\uFF0Coptions \u9ED8\u8BA4\u4E3A {}\u3002\u5728 bb_call \u9876\u5C42\u4F20 raw:true \u53EF\u53D6\u5B8C\u6574\u6587\u672C\u3002", ({ id, options: options2 }) => {
    if (!Object.hasOwn(Codecs, id) || !Codecs[id].compile) throw Error(`\u5BFC\u51FA\u5668 id=${id} \u4E0D\u53EF\u7528\uFF0C\u7528 bb_inspect(section="codecs") \u67E5\u770B\u53EF\u7528 ID`);
    const data = Codecs[id].compile(options2 ?? {});
    return typeof data === "string" ? { text: data } : info(data);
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
  add2("camera", "\u5217\u51FA\u672C\u5DE5\u7A0B\u7684\u79BB\u5C4F\u76F8\u673A\u9884\u8BBE\u3002\u4F20 id \u4FDD\u5B58\uFF08\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u63A5\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001_ \u6216 -\uFF09\uFF0Cremove:true \u5220\u9664\u3002\u65B0\u9884\u8BBE\u9ED8\u8BA4 direction:[1,0.5,-1]\uFF08\u6A21\u578B\u4E2D\u5FC3\u6307\u5411\u76F8\u673A\u7684\u975E\u96F6\u5411\u91CF\uFF09\uFF0Cwidth\u3001height \u5404 384 \u50CF\u7D20\uFF08\u6574\u6570 128\u20131024\uFF09\u3002capture:true \u4FDD\u5B58\u540E\u622A\u56FE\uFF0C\u53EF\u4F20 animation_id\uFF08\u540D\u79F0\u6216 UUID\uFF09\u548C times\uFF081\u201364 \u4E2A\u975E\u8D1F\u79D2\u6570\uFF09\u3002", async ({ id, direction, width, height, remove, capture, times, animation_id }, owner) => {
    const { views, save } = preferences(owner);
    if (!id) return info([...views]);
    if (!/^[a-z][a-z0-9_-]*$/i.test(id)) throw Error("\u76F8\u673A id \u9700\u4EE5\u82F1\u6587\u5B57\u6BCD\u5F00\u5934\uFF0C\u540E\u7EED\u53EA\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u8FDE\u5B57\u7B26");
    if (remove) {
      const ok = views.delete(id);
      save();
      return info(ok);
    }
    const config = views.get(id) ?? { direction: [1, 0.5, -1], width: 384, height: 384 };
    const next = { direction: direction ?? config.direction, width: width ?? config.width, height: height ?? config.height };
    if (!Array.isArray(next.direction) || next.direction.length !== 3 || !next.direction.every(Number.isFinite) || !Math.hypot(...next.direction)) throw Error("direction \u9700\u4E3A\u975E\u96F6\u5411\u91CF [x,y,z]\uFF0C\u4E09\u9879\u5747\u4E3A\u6709\u9650\u6570");
    for (const key of ["width", "height"]) if (!Number.isInteger(next[key]) || next[key] < 128 || next[key] > 1024) throw Error(`${key} \u9700\u4E3A 128\u20131024 \u7684\u6574\u6570\uFF08\u50CF\u7D20\uFF09`);
    views.set(id, next);
    save();
    if (!capture) return info(next);
    return render({ views: { [id]: next.direction }, width: next.width, height: next.height, times, animation_id });
  });
  add2("brush", "\u5217\u51FA\u672C\u5DE5\u7A0B\u7684\u7B14\u5237\u9884\u8BBE\u3002\u4F20 name \u8BFB\u53D6\uFF0C\u53E6\u4F20 values:{size,color,erase} \u4FDD\u5B58\u6216\u8986\u76D6\uFF0C\u4F9B paint \u7684 brush \u5F15\u7528\u3002", ({ name, values }, owner) => {
    const { brushes, save } = preferences(owner);
    if (values) {
      brushes.set(name, values);
      save();
    }
    return info(name ? brushes.get(name) : [...brushes]);
  });
  add2("pixels", "\u6309 id\uFF08\u8D34\u56FE\u540D\u6216 UUID\uFF09\u67E5\u770B\u9009\u533A\uFF0Csample:[x,y] \u8BFB\u53D6 RGBA\u3002selection:[x,y,w,h] \u9650\u5236\u5F53\u524D\u667A\u80FD\u4F53\u5728\u6B64\u8D34\u56FE\u4E0A\u7684 paint \u533A\u57DF\uFF08\u50CF\u7D20\uFF09\uFF0Cselection:null \u53D6\u6D88\u9650\u5236\u3002", ({ id, sample, selection }, owner) => {
    const t = find(Texture.all, id, "id"), { selections } = preferences(owner);
    if (selection === null) selections.delete(t.uuid);
    else if (selection) {
      if (selection.length !== 4 || !selection.every(Number.isFinite)) throw Error("selection \u9700\u4E3A\u56DB\u4E2A\u6709\u9650\u6570 [x,y,w,h]\uFF0C\u53D6\u6D88\u9009\u533A\u4F20 null");
      selections.set(t.uuid, selection);
    }
    return info({ selection: selections.get(t.uuid), rgba: sample ? [...t.ctx.getImageData(...sample, 1, 1).data] : void 0 });
  });
  var prompts = { model: editHelp, animation: motionHelp, preview: renderHelp, geometry: auditHelp };
  var resources = { tree: () => info([...Group.all, ...Outliner.elements].map((x) => [x.uuid, x.name, x.parent?.uuid])), textures: () => ops.texture.run({ list: true }), validation: () => info([...Validator.errors, ...Validator.warnings].map((x) => x.message)) };
  function catalog({ kind = "tool", search = "", name }) {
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
    return { text: matches.join(" ") };
  }
  async function call({ kind = "tool", name, args = {}, raw, shared }, owner) {
    catalog({ kind, name });
    if (kind === "prompt") return { text: prompts[name] };
    if (kind === "resource") return resources[name]();
    if (ops[name].shared && !shared) throw Error(`${name} \u6D89\u53CA\u5171\u4EAB\u7F16\u8F91\u5668\uFF0C\u4EC5\u5728\u83B7\u6388\u6743\u72EC\u5360\u65F6\u4F20 shared:true`);
    const out = await ops[name].run(args, owner, shared);
    if (!raw && name !== "curve" && !Object.hasOwn(mappingHelp, name) && out.text.length > 3200) out.text = out.text.slice(0, 3200) + "\u2026 \u8BFB\u53D6\u5B8C\u6574\u5185\u5BB9\u4F20 raw:true";
    return out;
  }
  add2("batch", "\u6309\u987A\u5E8F\u6267\u884C steps:[{name,args},\u2026]\uFF0C\u4E0D\u53EF\u5D4C\u5957 batch\u3002\u5171\u4EAB\u64CD\u4F5C\u9700\u5728\u9876\u5C42\u4F20 shared:true\u3002\u51FA\u9519\u5373\u505C\uFF0C\u5DF2\u5B8C\u6210\u7684\u4FEE\u6539\u4FDD\u7559\uFF0C\u5206\u522B\u64A4\u9500\u3002\u6BCF\u6B65\u4EC5\u8FD4\u56DE\u524D 180 \u4E2A\u5B57\u7B26\uFF0C\u56FE\u7247\u548C\u5B8C\u6574\u7ED3\u679C\u9700\u5355\u72EC\u8C03\u7528\u3002\u9ED8\u8BA4\u9644\u6279\u6B21\u9884\u89C8\uFF0Cpreview:false \u5173\u95ED\u3002", async ({ steps, preview = true }, owner, shared) => {
    if (!Array.isArray(steps) || !steps.length) throw Error("steps \u9700\u4E3A\u975E\u7A7A\u6570\u7EC4\uFF0C\u6BCF\u9879\u4E3A {name,args}");
    steps.forEach((s, i) => {
      if (s?.name === "batch") throw Error(`steps[${i}].name \u4E0D\u80FD\u5D4C\u5957 batch\uFF0C\u8BF7\u5C55\u5F00\u4E3A\u5355\u6B65\u64CD\u4F5C`);
      if (!Object.hasOwn(ops, s?.name)) throw Error(`steps[${i}].name \u9700\u4E3A\u5DF2\u6CE8\u518C\u7684\u5DE5\u5177\u540D\uFF0C\u7528 bb_catalog \u67E5\u770B`);
      if (ops[s.name].shared && !shared) throw Error(`steps[${i}] ${s.name} \u6D89\u53CA\u5171\u4EAB\u7F16\u8F91\u5668\uFF0C\u4EC5\u5728\u83B7\u6388\u6743\u72EC\u5360\u65F6\u7ED9 bb_call \u4F20 shared:true`);
    });
    const lines = [];
    let failure;
    let firstPersonPreview, rigPreview;
    const project = Project;
    for (const s of steps) {
      try {
        if (Project !== project) throw Error("\u5DE5\u7A0B\u5DF2\u5207\u6362\uFF0C\u8BF7\u5148\u7528 bb_list \u6838\u5BF9\u76EE\u6807\u5DE5\u7A0B");
        const r = await call({ name: s.name, args: s.args, shared }, owner);
        if (r.error) throw Error(r.text);
        if (Object.hasOwn(mappingHelp, s.name) && s.args?.op === "clear") firstPersonPreview = void 0;
        else if (r.firstPersonPreview || r.rigPreview) {
          firstPersonPreview = r.firstPersonPreview;
          rigPreview = r.rigPreview;
        }
        lines.push(`${s.name} ${r.text.slice(0, 180)}`);
      } catch (e) {
        failure = `\u7B2C ${lines.length + 1} \u6B65 ${s.name} \u4E2D\u6B62\uFF1A${e.message}${lines.length ? `\uFF08\u524D ${lines.length} \u6B65\u5DF2\u5B8C\u6210\uFF09` : ""}`;
        break;
      }
    }
    const out = { text: [failure ?? `\u5B8C\u6210 ${lines.length} \u6B65`, ...lines].join("\n"), error: !!failure, partial: !!failure };
    if (preview && Project === project && firstPersonPreview && !failure) out.firstPersonPreview = firstPersonPreview;
    else if (preview && Project === project && rigPreview && !failure) out.rigPreview = rigPreview;
    else if (preview && Project === project && Project.elements.length) try {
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
      const { signal } = controller;
      const fail = (error) => {
        if (signal.aborted) return;
        Blockbench.showQuickMessage(`Blockbench-new ${error.message}`);
        releaseWindow();
      };
      releaseWindow = () => controller.abort();
      server.on("error", fail);
      navigator.locks.request("blockbench_new", { signal }, () => {
        if (signal.aborted) return;
        profileStore(fs, dir);
        route = createRouter({ fs, dir, debug: env.BLOCKBENCH_MCP_DEBUG === "1", handlers: { edit, motion, render, audit, catalog, call } });
        server.listen(0, host, () => {
          if (signal.aborted) return;
          try {
            const path2 = `${dir}/${endpointFile}`;
            fs.writeFileSync(`${path2}.tmp`, JSON.stringify({ port: server.address().port, token }), { mode: 384 });
            fs.renameSync(`${path2}.tmp`, path2);
          } catch (error) {
            fail(error);
          }
        });
        return new Promise((resolve3) => signal.addEventListener("abort", resolve3, { once: true }));
      }).catch(fail);
    },
    onunload() {
      removeRigView?.();
      removeRigAnimation?.();
      removeConstraints?.();
      removeFirstPerson?.();
      stopWatching?.();
      releaseWindow?.();
      server?.close();
      for (const client of clients) client.destroy();
    }
  });
})();
