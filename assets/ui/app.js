// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function M(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function ee(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function N(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, N(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), N(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += N(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += N(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return N(ee(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function te(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return N(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function P(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ne = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function re(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, ne);
		} catch (e) {
			ne(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function F(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else re(F.bind(null, e));
	}
	var ie = {
		map: te,
		forEach: function(e, t, n) {
			te(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return te(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return te(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ie, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = F, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: P
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = re, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function w(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function T(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function E(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), te = Symbol.for("react.context"), P = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), re = Symbol.for("react.suspense_list"), F = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), oe = Symbol.for("react.memo_cache_sentinel"), se = Symbol.for("react.view_transition"), ce = Symbol.for("react.recoverable"), le = Symbol.iterator;
	function L(e) {
		return typeof e != "object" || !e ? null : (e = le && e[le] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ue = Symbol.for("react.client.reference");
	function de(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ue ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case j: return "Fragment";
			case ee: return "Profiler";
			case M: return "StrictMode";
			case ne: return "Suspense";
			case re: return "SuspenseList";
			case I: return "Activity";
			case se: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case te: return e.displayName || "Context";
			case N: return (e._context.displayName || "Context") + ".Consumer";
			case P:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case F: return t = e.displayName || null, t === null ? de(e.type) || "Memo" : t;
			case ie:
				t = e._payload, e = e._init;
				try {
					return de(e(t));
				} catch {}
		}
		return null;
	}
	var R = Array.isArray, z = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, fe = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, pe = [], me = -1;
	function he(e) {
		return { current: e };
	}
	function ge(e) {
		0 > me || (e.current = pe[me], pe[me] = null, me--);
	}
	function _e(e, t) {
		me++, pe[me] = e.current, e.current = t;
	}
	var ve = he(null), V = he(null), ye = he(null), be = he(null);
	function xe(e, t) {
		switch (_e(ye, t), _e(V, e), _e(ve, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		ge(ve), _e(ve, e);
	}
	function Se() {
		ge(ve), ge(V), ge(ye);
	}
	function Ce(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, _e(be, e)), t = ve.current;
		var n = dp(t, e.type);
		t !== n && (_e(V, e), _e(ve, n));
	}
	function we(e) {
		V.current === e && (ge(ve), ge(V)), be.current === e && (ge(be), sh._currentValue = fe);
	}
	var Te, Ee;
	function De(e) {
		if (Te === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Te = t && t[1] || "", Ee = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Te + e + Ee;
	}
	var Oe = !1;
	function ke(e, t) {
		if (!e || Oe) return "";
		Oe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Oe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? De(n) : "";
	}
	function Ae(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return De(e.type);
			case 16: return De("Lazy");
			case 13: return e.child !== t && t !== null ? De("Suspense Fallback") : De("Suspense");
			case 19: return De("SuspenseList");
			case 0:
			case 15: return ke(e.type, !1);
			case 11: return ke(e.type.render, !1);
			case 1: return ke(e.type, !0);
			case 31: return De("Activity");
			case 30: return De("ViewTransition");
			default: return "";
		}
	}
	function je(e) {
		try {
			var t = "", n = null;
			do
				t += Ae(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Me = Object.prototype.hasOwnProperty, Ne = t.unstable_scheduleCallback, Pe = t.unstable_cancelCallback, Fe = t.unstable_shouldYield, Ie = t.unstable_requestPaint, Le = t.unstable_now, Re = t.unstable_getCurrentPriorityLevel, ze = t.unstable_ImmediatePriority, Be = t.unstable_UserBlockingPriority, Ve = t.unstable_NormalPriority, He = t.unstable_LowPriority, H = t.unstable_IdlePriority, Ue = t.log, We = t.unstable_setDisableYieldValue, Ge = null, Ke = null;
	function qe(e) {
		if (typeof Ue == "function" && We(e), Ke && typeof Ke.setStrictMode == "function") try {
			Ke.setStrictMode(Ge, e);
		} catch {}
	}
	var Je = Math.clz32 ? Math.clz32 : Ze, Ye = Math.log, Xe = Math.LN2;
	function Ze(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ye(e) / Xe | 0) | 0;
	}
	var Qe = 256, $e = 262144, et = 4194304;
	function U(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function tt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = U(n))) : i = U(o) : i = U(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = U(n))) : i = U(o)) : i = U(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function nt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function rt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Je(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function it(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function at() {
		var e = et;
		return et <<= 1, !(et & 62914560) && (et = 4194304), e;
	}
	function ot(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function st(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ct(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Je(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && W(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function W(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Je(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function lt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Je(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function ut(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : dt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function dt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function ft(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function pt() {
		var e = B.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function mt(e, t) {
		var n = B.p;
		try {
			return B.p = e, t();
		} finally {
			B.p = n;
		}
	}
	var ht = Math.random().toString(36).slice(2), gt = "__reactFiber$" + ht, _t = "__reactProps$" + ht, vt = "__reactContainer$" + ht, yt = "__reactEvents$" + ht, bt = "__reactListeners$" + ht, xt = "__reactHandles$" + ht, St = "__reactResources$" + ht, Ct = "__reactMarker$" + ht, wt = "__reactLoad$" + ht;
	function Tt(e) {
		delete e[gt], delete e[_t], delete e[bt], delete e[xt];
	}
	function Et(e) {
		var t;
		if (t = e[gt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[vt] || n[gt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[gt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Dt(e) {
		if (e = e[gt] || e[vt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Ot(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function kt(e) {
		var t = e[St];
		return t ||= e[St] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function At(e) {
		e[Ct] = !0;
	}
	function jt(e) {
		e[wt] = void 0;
	}
	var Mt = /* @__PURE__ */ new Set(), Nt = {};
	function Pt(e, t) {
		Ft(e, t), Ft(e + "Capture", t);
	}
	function Ft(e, t) {
		for (Nt[e] = t, e = 0; e < t.length; e++) Mt.add(t[e]);
	}
	var It = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Lt = {}, Rt = {};
	function zt(e) {
		return Me.call(Rt, e) ? !0 : Me.call(Lt, e) ? !1 : It.test(e) ? Rt[e] = !0 : (Lt[e] = !0, !1);
	}
	var Bt = !1;
	function Vt() {
		var e = Bt;
		return Bt = !1, e;
	}
	function Ht(e, t, n) {
		if (zt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Ut(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Wt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Gt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function Kt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function qt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Jt(e) {
		if (!e._valueTracker) {
			var t = Kt(e) ? "checked" : "value";
			e._valueTracker = qt(e, t, "" + e[t]);
		}
	}
	function Yt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Kt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Xt = /[\n"\\]/g;
	function Zt(e) {
		return e.replace(Xt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Qt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : en(e, Gt(n)) : o === "number" && e.value == t ? en(e, Gt(e.value)) : en(e, Gt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Gt(s) : e.removeAttribute("name");
	}
	function $t(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Jt(e);
				return;
			}
			n = n == null ? "" : "" + Gt(n), t = t == null ? n : "" + Gt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Jt(e);
	}
	function en(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function tn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Gt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function nn(e, t, n) {
		t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Gt(n);
	}
	function rn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (R(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Gt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Jt(e);
	}
	function an(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var on = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function sn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || on.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function cn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", Bt = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (sn(e, a, r), Bt = !0);
		} else for (var o in t) t.hasOwnProperty(o) && sn(e, o, t[o]);
	}
	function ln(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var un = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), dn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function fn(e) {
		return dn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function pn() {}
	var mn = null;
	function hn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var gn = null, _n = null;
	function vn(e) {
		var t = Dt(e);
		if (t && (e = t.stateNode)) {
			var n = e[_t] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (Qt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Zt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[_t] || null;
								if (!a) throw Error(i(90));
								Qt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Yt(r);
					}
					break;
				case "textarea":
					nn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && tn(e, !!n.multiple, t, !1);
			}
		}
	}
	var yn = !1;
	function bn(e, t, n) {
		if (yn) return e(t, n);
		yn = !0;
		try {
			return e(t);
		} finally {
			if (yn = !1, (gn !== null || _n !== null) && (Ld(), gn && (t = gn, e = _n, _n = gn = null, vn(t), e))) for (t = 0; t < e.length; t++) vn(e[t]);
		}
	}
	function xn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[_t] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Sn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Cn = !1;
	if (Sn) try {
		var wn = {};
		Object.defineProperty(wn, "passive", { get: function() {
			Cn = !0;
		} }), window.addEventListener("test", wn, wn), window.removeEventListener("test", wn, wn);
	} catch {
		Cn = !1;
	}
	var Tn = null, En = null, Dn = null;
	function On() {
		if (Dn) return Dn;
		var e, t = En, n = t.length, r, i = "value" in Tn ? Tn.value : Tn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Dn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function kn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function An() {
		return !0;
	}
	function jn() {
		return !1;
	}
	function Mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? An : jn, this.isPropagationStopped = jn, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = An);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = An);
			},
			persist: function() {},
			isPersistent: An
		}), t;
	}
	var Nn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Pn = Mn(Nn), Fn = D({}, Nn, {
		view: 0,
		detail: 0
	}), In = Mn(Fn), Ln, Rn, zn, Bn = D({}, Fn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Zn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== zn && (zn && e.type === "mousemove" ? (Ln = e.screenX - zn.screenX, Rn = e.screenY - zn.screenY) : Rn = Ln = 0, zn = e), Ln);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Rn;
		}
	}), Vn = Mn(Bn), Hn = Mn(D({}, Bn, { dataTransfer: 0 })), Un = Mn(D({}, Fn, { relatedTarget: 0 })), Wn = Mn(D({}, Nn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Gn = Mn(D({}, Nn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Kn = Mn(D({}, Nn, { data: 0 })), qn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Jn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Yn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Xn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Yn[e]) ? !!t[e] : !1;
	}
	function Zn() {
		return Xn;
	}
	var Qn = Mn(D({}, Fn, {
		key: function(e) {
			if (e.key) {
				var t = qn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = kn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Zn,
		charCode: function(e) {
			return e.type === "keypress" ? kn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? kn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), $n = Mn(D({}, Bn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), er = Mn(D({}, Nn, { submitter: 0 })), tr = Mn(D({}, Fn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Zn
	})), nr = Mn(D({}, Nn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), rr = Mn(D({}, Bn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), ir = Mn(D({}, Nn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ar = [
		9,
		13,
		27,
		32
	], or = Sn && "CompositionEvent" in window, sr = null;
	Sn && "documentMode" in document && (sr = document.documentMode);
	var cr = Sn && "TextEvent" in window && !sr, lr = Sn && (!or || sr && 8 < sr && 11 >= sr), ur = " ", dr = !1;
	function fr(e, t) {
		switch (e) {
			case "keyup": return ar.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function pr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var mr = !1;
	function hr(e, t) {
		switch (e) {
			case "compositionend": return pr(t);
			case "keypress": return t.which === 32 ? (dr = !0, ur) : null;
			case "textInput": return e = t.data, e === ur && dr ? null : e;
			default: return null;
		}
	}
	function gr(e, t) {
		if (mr) return e === "compositionend" || !or && fr(e, t) ? (e = On(), Dn = En = Tn = null, mr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return lr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var _r = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function vr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!_r[e.type] : t === "textarea";
	}
	function yr(e, t, n, r) {
		gn ? _n ? _n.push(r) : _n = [r] : gn = r, t = qf(t, "onChange"), 0 < t.length && (n = new Pn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var br = null, xr = null;
	function Sr(e) {
		Bf(e, 0);
	}
	function Cr(e) {
		if (Yt(Ot(e))) return e;
	}
	function wr(e, t) {
		if (e === "change") return t;
	}
	var Tr = !1;
	if (Sn) {
		var Er;
		if (Sn) {
			var Dr = "oninput" in document;
			if (!Dr) {
				var Or = document.createElement("div");
				Or.setAttribute("oninput", "return;"), Dr = typeof Or.oninput == "function";
			}
			Er = Dr;
		} else Er = !1;
		Tr = Er && (!document.documentMode || 9 < document.documentMode);
	}
	function kr() {
		br && (br.detachEvent("onpropertychange", Ar), xr = br = null);
	}
	function Ar(e) {
		if (e.propertyName === "value" && Cr(xr)) {
			var t = [];
			yr(t, xr, e, hn(e)), bn(Sr, t);
		}
	}
	function jr(e, t, n) {
		e === "focusin" ? (kr(), br = t, xr = n, br.attachEvent("onpropertychange", Ar)) : e === "focusout" && kr();
	}
	function Mr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Cr(xr);
	}
	function Nr(e, t) {
		if (e === "click") return Cr(t);
	}
	function Pr(e, t) {
		if (e === "input" || e === "change") return Cr(t);
	}
	function Fr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ir = typeof Object.is == "function" ? Object.is : Fr;
	function Lr(e, t) {
		if (Ir(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Me.call(t, i) || !Ir(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Rr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function zr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Br(e, t) {
		var n = zr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = zr(n);
		}
	}
	function Vr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Hr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Rr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Rr(e.document);
		}
		return t;
	}
	function Ur(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Wr = Sn && "documentMode" in document && 11 >= document.documentMode, Gr = null, Kr = null, qr = null, Jr = !1;
	function Yr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Jr || Gr == null || Gr !== Rr(r) || (r = Gr, "selectionStart" in r && Ur(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), qr && Lr(qr, r) || (qr = r, r = qf(Kr, "onSelect"), 0 < r.length && (t = new Pn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Gr)));
	}
	function Xr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Zr = {
		animationend: Xr("Animation", "AnimationEnd"),
		animationiteration: Xr("Animation", "AnimationIteration"),
		animationstart: Xr("Animation", "AnimationStart"),
		transitionrun: Xr("Transition", "TransitionRun"),
		transitionstart: Xr("Transition", "TransitionStart"),
		transitioncancel: Xr("Transition", "TransitionCancel"),
		transitionend: Xr("Transition", "TransitionEnd")
	}, Qr = {}, $r = {};
	Sn && ($r = document.createElement("div").style, "AnimationEvent" in window || (delete Zr.animationend.animation, delete Zr.animationiteration.animation, delete Zr.animationstart.animation), "TransitionEvent" in window || delete Zr.transitionend.transition);
	function ei(e) {
		if (Qr[e]) return Qr[e];
		if (!Zr[e]) return e;
		var t = Zr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in $r) return Qr[e] = t[n];
		return e;
	}
	var ti = ei("animationend"), ni = ei("animationiteration"), ri = ei("animationstart"), ii = ei("transitionrun"), ai = ei("transitionstart"), oi = ei("transitioncancel"), si = ei("transitionend"), ci = /* @__PURE__ */ new Map(), li = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	li.push("scrollEnd");
	function ui(e, t) {
		ci.set(e, t), Pt(t, [e]);
	}
	var di = 0;
	function fi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = vd.identifierPrefix;
		var n = di++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function pi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ed;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function mi(e, t) {
		return e = pi(e), t = pi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var hi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, gi = [], _i = 0, vi = 0;
	function yi() {
		for (var e = _i, t = vi = _i = 0; t < e;) {
			var n = gi[t];
			gi[t++] = null;
			var r = gi[t];
			gi[t++] = null;
			var i = gi[t];
			gi[t++] = null;
			var a = gi[t];
			if (gi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ci(n, i, a);
		}
	}
	function bi(e, t, n, r) {
		gi[_i++] = e, gi[_i++] = t, gi[_i++] = n, gi[_i++] = r, vi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function xi(e, t, n, r) {
		return bi(e, t, n, r), wi(e);
	}
	function Si(e, t) {
		return bi(e, null, null, t), wi(e);
	}
	function Ci(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Je(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function wi(e) {
		if (50 < Dd) throw Dd = 0, Od = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ti = {};
	function Ei(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Di(e, t, n, r) {
		return new Ei(e, t, n, r);
	}
	function Oi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ki(e, t) {
		var n = e.alternate;
		return n === null ? (n = Di(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ai(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ji(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Oi(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, ve.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case I: return e = Di(31, n, t, a), e.elementType = I, e.lanes = o, e;
			case j: return Mi(n.children, a, o, t);
			case M:
				s = 8, a |= 24;
				break;
			case ee: return e = Di(12, n, t, a | 2), e.elementType = ee, e.lanes = o, e;
			case ne: return e = Di(13, n, t, a), e.elementType = ne, e.lanes = o, e;
			case re: return e = Di(19, n, t, a), e.elementType = re, e.lanes = o, e;
			case ae:
			case se: return e = a | 32, e = Di(30, n, t, e), e.elementType = se, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case te:
						s = 10;
						break e;
					case N:
						s = 9;
						break e;
					case P:
						s = 11;
						break e;
					case F:
						s = 14;
						break e;
					case ie:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Di(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Mi(e, t, n, r) {
		return e = Di(7, e, r, t), e.lanes = n, e;
	}
	function Ni(e, t, n) {
		return e = Di(6, e, null, t), e.lanes = n, e;
	}
	function Pi(e) {
		var t = Di(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Fi(e, t, n) {
		return t = Di(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Ii = /* @__PURE__ */ new WeakMap();
	function Li(e, t) {
		if (typeof e == "object" && e) {
			var n = Ii.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: je(t)
			}, Ii.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: je(t)
		};
	}
	var Ri = [], zi = 0, Bi = null, Vi = 0, Hi = [], Ui = 0, Wi = null, Gi = 1, Ki = "";
	function qi(e, t) {
		Ri[zi++] = Vi, Ri[zi++] = Bi, Bi = e, Vi = t;
	}
	function Ji(e, t, n) {
		Hi[Ui++] = Gi, Hi[Ui++] = Ki, Hi[Ui++] = Wi, Wi = e;
		var r = Gi;
		e = Ki;
		var i = 32 - Je(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Je(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Gi = 1 << 32 - Je(t) + i | n << i | r, Ki = a + e;
		} else Gi = 1 << a | n << i | r, Ki = e;
	}
	function Yi(e) {
		e.return !== null && (qi(e, 1), Ji(e, 1, 0));
	}
	function Xi(e) {
		for (; e === Bi;) Bi = Ri[--zi], Ri[zi] = null, Vi = Ri[--zi], Ri[zi] = null;
		for (; e === Wi;) Wi = Hi[--Ui], Hi[Ui] = null, Ki = Hi[--Ui], Hi[Ui] = null, Gi = Hi[--Ui], Hi[Ui] = null;
	}
	function Zi(e, t) {
		Hi[Ui++] = Gi, Hi[Ui++] = Ki, Hi[Ui++] = Wi, Gi = t.id, Ki = t.overflow, Wi = e;
	}
	var Qi = null, $i = null, G = !1, ea = null, ta = !1, na = Error(i(519));
	function ra(e) {
		throw la(Li(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), na;
	}
	function ia(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[gt] = e, t[_t] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Rf.length; n++) $(Rf[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), $t(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), rn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || ra(e, !0);
	}
	function aa(e) {
		for (Qi = e.return; Qi;) switch (Qi.tag) {
			case 5:
			case 31:
			case 13:
				ta = !1;
				return;
			case 27:
			case 3:
				ta = !0;
				return;
			default: Qi = Qi.return;
		}
	}
	function oa(e) {
		if (e !== Qi) return !1;
		if (!G) return aa(e), G = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && $i && ra(e), aa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			$i = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			$i = dm(e);
		} else t === 27 ? (t = $i, Sp(e.type) ? (e = um, um = null, $i = e) : $i = t) : $i = Qi ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function sa() {
		$i = Qi = null, G = !1;
	}
	function ca() {
		var e = ea;
		return e !== null && (ud === null ? ud = e : ud.push.apply(ud, e), ea = null), e;
	}
	function la(e) {
		ea === null ? ea = [e] : ea.push(e);
	}
	var ua = he(null), da = null, fa = null;
	function pa(e, t, n) {
		_e(ua, t._currentValue), t._currentValue = n;
	}
	function ma(e) {
		e._currentValue = ua.current, ge(ua);
	}
	function ha(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ga(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ha(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ha(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ha(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function _a(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Ir(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === be.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && ga(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function va(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ir(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ya(e) {
		da = e, fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ba(e) {
		return Sa(da, e);
	}
	function xa(e, t) {
		return da === null && ya(e), Sa(e, t);
	}
	function Sa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, fa === null) {
			if (e === null) throw Error(i(308));
			fa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else fa = fa.next = t;
		return n;
	}
	var Ca = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, wa = t.unstable_scheduleCallback, Ta = t.unstable_NormalPriority, Ea = {
		$$typeof: te,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Da() {
		return {
			controller: new Ca(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Oa(e) {
		e.refCount--, e.refCount === 0 && wa(Ta, function() {
			e.controller.abort();
		});
	}
	function ka(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Aa = null;
	function ja(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ma = null, Na = 0, Pa = 0, Fa = null;
	function Ia(e, t) {
		if (Ma === null) {
			var n = Ma = [];
			Na = 0, Pa = Nf(), Fa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Na++, t.then(La, La), t;
	}
	function La() {
		if (--Na === 0 && (Aa = null, Ma !== null)) {
			Fa !== null && (Fa.status = "fulfilled");
			var e = Ma;
			Ma = null, Pa = 0, Fa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ra(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var za = z.S;
	z.S = function(e, t) {
		if (pd = Le(), typeof t == "object" && t && typeof t.then == "function" && Ia(e, t), Aa !== null) for (var n = yf; n !== null;) ka(n, Aa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) ka(r, n), r = r.next;
			if (Pa !== 0) {
				r = Aa, r === null && (r = Aa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		za !== null && za(e, t);
	};
	var Ba = he(null);
	function Va() {
		var e = Ba.current;
		return e === null ? Ju.pooledCache : e;
	}
	function Ha(e, t) {
		t === null ? _e(Ba, Ba.current) : _e(Ba, t.pool);
	}
	function Ua() {
		var e = Va();
		return e === null ? null : {
			parent: Ea._currentValue,
			pool: e
		};
	}
	var Wa = Error(i(460)), Ga = Error(i(474)), Ka = Error(i(542)), qa = { then: function() {} };
	function Ja(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ya(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, $a(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(pn, pn);
				else {
					if (e = Ju, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, $a(e), e;
				}
				throw Za = t, Wa;
		}
	}
	function Xa(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Za = e, Wa) : e;
		}
	}
	var Za = null;
	function Qa() {
		if (Za === null) throw Error(i(459));
		var e = Za;
		return Za = null, e;
	}
	function $a(e) {
		if (e === Wa || e === Ka) throw Error(i(483));
	}
	var eo = null, to = 0;
	function no(e) {
		var t = to;
		return to += 1, eo === null && (eo = []), Ya(eo, e, t);
	}
	function ro(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function io(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function ao(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = ki(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ni(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), ro(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ie && Xa(i) === t.type) ? (t = a(t, n.props), ro(t, n), t.return = e, t) : (t = ji(n.type, n.key, n.props, null, e.mode, r), ro(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Fi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Mi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ni("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = ji(t.type, t.key, t.props, null, e.mode, n), ro(n, t), n.return = e, n;
					case A: return t = Fi(t, e.mode, n), t.return = e, t;
					case ie: return t = Xa(t), f(e, t, n);
				}
				if (R(t) || L(t)) return t = Mi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, no(t), n);
				if (t.$$typeof === te) return f(e, xa(e, t), n);
				io(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case k: return n.key === i ? l(e, t, n, r) : null;
					case A: return n.key === i ? u(e, t, n, r) : null;
					case ie: return n = Xa(n), p(e, t, n, r);
				}
				if (R(n) || L(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, no(n), r);
				if (n.$$typeof === te) return p(e, t, xa(e, n), r);
				io(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ie: return r = Xa(r), m(e, t, n, r, i);
				}
				if (R(r) || L(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, no(r), i);
				if (r.$$typeof === te) return m(e, t, n, xa(t, r), i);
				io(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), G && qi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return G && qi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), G && qi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), G && qi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return G && qi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), G && qi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === j && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case k:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === j) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), ro(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === ie && Xa(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), ro(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = Mi(o.props.children, e.mode, c, o.key), ro(c, o), c.return = e, e = c) : (c = ji(o.type, o.key, o.props, null, e.mode, c), ro(c, o), c.return = e, e = c);
						}
						return s(e);
					case A:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Fi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case ie: return o = Xa(o), _(e, r, o, c);
				}
				if (R(o)) return h(e, r, o, c);
				if (L(o)) {
					if (l = L(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, no(o), c);
				if (o.$$typeof === te) return _(e, r, xa(e, o), c);
				io(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ni(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				to = 0;
				var i = _(e, t, n, r);
				return eo = null, i;
			} catch (t) {
				if (t === Wa || t === Ka) throw t;
				var a = Di(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var oo = ao(!0), so = ao(!1), co = !1;
	function lo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function uo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function fo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function po(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, qu & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = wi(e), Ci(e, null, n), t;
		}
		return bi(e, r, t, n), wi(e);
	}
	function mo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, lt(e, n);
		}
	}
	function ho(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var go = !1;
	function _o() {
		if (go) {
			var e = Fa;
			if (e !== null) throw e;
		}
	}
	function vo(e, t, n, r) {
		go = !1;
		var i = e.updateQueue;
		co = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Xu & f) === f : (r & f) === f) {
					f !== 0 && f === Pa && (go = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = D({}, d, f);
								break e;
							case 2: co = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), id |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function yo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function bo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) yo(n[e], t);
	}
	var xo = he(null), So = he(0);
	function Co(e, t) {
		e = nd, _e(So, e), _e(xo, t), nd = e | t.baseLanes;
	}
	function wo() {
		_e(So, nd), _e(xo, xo.current);
	}
	function To() {
		nd = So.current, ge(xo), ge(So);
	}
	var Eo = he(null), Do = null;
	function Oo(e) {
		var t = e.alternate;
		_e(No, No.current & 1), _e(Eo, e), Do === null && (t === null || xo.current !== null || t.memoizedState !== null) && (Do = e);
	}
	function ko(e) {
		_e(No, No.current), _e(Eo, e), Do === null && (Do = e);
	}
	function Ao(e) {
		e.tag === 22 ? (_e(No, No.current), _e(Eo, e), Do === null && (Do = e)) : jo();
	}
	function jo() {
		_e(No, No.current), _e(Eo, Eo.current);
	}
	function Mo(e) {
		ge(Eo), Do === e && (Do = null), ge(No);
	}
	var No = he(0);
	function Po(e, t) {
		_e(Eo, Eo.current), _e(No, t);
	}
	function Fo(e) {
		ge(No), ge(Eo), Do === e && (Do = null);
	}
	function Io(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Lo = 0, K = null, Ro = null, zo = null, Bo = !1, Vo = !1, Ho = !1, Uo = 0, Wo = 0, Go = null, Ko = 0;
	function qo() {
		throw Error(i(321));
	}
	function Jo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ir(e[n], t[n])) return !1;
		return !0;
	}
	function Yo(e, t, n, r, i, a) {
		return Lo = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? cc : lc, Ho = !1, a = n(r, i), Ho = !1, Vo && (a = Zo(t, n, r, i)), Xo(e), a;
	}
	function Xo(e) {
		z.H = sc;
		var t = Ro !== null && Ro.next !== null;
		if (Lo = 0, zo = Ro = K = null, Bo = !1, Wo = 0, Go = null, t) throw Error(i(300));
		e === null || Ec || (e = e.dependencies, e !== null && va(e) && (Ec = !0));
	}
	function Zo(e, t, n, r) {
		K = e;
		var a = 0;
		do {
			if (Vo && (Go = null), Wo = 0, Vo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, zo = Ro = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			z.H = uc, o = t(n, r);
		} while (Vo);
		return o;
	}
	function Qo() {
		var e = z.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? is(t) : t, e = e.useState()[0], (Ro === null ? null : Ro.memoizedState) !== e && (K.flags |= 1024), t;
	}
	function $o() {
		var e = Uo !== 0;
		return Uo = 0, e;
	}
	function es(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ts(e) {
		if (Bo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Bo = !1;
		}
		Lo = 0, zo = Ro = K = null, Vo = !1, Wo = Uo = 0, Go = null;
	}
	function ns() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return zo === null ? K.memoizedState = zo = e : zo = zo.next = e, zo;
	}
	function q() {
		if (Ro === null) {
			var e = K.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Ro.next;
		var t = zo === null ? K.memoizedState : zo.next;
		if (t !== null) zo = t, Ro = e;
		else {
			if (e === null) throw K.alternate === null ? Error(i(467)) : Error(i(310));
			Ro = e, e = {
				memoizedState: Ro.memoizedState,
				baseState: Ro.baseState,
				baseQueue: Ro.baseQueue,
				queue: Ro.queue,
				next: null
			}, zo === null ? K.memoizedState = zo = e : zo = zo.next = e;
		}
		return zo;
	}
	function rs() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function is(e) {
		var t = Wo;
		return Wo += 1, Go === null && (Go = []), e = Ya(Go, e, t), t = K, (zo === null ? t.memoizedState : zo.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? cc : lc), e;
	}
	function as(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return is(e);
			if (e.$$typeof === ce) return;
			if (e.$$typeof === te) return ba(e);
		}
		throw Error(i(438, String(e)));
	}
	function os(e) {
		var t = null, n = K.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = K.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = rs(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = oe;
		return t.index++, n;
	}
	function ss(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function cs(e) {
		return ls(q(), Ro, e);
	}
	function ls(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Lo & f) === f : (Xu & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Pa && (d = !0);
					else if ((Lo & p) === p) {
						u = u.next, p === Pa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, K.lanes |= p, id |= p;
					f = u.action, Ho && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, K.lanes |= f, id |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Ir(o, e.memoizedState) && (Ec = !0, d && (n = Fa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function us(e) {
		var t = q(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Ir(o, t.memoizedState) || (Ec = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function ds(e, t, n) {
		var r = K, a = q(), o = G;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Ir((Ro || a).memoizedState, n);
		if (s && (a.memoizedState = n, Ec = !0), a = a.queue, Fs(ms.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || zo !== null && !!(zo.memoizedState.tag & 1), As(e ? 9 : 8, { destroy: void 0 }, ps.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, Ju === null) throw Error(i(349));
			o || Lo & 127 || fs(r, t, n);
		}
		return n;
	}
	function fs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = K.updateQueue, t === null ? (t = rs(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function ps(e, t, n, r) {
		t.value = n, t.getSnapshot = r, hs(t) && gs(e);
	}
	function ms(e, t, n) {
		return n(function() {
			hs(t) && gs(e);
		});
	}
	function hs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ir(e, n);
		} catch {
			return !0;
		}
	}
	function gs(e) {
		var t = Si(e, 2);
		t !== null && Md(t, e, 2);
	}
	function _s(e) {
		var t = ns();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ho) {
				qe(!0);
				try {
					n();
				} finally {
					qe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ss,
			lastRenderedState: e
		}, t;
	}
	function vs(e, t, n, r) {
		return e.baseState = n, ls(e, Ro, typeof r == "function" ? r : ss);
	}
	function ys(e, t, n, r, a) {
		if (ic(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			z.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, bs(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function bs(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = z.T, o = {};
			o.types = a === null ? null : a.types, z.T = o;
			try {
				var s = n(i, r), c = z.S;
				c !== null && c(o, s), J(e, t, s);
			} catch (n) {
				Ss(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), z.T = a;
			}
		} else try {
			a = n(i, r), J(e, t, a);
		} catch (n) {
			Ss(e, t, n);
		}
	}
	function J(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			xs(e, t, n);
		}, function(n) {
			return Ss(e, t, n);
		}) : xs(e, t, n);
	}
	function xs(e, t, n) {
		t.status = "fulfilled", t.value = n, Cs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, bs(e, n)));
	}
	function Ss(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Cs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Cs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ws(e, t) {
		return t;
	}
	function Ts(e, t) {
		if (G) {
			var n = Ju.formState;
			if (n !== null) {
				e: {
					var r = K;
					if (G) {
						if ($i) {
							t: {
								for (var i = $i, a = ta; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								$i = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ra(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = ns(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ws,
			lastRenderedState: t
		}, n.queue = r, n = tc.bind(null, K, r), r.dispatch = n, r = _s(!1), a = rc.bind(null, K, !1, r.queue), r = ns(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ys.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Es(e) {
		return Ds(q(), Ro, e);
	}
	function Ds(e, t, n) {
		if (t = ls(e, t, ws)[0], e = cs(ss)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = is(t);
		} catch (e) {
			throw e === Wa ? Ka : e;
		}
		else r = t;
		t = q();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (K.flags |= 2048, As(9, { destroy: void 0 }, Os.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Os(e, t) {
		e.action = t;
	}
	function ks(e) {
		var t = q(), n = Ro;
		if (n !== null) return Ds(t, n, e);
		q(), t = t.memoizedState, n = q();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function As(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = K.updateQueue, t === null && (t = rs(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function js() {
		return q().memoizedState;
	}
	function Ms(e, t, n, r) {
		var i = ns();
		K.flags |= e, i.memoizedState = As(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ns(e, t, n, r) {
		var i = q();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Ro !== null && r !== null && Jo(r, Ro.memoizedState.deps) ? i.memoizedState = As(t, a, n, r) : (K.flags |= e, i.memoizedState = As(1 | t, a, n, r));
	}
	function Ps(e, t) {
		Ms(8390656, 8, e, t);
	}
	function Fs(e, t) {
		Ns(2048, 8, e, t);
	}
	function Is(e) {
		K.flags |= 4;
		var t = K.updateQueue;
		if (t === null) t = rs(), K.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Ls(e) {
		var t = q().memoizedState;
		return Is({
			ref: t,
			nextImpl: e
		}), function() {
			if (qu & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Rs(e, t) {
		return Ns(4, 2, e, t);
	}
	function zs(e, t) {
		return Ns(4, 4, e, t);
	}
	function Bs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Vs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ns(4, 4, Bs.bind(null, t, e), n);
	}
	function Hs() {}
	function Us(e, t) {
		var n = q();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Jo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Y(e, t) {
		var n = q();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Jo(t, r[1])) return r[0];
		if (r = e(), Ho) {
			qe(!0);
			try {
				e();
			} finally {
				qe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ws(e, t, n) {
		return n === void 0 || Lo & 0x40000000 && !(Xu & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ad(), K.lanes |= e, id |= e, n);
	}
	function X(e, t, n, r) {
		return Ir(n, t) ? n : xo.current === null ? !(Lo & 106) || Lo & 0x40000000 && !(Xu & 261930) ? (Ec = !0, e.memoizedState = n) : (e = Ad(), K.lanes |= e, id |= e, t) : (e = Ws(e, n, r), Ir(e, t) || (Ec = !0), e);
	}
	function Gs(e, t, n, r, i) {
		var a = B.p;
		B.p = a !== 0 && 8 > a ? a : 8;
		var o = z.T, s = {};
		s.types = o === null ? null : o.types, z.T = s, rc(e, !1, t, n);
		try {
			var c = i(), l = z.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? nc(e, t, Ra(c, r), kd(e)) : nc(e, t, r, kd(e));
		} catch (n) {
			nc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, kd());
		} finally {
			B.p = a, o !== null && s.types !== null && (o.types = s.types), z.T = o;
		}
	}
	function Ks() {}
	function qs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		Gs(e, Js(e).queue, t, fe, n === null ? Ks : function() {
			return Ys(e), n(r);
		});
	}
	function Js(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: fe,
			baseState: fe,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ss,
				lastRenderedState: fe
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ss,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ys(e) {
		var t = Js(e);
		t.next === null && (t = e.alternate.memoizedState), nc(e, t.next.queue, {}, kd());
	}
	function Xs() {
		return ba(sh);
	}
	function Zs() {
		return q().memoizedState;
	}
	function Qs() {
		return q().memoizedState;
	}
	function $s(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = kd();
					e = fo(n);
					var r = po(t, e, n);
					r !== null && (Md(r, t, n), mo(r, t, n)), t = { cache: Da() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ec(e, t, n) {
		var r = kd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e) ? ac(t, n) : (n = xi(e, t, n, r), n !== null && (Md(n, e, r), oc(n, t, r)));
	}
	function tc(e, t, n) {
		nc(e, t, n, kd());
	}
	function nc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ic(e)) ac(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ir(s, o)) return bi(e, t, i, 0), Ju === null && yi(), !1;
			} catch {}
			if (n = xi(e, t, i, r), n !== null) return Md(n, e, r), oc(n, t, r), !0;
		}
		return !1;
	}
	function rc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e)) {
			if (t) throw Error(i(479));
		} else t = xi(e, n, r, 2), t !== null && Md(t, e, 2);
	}
	function ic(e) {
		var t = e.alternate;
		return e === K || t !== null && t === K;
	}
	function ac(e, t) {
		Vo = Bo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function oc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, lt(e, n);
		}
	}
	var sc = {
		readContext: ba,
		use: as,
		useCallback: qo,
		useContext: qo,
		useEffect: qo,
		useImperativeHandle: qo,
		useLayoutEffect: qo,
		useInsertionEffect: qo,
		useMemo: qo,
		useReducer: qo,
		useRef: qo,
		useState: qo,
		useDebugValue: qo,
		useDeferredValue: qo,
		useTransition: qo,
		useSyncExternalStore: qo,
		useId: qo,
		useHostTransitionStatus: qo,
		useFormState: qo,
		useActionState: qo,
		useOptimistic: qo,
		useMemoCache: qo,
		useCacheRefresh: qo,
		useEffectEvent: qo
	}, cc = {
		readContext: ba,
		use: as,
		useCallback: function(e, t) {
			return ns().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ba,
		useEffect: Ps,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ms(4194308, 4, Bs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ms(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ms(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = ns();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ho) {
				qe(!0);
				try {
					e();
				} finally {
					qe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = ns();
			if (n !== void 0) {
				var i = n(t);
				if (Ho) {
					qe(!0);
					try {
						n(t);
					} finally {
						qe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ec.bind(null, K, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = ns();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = _s(e);
			var t = e.queue, n = tc.bind(null, K, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			return Ws(ns(), e, t);
		},
		useTransition: function() {
			var e = _s(!1);
			return e = Gs.bind(null, K, e.queue, !0, !1), ns().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = K, a = ns();
			if (G) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Ju === null) throw Error(i(349));
				Xu & 127 || fs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ps(ms.bind(null, r, o, e), [e]), r.flags |= 2048, As(9, { destroy: void 0 }, ps.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = ns(), t = Ju.identifierPrefix;
			if (G) {
				var n = Ki, r = Gi;
				n = (r & ~(1 << 32 - Je(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Uo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ko++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Xs,
		useFormState: Ts,
		useActionState: Ts,
		useOptimistic: function(e) {
			var t = ns();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = rc.bind(null, K, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: os,
		useCacheRefresh: function() {
			return ns().memoizedState = $s.bind(null, K);
		},
		useEffectEvent: function(e) {
			var t = ns(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (qu & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, lc = {
		readContext: ba,
		use: as,
		useCallback: Us,
		useContext: ba,
		useEffect: Fs,
		useImperativeHandle: Vs,
		useInsertionEffect: Rs,
		useLayoutEffect: zs,
		useMemo: Y,
		useReducer: cs,
		useRef: js,
		useState: function() {
			return cs(ss);
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			return X(q(), Ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = cs(ss)[0], t = q().memoizedState;
			return [typeof e == "boolean" ? e : is(e), t];
		},
		useSyncExternalStore: ds,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: Es,
		useActionState: Es,
		useOptimistic: function(e, t) {
			return vs(q(), Ro, e, t);
		},
		useMemoCache: os,
		useCacheRefresh: Qs,
		useEffectEvent: Ls
	}, uc = {
		readContext: ba,
		use: as,
		useCallback: Us,
		useContext: ba,
		useEffect: Fs,
		useImperativeHandle: Vs,
		useInsertionEffect: Rs,
		useLayoutEffect: zs,
		useMemo: Y,
		useReducer: us,
		useRef: js,
		useState: function() {
			return us(ss);
		},
		useDebugValue: Hs,
		useDeferredValue: function(e, t) {
			var n = q();
			return Ro === null ? Ws(n, e, t) : X(n, Ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = us(ss)[0], t = q().memoizedState;
			return [typeof e == "boolean" ? e : is(e), t];
		},
		useSyncExternalStore: ds,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: ks,
		useActionState: ks,
		useOptimistic: function(e, t) {
			var n = q();
			return Ro === null ? (n.baseState = e, [e, n.queue.dispatch]) : vs(n, Ro, e, t);
		},
		useMemoCache: os,
		useCacheRefresh: Qs,
		useEffectEvent: Ls
	};
	function dc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var fc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = fo(r);
			i.payload = t, n != null && (i.callback = n), t = po(e, i, r), t !== null && (Md(t, e, r), mo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = fo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = po(e, i, r), t !== null && (Md(t, e, r), mo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = kd(), r = fo(n);
			r.tag = 2, t != null && (r.callback = t), t = po(e, r, n), t !== null && (Md(t, e, n), mo(t, e, n));
		}
	};
	function pc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Lr(n, r) || !Lr(i, a) : !0;
	}
	function mc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
	}
	function hc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function gc(e) {
		hi(e);
	}
	function _c(e) {
		console.error(e);
	}
	function vc(e) {
		hi(e);
	}
	function yc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function bc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function xc(e, t, n) {
		return n = fo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			yc(e, t);
		}, n;
	}
	function Sc(e) {
		return e = fo(e), e.tag = 3, e;
	}
	function Cc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				bc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			bc(t, n, r), typeof i != "function" && (gd === null ? gd = /* @__PURE__ */ new Set([this]) : gd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function wc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && _a(t, n, a, !0), n = Eo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Do === null ? Wd() : n.alternate === null && rd === 0 && (rd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), Wd(), !1;
		}
		if (G) return t = Eo.current, t === null ? (r !== na && (t = Error(i(423), { cause: r }), la(Li(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Li(r, n), a = xc(e.stateNode, r, a), ho(e, a), rd !== 4 && (rd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== na && (e = Error(i(422), { cause: r }), la(Li(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Li(o, n), ld === null ? ld = [o] : ld.push(o), rd !== 4 && (rd = 2), t === null) return !0;
		r = Li(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = xc(n.stateNode, r, e), ho(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (gd === null || !gd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Sc(a), Cc(a, e, n, r), ho(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Tc = Error(i(461)), Ec = !1;
	function Dc(e, t, n, r) {
		t.child = e === null ? so(t, null, n, r) : oo(t, e.child, n, r);
	}
	function Oc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ya(t), r = Yo(e, t, n, o, a, i), s = $o(), e !== null && !Ec ? (es(e, t, i), nl(e, t, i)) : (G && s && Yi(t), t.flags |= 1, Dc(e, t, r, i), t.child);
	}
	function kc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Oi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Ac(e, t, a, r, i)) : (e = ji(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !rl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Lr : n, n(o, r) && e.ref === t.ref) return nl(e, t, i);
		}
		return t.flags |= 1, e = ki(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Ac(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Lr(a, r) && e.ref === t.ref) {
				if (Ec = !1, t.pendingProps = r = a, rl(e, i)) e.flags & 131072 && (Ec = !0);
				else return t.lanes = e.lanes, nl(e, t, i);
			}
		}
		return Rc(e, t, n, r, i);
	}
	function jc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Nc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ha(t, a === null ? null : a.cachePool), a === null ? wo() : Co(t, a), Ao(t);
			else return r = t.lanes = 536870912, Nc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ha(t, null), wo(), jo()) : (Ha(t, a.cachePool), Co(t, a), jo(), t.memoizedState = null);
		return Dc(e, t, i, n), t.child;
	}
	function Mc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Nc(e, t, n, r, i) {
		var a = Va();
		return a = a === null ? null : {
			parent: Ea._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ha(t, null), wo(), Ao(t), e !== null && _a(e, t, r, !0), t.childLanes = i, null;
	}
	function Pc(e, t) {
		return t = qc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Fc(e, t, n) {
		return oo(t, e.child, null, n), e = Pc(t, t.pendingProps), e.flags |= 2, Mo(t), t.memoizedState = null, e;
	}
	function Ic(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (G) {
				if (r.mode === "hidden") return e = Pc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Mc(null, e);
				if (ko(t), (e = $i) ? (e = am(e, ta), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Wi === null ? null : {
						id: Gi,
						overflow: Ki
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Pi(e), n.return = t, t.child = n, Qi = t, $i = null)) : e = null, e === null) throw ra(t);
				return t.lanes = 536870912, null;
			}
			return Pc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (ko(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Fc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Ec || _a(e, t, n, !1), a = (n & e.childLanes) !== 0, Ec || a) {
				if (xo.current === null) {
					if (r = Ju, r !== null && (s = ut(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Si(e, s), Md(r, e, s), Tc;
					Wd();
				}
				t = Fc(e, t, n);
			} else e = o.treeContext, $i = lm(s.nextSibling), Qi = t, G = !0, ea = null, ta = !1, e !== null && Zi(t, e), t = Pc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = ki(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Lc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Rc(e, t, n, r, i) {
		return ya(t), n = Yo(e, t, n, r, void 0, i), r = $o(), e !== null && !Ec ? (es(e, t, i), nl(e, t, i)) : (G && r && Yi(t), t.flags |= 1, Dc(e, t, n, i), t.child);
	}
	function zc(e, t, n, r, i, a) {
		return ya(t), t.updateQueue = null, n = Zo(t, r, n, i), Xo(e), r = $o(), e !== null && !Ec ? (es(e, t, a), nl(e, t, a)) : (G && r && Yi(t), t.flags |= 1, Dc(e, t, n, a), t.child);
	}
	function Bc(e, t, n, r, i) {
		if (ya(t), t.stateNode === null) {
			var a = Ti, o = n.contextType;
			typeof o == "object" && o && (a = ba(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = fc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, lo(t), o = n.contextType, a.context = typeof o == "object" && o ? ba(o) : Ti, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (dc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && fc.enqueueReplaceState(a, a.state, null), vo(t, r, a, i), _o(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = hc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ti, typeof u == "object" && u && (o = ba(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && mc(t, a, r, o), co = !1;
			var f = t.memoizedState;
			a.state = f, vo(t, r, a, i), _o(), l = t.memoizedState, s || f !== l || co ? (typeof d == "function" && (dc(t, n, d, r), l = t.memoizedState), (c = co || pc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, uo(e, t), o = t.memoizedProps, u = hc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ti, typeof l == "object" && l && (c = ba(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && mc(t, a, r, c), co = !1, f = t.memoizedState, a.state = f, vo(t, r, a, i), _o();
			var p = t.memoizedState;
			o !== d || f !== p || co || e !== null && e.dependencies !== null && va(e.dependencies) ? (typeof s == "function" && (dc(t, n, s, r), p = t.memoizedState), (u = co || pc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && va(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Lc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = oo(t, e.child, null, i), t.child = oo(t, null, n, i)) : Dc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = nl(e, t, i), e;
	}
	function Vc(e, t, n, r) {
		return sa(), t.flags |= 256, Dc(e, t, n, r), t.child;
	}
	var Hc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Uc(e) {
		return {
			baseLanes: e,
			cachePool: Ua()
		};
	}
	function Wc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= sd), e;
	}
	function Gc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(No.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (G) {
				if (i ? Oo(t) : jo(), (e = $i) ? (e = am(e, ta), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Wi === null ? null : {
						id: Gi,
						overflow: Ki
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Pi(e), n.return = t, t.child = n, Qi = t, $i = null)) : e = null, e === null) throw ra(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (jo(), i = t.mode, a = qc({
				mode: "hidden",
				children: a
			}, i), r = Mi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Uc(n), r.childLanes = Wc(e, o, n), t.memoizedState = Hc, Mc(null, r)) : (Oo(t), Kc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Yc(e, t, a, o, r, c, s, n);
		}
		return i ? (jo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = ki(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Mi(i, a, n, null), i.flags |= 2) : i = ki(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Mc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Uc(n) : (a = i.cachePool, a === null ? a = Ua() : (s = Ea._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Wc(e, o, n), t.memoizedState = Hc, Mc(e.child, r)) : (Oo(t), n = e.child, e = n.sibling, n = ki(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Kc(e, t) {
		return t = qc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function qc(e, t) {
		return e = Di(22, e, null, t), e.lanes = 0, e;
	}
	function Jc(e, t, n) {
		return oo(t, e.child, null, n), e = Kc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Yc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Oo(t), t.flags &= -257, Jc(e, t, c)) : t.memoizedState === null ? (jo(), o = a.fallback, s = t.mode, a = qc({
			mode: "visible",
			children: a.children
		}, s), o = Mi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, oo(t, e.child, null, c), a = t.child, a.memoizedState = Uc(c), a.childLanes = Wc(e, r, c), t.memoizedState = Hc, Mc(null, a)) : (jo(), t.child = e.child, t.flags |= 128, null);
		if (Oo(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, la({
				value: a,
				source: null,
				stack: null
			})), Jc(e, t, c);
		}
		if (Ec || _a(e, t, c, !1), r = (c & e.childLanes) !== 0, Ec || r) {
			if (xo.current !== null) return Jc(e, t, c);
			if (r = Ju, r !== null && (a = ut(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Si(e, a), Md(r, e, a), Tc;
			return om(o) || Wd(), Jc(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, $i = lm(o.nextSibling), Qi = t, G = !0, ea = null, ta = !1, e !== null && Zi(t, e), t = Kc(t, a.children), t.flags |= 0x8001000, t);
	}
	function Xc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ha(e.return, t, n);
	}
	function Zc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Io(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Qc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function $c(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function el(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = No.current;
		if (t.flags & 128) return Po(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Po(t, o), i === "backwards" && e !== null ? ($c(e), Dc(e, t, r, n), $c(e)) : Dc(e, t, r, n), r = G ? Vi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Xc(e, n, t);
			else if (e.tag === 19) Xc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = Zc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, $c(t)), Qc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Io(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Qc(t, !0, n, null, a, r);
				break;
			case "together":
				Qc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Zc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Qc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function tl(e, t, n) {
		var r = t.pendingProps;
		return pa(t, t.type, r.value), Dc(e, t, r.children, n), t.child;
	}
	function nl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), id |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (_a(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ki(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ki(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function rl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && va(e)));
	}
	function il(e, t, n) {
		switch (t.tag) {
			case 3:
				xe(t, t.stateNode.containerInfo), pa(t, Ea, e.memoizedState.cache), sa();
				break;
			case 27:
			case 5:
				Ce(t);
				break;
			case 4:
				xe(t, t.stateNode.containerInfo);
				break;
			case 10:
				pa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, ko(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Oo(t), t.flags |= 128, null;
					r = _a(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Gc(e, t, n) : (Oo(t), e = nl(e, t, n), e === null ? null : e.sibling);
				}
				Oo(t);
				break;
			case 19:
				if (t.flags & 128) return el(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (_a(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return el(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Po(t, No.current), r) break;
				return null;
			case 22: return t.lanes = 0, jc(e, t, n, t.pendingProps);
			case 24: pa(t, Ea, e.memoizedState.cache);
		}
		return nl(e, t, n);
	}
	function al(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Ec = !0;
			else {
				if (!rl(e, n) && !(t.flags & 128)) return Ec = !1, il(e, t, n);
				Ec = !!(e.flags & 131072);
			}
		} else Ec = !1, G && t.flags & 1048576 && Ji(t, Vi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Xa(t.elementType), t.type = e, typeof e == "function") Oi(e) ? (r = hc(e, r), t.tag = 1, t = Bc(null, t, e, r, n)) : (t.tag = 0, t = Rc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === P) {
								t.tag = 11, t = Oc(null, t, e, r, n);
								break e;
							}
							if (a === F) {
								t.tag = 14, t = kc(null, t, e, r, n);
								break e;
							}
							if (a === te) {
								t.tag = 10, t.type = e, t = tl(null, t, n);
								break e;
							}
						}
						throw t = de(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Rc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = hc(r, t.pendingProps), Bc(e, t, r, a, n);
			case 3:
				e: {
					if (xe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, uo(e, t), vo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, pa(t, Ea, r), r !== o.cache && ga(t, [Ea], n, !0), _o(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Vc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Li(Error(i(424)), t), la(a), t = Vc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, $i = lm(e.firstChild), Qi = t, G = !0, ea = null, ta = !0, n = so(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (sa(), r === a) {
							t = nl(e, t, n);
							break e;
						}
						Dc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Lc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : G || (t.stateNode = fp(t.type, t.pendingProps, ye.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ce(t), e === null && G && (r = t.stateNode = hm(t.type, t.pendingProps, ye.current), Qi = t, ta = !0, a = $i, Sp(t.type) ? (um = a, $i = lm(r.firstChild)) : $i = a), Dc(e, t, t.pendingProps.children, n), Lc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && G && ((a = r = $i) && (r = rm(r, t.type, t.pendingProps, ta), r === null ? a = !1 : (t.stateNode = r, Qi = t, $i = lm(r.firstChild), ta = !1, a = !0)), a || ra(t)), Ce(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Yo(e, t, Qo, null, null, n), sh._currentValue = a), Lc(e, t), Dc(e, t, r, n), t.child;
			case 6: return e === null && G && ((e = n = $i) && (n = im(n, t.pendingProps, ta), n === null ? e = !1 : (t.stateNode = n, Qi = t, $i = null, e = !0)), e || ra(t)), null;
			case 13: return Gc(e, t, n);
			case 4: return xe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = oo(t, null, r, n) : Dc(e, t, r, n), t.child;
			case 11: return Oc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Lc(e, t), Dc(e, t, r, n), t.child;
			case 8:
			case 12: return Dc(e, t, t.pendingProps.children, n), t.child;
			case 10: return tl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, ya(t), a = ba(a), r = r(a), t.flags |= 1, Dc(e, t, r, n), t.child;
			case 14: return kc(e, t, t.type, t.pendingProps, n);
			case 15: return Ac(e, t, t.type, t.pendingProps, n);
			case 19: return el(e, t, n);
			case 31: return Ic(e, t, n);
			case 22: return jc(e, t, n, t.pendingProps);
			case 24: return ya(t), r = ba(Ea), e === null ? (a = Va(), a === null && (a = Ju, o = Da(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, lo(t), pa(t, Ea, a)) : ((e.lanes & n) !== 0 && (uo(e, t), vo(t, null, null, n), _o()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, pa(t, Ea, r), r !== a.cache && ga(t, [Ea], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), pa(t, Ea, r))), Dc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : G && Yi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Lc(e, t), Dc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function ol(e) {
		e.flags |= 4;
	}
	function sl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Vd()) e.flags |= 8192;
				else throw Za = qa, Ga;
			}
		} else e.flags &= -16777217;
	}
	function cl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Vd()) e.flags |= 8192;
			else throw Za = qa, Ga;
		}
	}
	function ll(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : at(), e.lanes |= t, cd |= t);
	}
	function ul(e, t) {
		if (!G) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function dl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function fl(e, t, n) {
		var r = t.pendingProps;
		switch (Xi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return dl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ma(Ea), Se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (oa(t) ? ol(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ca())), dl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (ol(t), o === null ? (dl(t), sl(t, a, null, r, n)) : (dl(t), cl(t, o))) : o ? o === e.memoizedState ? (dl(t), t.flags &= -16777217) : (ol(t), dl(t), cl(t, o)) : (e = e.memoizedProps, e !== r && ol(t), dl(t), sl(t, a, e, r, n)), null;
			case 27:
				if (we(t), n = ye.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return dl(t), t.subtreeFlags &= -33554433, null;
					}
					e = ve.current, oa(t) ? ia(t, e) : (e = hm(a, r, n), t.stateNode = e, ol(t));
				}
				return dl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (we(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return dl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = ve.current, oa(t)) ia(t, o);
					else {
						var s = lp(ye.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[gt] = t, o[_t] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, np(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && ol(t);
					}
				}
				return dl(t), t.subtreeFlags &= -33554433, sl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ye.current, oa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Qi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[gt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || ra(t, !0);
					} else e = lp(e).createTextNode(r), e[gt] = t, t.stateNode = e;
				}
				return dl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = oa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[gt] = t;
						} else sa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						dl(t), e = !1;
					} else n = ca(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Mo(t), t) : (Mo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return dl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = oa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[gt] = t;
						} else sa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						dl(t), a = !1;
					} else a = ca(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Mo(t), t) : (Mo(t), null);
				}
				return Mo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ll(t, t.updateQueue), dl(t), null);
			case 4: return Se(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, dl(t), null;
			case 10: return ma(t.type), dl(t), null;
			case 19:
				if (Fo(t), r = t.memoizedState, r === null) return dl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) ul(r, !1);
					else {
						if (rd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Io(e), o !== null) {
								for (t.flags |= 128, ul(r, !1), e = o.updateQueue, t.updateQueue = e, ll(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ai(n, e), n = n.sibling;
								return Po(t, No.current & 1 | 2), G && qi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Le() > md && (t.flags |= 128, a = !0, ul(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Io(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, ll(t, e), ul(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !G) return dl(t), null;
						} else 2 * Le() - r.renderingStartTime > md && n !== 536870912 && (t.flags |= 128, a = !0, ul(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Le(), e.sibling = null, o = No.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || G ? Po(t, o) : (n = o, _e(Eo, t), _e(No, n), Do === null && (Do = t)), G && qi(t, r.treeForkCount), e;
				}
				return dl(t), null;
			case 22:
			case 23: return Mo(t), To(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (dl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dl(t), n = t.updateQueue, n !== null && ll(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ge(Ba), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ma(Ea), dl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, dl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e, t) {
		switch (Xi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ma(Ea), Se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return we(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Mo(t), t.alternate === null) throw Error(i(340));
					sa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Mo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					sa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Fo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Se(), null;
			case 10: return ma(t.type), null;
			case 22:
			case 23: return Mo(t), To(), e !== null && ge(Ba), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ma(Ea), null;
			default: return null;
		}
	}
	function ml(e, t) {
		switch (Xi(t), t.tag) {
			case 3:
				ma(Ea), Se();
				break;
			case 26:
			case 27:
			case 5:
				we(t);
				break;
			case 4:
				Se();
				break;
			case 31:
				t.memoizedState !== null && Mo(t);
				break;
			case 13:
				Mo(t);
				break;
			case 19:
				Fo(t);
				break;
			case 10:
				ma(t.type);
				break;
			case 22:
			case 23:
				Mo(t), To(), e !== null && ge(Ba);
				break;
			case 24: ma(Ea);
		}
	}
	function hl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function gl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function _l(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				bo(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function vl(e, t, n) {
		n.props = hc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function yl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = fi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function bl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function xl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Sl(e) {
		for (var t = e.return; t !== null && (Tl(t) && em(e.stateNode, t.stateNode), !wl(t));) t = t.return;
	}
	function Cl(e) {
		for (var t = e.return; t !== null && (Tl(t) && tm(e.stateNode, t.stateNode), !wl(t));) t = t.return;
	}
	function wl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Tl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function El(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Dl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[_t] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Ol(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function kl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Ol(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Z(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), xl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (xl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Z(e, t, n, r), e = e.sibling; e !== null;) Z(e, t, n, r), e = e.sibling;
	}
	function Al(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), xl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (xl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Al(e, t, n, r), e = e.sibling; e !== null;) Al(e, t, n, r), e = e.sibling;
	}
	function jl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[gt] = e, t[_t] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Ml = !1, Nl = null;
	function Pl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Ml = !0);
	}
	var Fl = null;
	function Il() {
		var e = Fl;
		return Fl = null, e;
	}
	var Ll = 0;
	function Rl(e, t, n, r, i) {
		return Ll = 0, zl(e.child, t, n, r, i);
	}
	function zl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Ml = !0, Tp(o, Ll === 0 ? t : t + "_" + Ll, n), Ll++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || zl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Bl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Bl(e.child, t), e = e.sibling;
	}
	function Vl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Vl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = mi(t.default, t.share), t !== "none" && (Rl(e, n, t, null, !1) || Bl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Hl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = fi(r, n), a = mi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Vl(e) : Rl(e, i, a, null, !1) ? (Vl(e), n.paired || t || jd(e, r.onEnter)) : Bl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Hl(e, t), e = e.sibling;
		else Vl(e);
	}
	function Ul(e) {
		if (Nl !== null && Nl.size !== 0) {
			var t = Nl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = mi(n.default, n.share);
								if (a !== "none" && (Rl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, jd(e, n.onShare)) : Bl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Ul(e);
				}
				e = e.sibling;
			}
		}
	}
	function Wl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = fi(t, e.stateNode), r = Nl === null ? void 0 : Nl.get(n), i = mi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Rl(e, n, i, null, !1) ? r === void 0 ? jd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Nl.delete(n), jd(e, t.onShare)) : Bl(e.child, !1)), Nl !== null && Ul(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Wl(e), e = e.sibling;
		else Nl !== null && Ul(e);
	}
	function Gl(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = fi(t, e.stateNode);
				t = mi(t.default, t.update), e.flags &= -5, t !== "none" && Rl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Gl(e);
			e = e.sibling;
		}
	}
	function Kl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Bl(e.child, !1));
				}
				Kl(e);
			}
			e = e.sibling;
		}
	}
	function ql(e) {
		if (e.tag === 30) e.stateNode.paired = null, Bl(e.child, !1), Kl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) ql(e), e = e.sibling;
		else Kl(e);
	}
	function Jl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Bl(e.child, !1) : e.subtreeFlags & 33554432 && Jl(e), e = e.sibling;
	}
	function Yl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Ll < a.length) {
					var l = a[Ll], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Ll === 0 ? n : n + "_" + Ll, i), s && e.flags & 4 || (Fl === null && (Fl = []), Fl.push(c, Ll === 0 ? r : r + "_" + Ll, t.memoizedProps)), Ll++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Yl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Xl(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = fi(n, r), a = mi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Ll = 0, i = Yl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || jd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Xl(e, t);
			e = e.sibling;
		}
	}
	var Zl = !1, Ql = !1, $l = !1, eu = !1, tu = typeof WeakSet == "function" ? WeakSet : Set, nu = null, ru = !1, iu = !1, au = !1, ou = !1;
	function su(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Hr(e), Ur(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, nu = t, t = n ? 9270 : 1024; nu !== null;) {
			if (e = nu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Wl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Pl(e), cu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Wl(r), cu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Pl(e), cu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, nu = r) : (n && Gl(e), cu(n));
			}
		}
		Nl = null;
	}
	function cu(e) {
		for (; nu !== null;) {
			var t = nu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = hc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = fi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = mi(a.default, a.update), a !== "none" && Rl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, nu = r;
				break;
			}
			nu = t.return;
		}
	}
	function lu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ou(e, n), r & 4 && hl(5, n);
				break;
			case 1:
				if (Ou(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = hc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && _l(n), r & 512 && yl(n, n.return);
				break;
			case 3:
				if (Ou(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						bo(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && jl(n);
			case 26:
			case 5:
				Ou(e, n), t === null && r & 4 && El(n), r & 512 && yl(n, n.return);
				break;
			case 12:
				Ou(e, n);
				break;
			case 31:
				Ou(e, n), r & 4 && _u(e, n);
				break;
			case 13:
				Ou(e, n), r & 4 && vu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Zl, !r) {
					var a = t !== null && t.memoizedState !== null || Ql;
					t = Zl, i = Ql, Zl = r, (Ql = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Au(e, n, r)) : Ou(e, n), Zl = t, Ql = i;
				}
				break;
			case 30:
				Ou(e, n), r & 512 && yl(n, n.return);
				break;
			case 7: r & 512 && yl(n, n.return);
			default: Ou(e, n);
		}
	}
	function uu(e, t) {
		for (e = e.child; e !== null;) du(e, t), e = e.sibling;
	}
	function du(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					ff(e, e.return, t);
				}
				fu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Bt = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && uu(e, t);
				break;
			default: uu(e, t);
		}
	}
	function fu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						du(n, r);
						break e;
					case 22:
						n.memoizedState === null && fu(n, r);
						break e;
					default: fu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function pu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, pu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var mu = null, hu = !1;
	function gu(e, t, n) {
		for (n = n.child; n !== null;) Q(e, t, n), n = n.sibling;
	}
	function Q(e, t, n) {
		if (Ke && typeof Ke.onCommitFiberUnmount == "function") try {
			Ke.onCommitFiberUnmount(Ge, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Ql || bl(n, t), gu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ql && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Ql || bl(n, t), Cl(n);
				var r = mu, i = hu;
				Sp(n.type) && (mu = n.stateNode, hu = !1), gu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), mu = r, hu = i;
				break;
			case 5: Ql || bl(n, t), Cl(n);
			case 6:
				if (n.tag === 6 && Cl(n), r = mu, i = hu, mu = null, gu(e, t, n), mu = r, hu = i, mu !== null) {
					if (hu) try {
						(mu.nodeType === 9 ? mu.body : mu.nodeName === "HTML" ? mu.ownerDocument.body : mu).removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						mu.removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				mu !== null && (hu ? (e = mu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(mu, n.stateNode));
				break;
			case 4:
				r = mu, i = hu, mu = n.stateNode.containerInfo, hu = !0, gu(e, t, n), mu = r, hu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				gl(2, n, t), Ql || gl(4, n, t), gu(e, t, n);
				break;
			case 1:
				Ql || (bl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && vl(n, t, r)), gu(e, t, n);
				break;
			case 21:
				gu(e, t, n);
				break;
			case 22:
				Ql = (r = Ql) || n.memoizedState !== null, gu(e, t, n), Ql = r;
				break;
			case 30:
				bl(n, t), gu(e, t, n);
				break;
			case 7:
				Ql || bl(n, t), gu(e, t, n);
				break;
			default: gu(e, t, n);
		}
	}
	function _u(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function vu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function yu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new tu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function bu(e, t) {
		var n = yu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function xu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							mu = l.stateNode, hu = !1;
							break e;
						}
						break;
					case 5:
						mu = l.stateNode, hu = !1;
						break e;
					case 3:
					case 4:
						mu = l.stateNode.containerInfo, hu = !0;
						break e;
				}
				l = l.return;
			}
			if (mu === null) throw Error(i(160));
			Q(s, c, o), mu = null, hu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Cu(t, e, n), t = t.sibling;
	}
	var Su = null;
	function Cu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				xu(t, e, n), wu(e), a & 4 && (gl(3, e, e.return), hl(3, e), gl(5, e, e.return));
				break;
			case 1:
				xu(t, e, n), wu(e), a & 512 && (Ql || r === null || bl(r, r.return)), a & 64 && Zl && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Su, xu(t, e, n), wu(e), a & 512 && (Ql || r === null || bl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Zl) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Ct] || r[gt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[gt] = e, At(r), t = r;
												break e;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[gt] = e, At(r), t = r;
									}
									e.stateNode = t;
								}
							} else Zl || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Dl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Ql || t.parentNode.removeChild(t)) : a.count--, n === null ? Zl || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				xu(t, e, n), wu(e), a & 512 && (Ql || r === null || bl(r, r.return)), r !== null && a & 4 && Dl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = $l, $l = !1, xu(t, e, n), $l = o, wu(e), a & 512 && (Ql || r === null || bl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						an(t, ""), Bt = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Dl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (eu = !0);
				break;
			case 6:
				if (xu(t, e, n), wu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Bt = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bt = !1, Wm = null, o = Su, Su = bm(t.containerInfo), xu(t, e, n), Su = o, wu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				eu && (eu = !1, Tu(e)), Bt = !1;
				break;
			case 4:
				a = $l, $l = Zl, r = Vt(), o = Su, Su = bm(e.stateNode.containerInfo), xu(t, e, n), wu(e), Su = o, Bt && iu && (au = !0), Bt = r, $l = a;
				break;
			case 12:
				xu(t, e, n), wu(e);
				break;
			case 31:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 13:
				xu(t, e, n), wu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (fd = Le()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Zl, l = Ql, u = $l;
				Zl = c || o, $l = u || o, Ql = l || s, xu(t, e, n), Ql = l, $l = u, Zl = c, wu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Zl || Ql || (t = s || Ql, n = Zl, r = Ql, Zl = o || Zl, Ql = t, ku(e, 2), Zl = n, Ql = r), !o && $l || uu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, bu(e, n))));
				break;
			case 19:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 30:
				a & 512 && (Ql || r === null || bl(r, r.return)), a = Vt(), o = iu, s = (n & 335544064) === n, c = e.memoizedProps, iu = s && mi(c.default, c.update) !== "none", xu(t, e, n), wu(e), s && r !== null && Bt && (e.flags |= 4), iu = o, Bt = a;
				break;
			case 21: break;
			case 7: a & 512 && (Ql || r === null || bl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: xu(t, e, n), wu(e);
		}
	}
	function wu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Ol(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Tl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (wl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Al(e, kl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (an(l, ""), n.flags &= -33), Al(e, kl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Z(e, kl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Tu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Tu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Eu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Du(t, e), t = t.sibling;
		else Xl(t, !1);
	}
	function Du(e, t) {
		var n = e.alternate;
		if (n === null) Hl(e, !1);
		else switch (e.tag) {
			case 3:
				if (ou = ru = !1, Il(), Eu(t, e), !ru && !au) {
					if (e = Fl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), ou = !0;
				}
				Fl = null;
				break;
			case 5:
				Eu(t, e);
				break;
			case 4:
				r = ru, ru = !1, Eu(t, e), ru && (au = !0), ru = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Eu(t, e) : Hl(e, !1));
				break;
			case 30:
				r = ru, i = Il(), ru = !1, Eu(t, e), ru && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = fi(a, o), o = fi(n.memoizedProps, o);
				var s = mi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Ll = 0, t = Yl(e, n, t, o, s, a, !0), Ll !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (jd(e, e.memoizedProps.onUpdate), Fl = i) : i !== null && (i.push.apply(i, Fl), Fl = i), ru = e.flags & 32 ? !0 : r;
				break;
			default: Eu(t, e);
		}
	}
	function Ou(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) lu(e, t.alternate, t), t = t.sibling;
	}
	function ku(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					gl(4, n, n.return), ku(n, r);
					break;
				case 1:
					bl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && vl(n, n.return, i), ku(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					bl(n, n.return), n.tag !== 5 && n.tag !== 27 || Cl(n), ku(n, r);
					break;
				case 6:
					Cl(n);
					break;
				case 26:
					bl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Ql || i.parentNode.removeChild(i), ku(n, r);
					break;
				case 22:
					n.memoizedState === null && ku(n, r);
					break;
				case 30:
					bl(n, n.return), ku(n, r);
					break;
				case 7: bl(n, n.return);
				default: ku(n, r);
			}
			e = e.sibling;
		}
	}
	function Au(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Au(i, a, n), hl(4, a);
					break;
				case 1:
					if (Au(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) yo(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && _l(a), yl(a, a.return);
					break;
				case 27: n & 2 && jl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Sl(a), Au(i, a, n), s && r === null && o & 4 && El(a), yl(a, a.return);
					break;
				case 6:
					Sl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Zl || Km(bm(c.ownerDocument), a.type, c), Au(i, a, n), s && r === null && o & 4 && El(a), yl(a, a.return);
					break;
				case 12:
					Au(i, a, n);
					break;
				case 31:
					Au(i, a, n), s && o & 4 && _u(i, a);
					break;
				case 13:
					Au(i, a, n), s && o & 4 && vu(i, a);
					break;
				case 22:
					a.memoizedState === null && Au(i, a, n), yl(a, a.return);
					break;
				case 30:
					Au(i, a, n), yl(a, a.return);
					break;
				case 7: yl(a, a.return);
				default: Au(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ju(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Oa(n));
	}
	function Mu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Oa(e));
	}
	function Nu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Pu(e, t, n, r), t = t.sibling;
		else i && Jl(t);
	}
	function Pu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && ql(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Nu(e, t, n, r), a & 2048 && hl(9, t);
				break;
			case 1:
				Nu(e, t, n, r);
				break;
			case 3:
				Nu(e, t, n, r), i && ou && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Oa(a)));
				break;
			case 12:
				if (a & 2048) {
					Nu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Nu(e, t, n, r);
				break;
			case 31:
			case 13:
				Nu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && ql(t), o._visibility & 2 ? Nu(e, t, n, r) : (o._visibility |= 2, Fu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && ql(s), o._visibility & 2 ? Nu(e, t, n, r) : Iu(e, t)), a & 2048 && ju(s, t);
				break;
			case 24:
				Nu(e, t, n, r), a & 2048 && Mu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Bl(a.child, !0), Bl(t.child, !0))), Nu(e, t, n, r);
				break;
			default: Nu(e, t, n, r);
		}
	}
	function Fu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Fu(a, o, s, c, i), hl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Fu(a, o, s, c, i)) : u._visibility & 2 ? Fu(a, o, s, c, i) : Iu(a, o), i && l & 2048 && ju(o.alternate, o);
					break;
				case 24:
					Fu(a, o, s, c, i), i && l & 2048 && Mu(o.alternate, o);
					break;
				default: Fu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Iu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Iu(n, r), i & 2048 && ju(r.alternate, r);
					break;
				case 24:
					Iu(n, r), i & 2048 && Mu(r.alternate, r);
					break;
				default: Iu(n, r);
			}
			t = t.sibling;
		}
	}
	var Lu = 8192;
	function Ru(e, t, n) {
		if (e.subtreeFlags & Lu) for (e = e.child; e !== null;) zu(e, t, n), e = e.sibling;
	}
	function zu(e, t, n) {
		switch (e.tag) {
			case 26:
				Ru(e, t, n), e.flags & Lu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, Su, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Ru(e, t, n), e.flags & Lu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = Su;
				Su = bm(e.stateNode.containerInfo), Ru(e, t, n), Su = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Lu, Lu = 16777216, Ru(e, t, n), Lu = r) : Ru(e, t, n));
				break;
			case 30:
				if ((e.flags & Lu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Nl === null && (Nl = /* @__PURE__ */ new Map()), Nl.set(r, i);
				}
				Ru(e, t, n);
				break;
			default: Ru(e, t, n);
		}
	}
	function Bu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Vu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nu = r, Wu(r, e);
			}
			Bu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Hu(e), e = e.sibling;
	}
	function Hu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Vu(e), e.flags & 2048 && gl(9, e, e.return);
				break;
			case 3:
			case 12:
				Vu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Uu(e)) : Vu(e);
				break;
			default: Vu(e);
		}
	}
	function Uu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nu = r, Wu(r, e);
			}
			Bu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					gl(8, t, t.return), Uu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Uu(t));
					break;
				default: Uu(t);
			}
			e = e.sibling;
		}
	}
	function Wu(e, t) {
		for (; nu !== null;) {
			var n = nu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					gl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Oa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, nu = r;
			else for (n = e; nu !== null;) {
				r = nu;
				var i = r.sibling, a = r.return;
				if (pu(r), r === n) {
					nu = null;
					break;
				}
				if (i !== null) {
					i.return = a, nu = i;
					break;
				}
				nu = a;
			}
		}
	}
	var Gu = {
		getCacheForType: function(e) {
			var t = ba(Ea), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ba(Ea).controller.signal;
		}
	}, Ku = typeof WeakMap == "function" ? WeakMap : Map, qu = 0, Ju = null, Yu = null, Xu = 0, Zu = 0, Qu = null, $u = !1, ed = !1, td = !1, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = null, ud = null, dd = !1, fd = 0, pd = 0, md = 1e400, hd = null, gd = null, _d = 0, vd = null, yd = null, bd = 0, xd = 0, Sd = null, Cd = null, wd = null, Td = null, Ed = null, Dd = 0, Od = null;
	function kd() {
		return qu & 2 && Xu !== 0 ? Xu & -Xu : z.T === null ? pt() : Nf();
	}
	function Ad() {
		if (sd === 0) {
			if (!(Xu & 536870912) || G) {
				var e = $e;
				$e <<= 1, !($e & 3932160) && ($e = 262144), sd = e;
			} else sd = 536870912;
		}
		return e = Eo.current, e !== null && (e.flags |= 32), sd;
	}
	function jd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(fi(e.memoizedProps, n))), Td === null && (Td = []), Td.push(t.bind(null, r));
		}
	}
	function Md(e, t, n) {
		(e === Ju && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) && (zd(e, 0), Id(e, Xu, sd, !1)), st(e, n), qu & 2 && e === Ju || (e === Ju && (!(qu & 2) && (ad |= n), rd === 4 && Id(e, Xu, sd, !1)), Tf(e));
	}
	function Nd(e, t, n) {
		if (qu & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || nt(e, t), a = r ? qd(e, t) : Gd(e, t, !0), o = r;
		do {
			if (a === 0) {
				ed && !r && Id(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Fd(n)) a = Gd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = ld;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (zd(c, s).flags |= 256), s = Gd(c, s, !1), s !== 2 && s !== 6) {
								if (td && !l) {
									c.errorRecoveryDisabledLanes |= o, ad |= o, a = 4;
									break e;
								}
								o = ud, ud = a, o !== null && (ud === null ? ud = o : ud.push.apply(ud, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					zd(e, 0), Id(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Id(r, t, sd, !$u);
							break e;
						case 2:
							ud = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = fd + 300 - Le(), 10 < a)) {
						if (Id(r, t, sd, !$u), tt(r, 0, !0) !== 0) break e;
						bd = t, r.timeoutHandle = gp(Pd.bind(null, r, n, ud, hd, dd, t, sd, ad, cd, $u, o, "Throttled", -0, 0), a);
						break e;
					}
					Pd(r, n, ud, hd, dd, t, sd, ad, cd, $u, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Pd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: pn
		}, Nl = null, zu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? fd - Le() : (a & 4194048) === a ? pd - Le() : 0, m = eh(d, m), m !== null) ? (bd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Id(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Fd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ir(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Id(e, t, n, r) {
		t = rt(e, t), t &= ~od, t &= ~ad, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Je(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && W(e, n, t);
	}
	function Ld() {
		return qu & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Rd() {
		if (Yu !== null) {
			if (Zu === 0) var e = Yu.return;
			else e = Yu, fa = da = null, ts(e), eo = null, to = 0, e = Yu;
			for (; e !== null;) ml(e.alternate, e), e = e.return;
			Yu = null;
		}
	}
	function zd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bd = 0, Rd(), Ju = e, Yu = n = ki(e.current, null), Xu = t, Zu = 0, Qu = null, $u = !1, ed = nt(e, t), td = !1, cd = sd = od = ad = id = rd = 0, ud = ld = null, dd = !1, nd = rt(e, t), yi(), n;
	}
	function Bd(e, t) {
		K = null, z.H = sc, t === Wa || t === Ka ? (t = Qa(), Zu = 3) : t === Ga ? (t = Qa(), Zu = 4) : Zu = t === Tc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Qu = t, Yu === null && (rd = 1, yc(e, Li(t, e.current)));
	}
	function Vd() {
		var e = Eo.current;
		return e === null ? !0 : (Xu & 4194048) === Xu ? Do === null : (Xu & 62914560) === Xu || Xu & 536870912 ? e === Do : !1;
	}
	function Hd() {
		var e = z.H;
		return z.H = sc, e === null ? sc : e;
	}
	function Ud() {
		var e = z.A;
		return z.A = Gu, e;
	}
	function Wd() {
		rd = 4, $u || (Xu & 4194048) !== Xu && Eo.current !== null || (ed = !0), !(id & 0x7ffffff) && !(ad & 0x7ffffff) || Ju === null || Id(Ju, Xu, sd, !1);
	}
	function Gd(e, t, n) {
		var r = qu;
		qu |= 2;
		var i = Hd(), a = Ud();
		(Ju !== e || Xu !== t) && (hd = null, zd(e, t)), t = !1;
		var o = rd;
		e: do
			try {
				if (Zu !== 0 && Yu !== null) {
					var s = Yu, c = Qu;
					switch (Zu) {
						case 8:
							Rd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Eo.current === null && (t = !0);
							var l = Zu;
							if (Zu = 0, Qu = null, Zd(e, s, c, l), n && ed) {
								o = 0;
								break e;
							}
							break;
						default: l = Zu, Zu = 0, Qu = null, Zd(e, s, c, l);
					}
				}
				Kd(), o = rd;
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, fa = da = null, qu = r, z.H = i, z.A = a, Yu === null && (Ju = null, Xu = 0, yi()), o;
	}
	function Kd() {
		for (; Yu !== null;) Yd(Yu);
	}
	function qd(e, t) {
		var n = qu;
		qu |= 2;
		var r = Hd(), a = Ud();
		Ju !== e || Xu !== t ? (hd = null, md = Le() + 500, zd(e, t)) : ed = nt(e, t);
		e: do
			try {
				if (Zu !== 0 && Yu !== null) {
					t = Yu;
					var o = Qu;
					t: switch (Zu) {
						case 1:
							Zu = 0, Qu = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ja(o)) {
								Zu = 0, Qu = null, Xd(t);
								break;
							}
							t = function() {
								Zu !== 2 && Zu !== 9 || Ju !== e || (Zu = 7), Tf(e);
							}, o.then(t, t);
							break e;
						case 3:
							Zu = 7;
							break e;
						case 4:
							Zu = 5;
							break e;
						case 7:
							Ja(o) ? (Zu = 0, Qu = null, Xd(t)) : (Zu = 0, Qu = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Yu.tag) {
								case 26: s = Yu.memoizedState;
								case 5:
								case 27:
									var c = Yu;
									if (s ? Ym(s) : c.stateNode.complete) {
										Zu = 0, Qu = null;
										var l = c.sibling;
										if (l !== null) Yu = l;
										else {
											var u = c.return;
											u === null ? Yu = null : (Yu = u, Qd(u));
										}
										break t;
									}
							}
							Zu = 0, Qu = null, Zd(e, t, o, 5);
							break;
						case 6:
							Zu = 0, Qu = null, Zd(e, t, o, 6);
							break;
						case 8:
							Rd(), rd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Jd();
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return fa = da = null, z.H = r, z.A = a, qu = n, Yu === null ? (Ju = null, Xu = 0, yi(), rd) : 0;
	}
	function Jd() {
		for (; Yu !== null && !Fe();) Yd(Yu);
	}
	function Yd(e) {
		var t = al(e.alternate, e, nd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Yu = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = zc(n, t, t.pendingProps, t.type, void 0, Xu);
				break;
			case 11:
				t = zc(n, t, t.pendingProps, t.type.render, t.ref, Xu);
				break;
			case 5:
				ts(t);
				var r = t;
				r === Qi && (G ? (aa(r), r.tag === 5 && r.stateNode != null && ($i = r.stateNode)) : (aa(r), G = !0));
			default: ml(n, t), t = Yu = Ai(t, nd), t = al(n, t, nd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Yu = t;
	}
	function Zd(e, t, n, r) {
		fa = da = null, ts(t), eo = null, to = 0;
		var i = t.return;
		try {
			if (wc(e, i, t, n, Xu)) {
				rd = 1, yc(e, Li(n, e.current)), Yu = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Yu = i, t;
			rd = 1, yc(e, Li(n, e.current)), Yu = null;
			return;
		}
		t.flags & 32768 ? (G || r === 1 ? e = !0 : ed || Xu & 536870912 ? e = !1 : ($u = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Eo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, $u);
				return;
			}
			e = t.return;
			var n = fl(t.alternate, t, nd);
			if (n !== null) {
				Yu = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Yu = t;
				return;
			}
			Yu = t = e;
		} while (t !== null);
		rd === 0 && (rd = 5);
	}
	function $d(e, t) {
		do {
			var n = pl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Yu = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Yu = e;
				return;
			}
			Yu = e = n;
		} while (e !== null);
		rd = 6, Yu = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (_d !== 0);
		if (qu & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === Ju && (Yu = Ju = null, Xu = 0), yd = t, vd = e, bd = n, Sd = a, Cd = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (xd = s, s |= vi, ct(e, n, s, r, i, a), Td = null, (n & 335544064) === n ? (Ed = ja(e), r = 10262) : (Ed = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(Ve, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Ml = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = z.T, z.T = null, i = B.p, B.p = 2, a = qu, qu |= 4;
			try {
				su(e, t, n);
			} finally {
				qu = a, B.p = i, z.T = r;
			}
		}
		_d = 1, Ml ? wd = Mp(o, e.containerInfo, Ed, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		_d !== 0 && (0, vd.onRecoverableError)(e, { componentStack: null });
	}
	function rf() {
		_d === 3 && (_d = 0, Du(yd, vd), _d = 4);
	}
	function af() {
		if (_d === 1) {
			_d = 0;
			var e = vd, t = yd, n = bd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = z.T, z.T = null;
				var i = B.p;
				B.p = 2;
				var a = qu;
				qu |= 4;
				try {
					iu = au = !1, Cu(t, e, n), n = cp;
					var o = Hr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Vr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Ur(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Br(s, h), v = Br(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					qu = a, B.p = i, z.T = r;
				}
			}
			e.current = t, _d = 2;
		}
	}
	function of() {
		if (_d === 2) {
			_d = 0;
			var e = vd, t = yd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = z.T, z.T = null;
				var r = B.p;
				B.p = 2;
				var i = qu;
				qu |= 4;
				try {
					lu(e, t.alternate, t);
				} finally {
					qu = i, B.p = r, z.T = n;
				}
			}
			_d = 3;
		}
	}
	function sf() {
		if (_d === 4 || _d === 3) {
			_d = 0;
			var e = wd;
			wd = null, Ie();
			var t = vd, n = yd, r = bd, i = Cd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? _d = 5 : (_d = 0, yd = vd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (gd = null), ft(r), n = n.stateNode, Ke && typeof Ke.onCommitFiberRoot == "function") try {
				Ke.onCommitFiberRoot(Ge, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = z.T, a = B.p, B.p = 2, z.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					z.T = n, B.p = a;
				}
			}
			if (i = Td, o = Ed, Ed = null, i !== null && (Td = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			bd & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Od ? Dd++ : (Dd = 0, Od = t) : (Dd = 0, Od = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Oa(t)));
	}
	function lf() {
		return wd !== null && (wd.skipTransition(), wd = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (_d !== 5) return !1;
		var e = vd, t = xd;
		xd = 0;
		var n = ft(bd), r = z.T, a = B.p;
		try {
			B.p = 32 > n ? 32 : n, z.T = null, n = Sd, Sd = null;
			var o = vd, s = bd;
			if (_d = 0, yd = vd = null, bd = 0, qu & 6) throw Error(i(331));
			var c = qu;
			if (qu |= 4, Hu(o.current), Pu(o, o.current, s, n), qu = c, Ef(0, !1), Ke && typeof Ke.onPostCommitFiberRoot == "function") try {
				Ke.onPostCommitFiberRoot(Ge, o);
			} catch {}
			return !0;
		} finally {
			B.p = a, z.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Li(n, t), t = xc(e.stateNode, t, 2), e = po(e, t, 2), e !== null && (st(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gd === null || !gd.has(r))) {
					e = Li(n, e), n = Sc(2), r = po(t, n, 2), r !== null && (Cc(n, r, t, e), st(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ku();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (td = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ju === e && (Xu & n) === n && (rd === 4 || rd === 3 && (Xu & 62914560) === Xu && 300 > Le() - fd ? qu & 2 ? od |= n : zd(e, 0) : od |= n, cd === Xu && (cd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = at()), e = Si(e, t), e !== null && (st(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Ne(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Je(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = Xu, a = tt(r, r === Ju ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || nt(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = Le(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		_d !== 0 && _d !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Je(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = it(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Ju, n = Xu, n = tt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Pe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || nt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Pe(r), ft(n)) {
				case 2:
				case 8:
					n = Be;
					break;
				case 32:
					n = Ve;
					break;
				case 268435456:
					n = H;
					break;
				default: n = Ve;
			}
			return r = Af.bind(null, e), n = Ne(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Pe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (_d !== 0 && _d !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = Xu;
		return r = tt(e, e === Ju ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Nd(e, r, t), kf(e, Le()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Nd(e, t, !0);
	}
	function Mf() {
		bp(function() {
			qu & 6 ? Ne(ze, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Pa;
			e === 0 && (e = Qe, Qe <<= 1, !(Qe & 261888) && (Qe = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fn(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Pf((i[_t] || null).action), o = r.submitter;
			o && (t = (t = o[_t] || null) ? Pf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Pn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								qs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), qs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var If = 0; If < li.length; If++) {
		var Lf = li[If];
		ui(Lf.toLowerCase(), "on" + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	ui(ti, "onAnimationEnd"), ui(ni, "onAnimationIteration"), ui(ri, "onAnimationStart"), ui("dblclick", "onDoubleClick"), ui("focusin", "onFocus"), ui("focusout", "onBlur"), ui(ii, "onTransitionRun"), ui(ai, "onTransitionStart"), ui(oi, "onTransitionCancel"), ui(si, "onTransitionEnd"), Ft("onMouseEnter", ["mouseout", "mouseover"]), Ft("onMouseLeave", ["mouseout", "mouseover"]), Ft("onPointerEnter", ["pointerout", "pointerover"]), Ft("onPointerLeave", ["pointerout", "pointerover"]), Pt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Pt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Pt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Pt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Rf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), zf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rf));
	function Bf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						hi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						hi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[yt];
		n === void 0 && (n = t[yt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, Mt.forEach(function(t) {
				t !== "selectionchange" && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Cn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Et(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		bn(function() {
			var r = a, i = hn(n), s = [];
			e: {
				var c = ci.get(e);
				if (c !== void 0) {
					var l = Pn, u = e;
					switch (e) {
						case "keypress": if (kn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Qn;
							break;
						case "focusin":
							u = "focus", l = Un;
							break;
						case "focusout":
							u = "blur", l = Un;
							break;
						case "beforeblur":
						case "afterblur":
							l = Un;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Vn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Hn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = tr;
							break;
						case ti:
						case ni:
						case ri:
							l = Wn;
							break;
						case si:
							l = nr;
							break;
						case "scroll":
						case "scrollend":
							l = In;
							break;
						case "wheel":
							l = rr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Gn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = $n;
							break;
						case "submit":
							l = er;
							break;
						case "toggle":
						case "beforetoggle": l = ir;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = xn(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== mn && (u = n.relatedTarget || n.fromElement) && (Et(u) || u[vt])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Et(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Vn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = $n, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Ot(c), h = l == null ? u : Ot(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Et(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Ot(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = wr;
					else if (vr(c)) {
						if (Tr) _ = Pr;
						else {
							_ = Mr;
							var v = jr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ln(r.elementType) && (_ = wr) : _ = Nr;
					if (_ &&= _(e, r)) {
						yr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Ot(r) : window, e) {
					case "focusin":
						(vr(v) || v.contentEditable === "true") && (Gr = v, Kr = r, qr = null);
						break;
					case "focusout":
						qr = Kr = Gr = null;
						break;
					case "mousedown":
						Jr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Jr = !1, Yr(s, n, i);
						break;
					case "selectionchange": if (Wr) break;
					case "keydown":
					case "keyup": Yr(s, n, i);
				}
				var y;
				if (or) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else mr ? fr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (lr && n.locale !== "ko" && (mr || b !== "onCompositionStart" ? b === "onCompositionEnd" && mr && (y = On()) : (Tn = i, En = "value" in Tn ? Tn.value : Tn.textContent, mr = !0)), v = qf(r, b), 0 < v.length && (b = new Kn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = pr(n), y !== null && (b.data = y)))), (y = cr ? hr(e, n) : gr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new Kn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(s, e, r, n, i);
			}
			Bf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = xn(e, n), i != null && r.unshift(Kf(e, i, a)), i = xn(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = xn(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = xn(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || an(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && an(e, "" + r);
				else return;
				break;
			case "className":
				Ut(e, "class", r);
				break;
			case "tabIndex":
				Ut(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ut(e, n, r);
				break;
			case "style":
				cn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Ut(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = fn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = fn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = pn);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = fn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), Ht(e, "popover", r);
				break;
			case "xlinkActuate":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Wt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ht(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = un.get(n) || n, Ht(e, n, r);
			else return;
		}
		Bt = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				cn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") an(e, r);
				else if (typeof r == "number" || typeof r == "bigint") an(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = pn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Nt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[_t] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					Bt = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ht(e, n, r);
				}
				return;
		}
		Bt = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				$t(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && tn(e, !!r, n, !0) : tn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ep(e, t, s, c, n, null);
				}
				rn(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ep(e, t, l, r, n, null));
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Rf.length; r++) $(Rf[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (ln(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (Bt = !0), o = m;
							break;
						case "name":
							m !== f && (Bt = !0), a = m;
							break;
						case "checked":
							m !== f && (Bt = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (Bt = !0), d = m;
							break;
						case "value":
							m !== f && (Bt = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (Bt = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				Qt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (Bt = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (Bt = !0), c = o;
						break;
					case "multiple": o !== l && (Bt = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? tn(e, !!n, n ? [] : "", !1) : tn(e, !!n, t, !0)) : tn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (Bt = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (Bt = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				nn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ep(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (Bt = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ep(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (ln(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[gt] = r, n[_t] = t, np(n, e, t), At(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Ct] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Et(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = E(n, a, T), t === null ? t = !1 : (h(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = E(r, a, T), t === null ? t = !1 : (h(t, !0, w, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), Zp(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Tt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Ct]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), Tt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Tt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = B.d;
	B.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Ld();
		return e || t;
	}
	function Cm(e) {
		var t = Dt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ys(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = Zt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), At(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Zt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Zt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Zt(n.imageSizes) + "\"]")) : i += "[href=\"" + Zt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = D({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[wt] = !0, o.onload = o.onerror = function() {
					jt(o);
				}), At(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Zt(r) + "\"][href=\"" + Zt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = D({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), At(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = kt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = D({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					At(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), At(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), At(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = ye.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = kt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var o = kt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = kt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + Zt(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return D({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[wt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[wt] = !0, t.onload = t.onerror = jt.bind(null, t), np(t, "link", n), At(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + Zt(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Zt(n.href) + "\"]");
				if (r) return t.instance = r, At(r), r;
				var a = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), At(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, At(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), At(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, At(a), a) : (r = n, (a = vm.get(o)) && (r = D({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), At(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Ct] || a[gt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, At(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), At(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: te,
		Provider: null,
		Consumer: null,
		_currentValue: fe,
		_currentValue2: fe,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ot(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ot(0), this.hiddenUpdates = ot(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Di(3, null, null, t), e.current = a, a.stateNode = e, t = Da(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, lo(a), e;
	}
	function uh(e) {
		return e ? (e = Ti, e) : Ti;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = fo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = po(e, r, t), n !== null && (Md(n, e, t), mo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Si(e, 67108864);
			t !== null && Md(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = kd();
			t = dt(t);
			var n = Si(e, t);
			n !== null && Md(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = z.T;
		z.T = null;
		var a = B.p;
		try {
			B.p = 2, yh(e, t, n, r);
		} finally {
			B.p = a, z.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = z.T;
		z.T = null;
		var a = B.p;
		try {
			B.p = 8, yh(e, t, n, r);
		} finally {
			B.p = a, z.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Dt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = U(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Je(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(qu & 6) && (md = Le() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Si(a, 2), s !== null && Md(s, a, 2), Ld(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = hn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Et(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Re()) {
				case ze: return 2;
				case Be: return 8;
				case Ve:
				case He: return 32;
				case H: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Dt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Et(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, mt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, mt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				mn = r, n.target.dispatchEvent(r), mn = null;
			} else return t = Dt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Dt(n);
				a !== null && (e.splice(t, 3), t -= 3, qs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[_t] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[_t] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		dh(t.current, kd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Ld(), t[vt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = pt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	B.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: z,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Ge = Jh.inject(qh), Ke = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = gc, s = _c, c = vc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[vt] = t.current, Uf(e), new Wh(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ c(u()), v = g(), y = [
	{
		image: "42e68f1b9ad60b2e",
		href: "reel/DgAVK_Cy92m/",
		title: "Birthday cake with a portrait topper",
		reel: !0
	},
	{
		image: "b23af3e047e624a8",
		href: "reel/Df7k4r4hBD_/",
		title: "Pink fairy and butterfly birthday cake",
		reel: !0
	},
	{
		image: "faefc5a2c2866ee7",
		href: "reel/Df2WsdyJH3W/",
		title: "Blue racing car birthday cake",
		reel: !0
	},
	{
		image: "aeb5f8a89ad2b33c",
		href: "reel/DfxUhvyyid5/",
		title: "Three-tier jungle animal cake",
		reel: !0
	},
	{
		image: "14fde541c2eeb06c",
		href: "reel/Dfp0x_0St6V/",
		title: "White and purple wedding cake",
		reel: !0
	},
	{
		image: "latest-cake",
		href: "p/DgNqcU3SqCs/",
		title: "Yellow butterfly celebration cake",
		reel: !1
	},
	{
		image: "floral-cake",
		href: "p/DgJ4d2qJNgM/",
		title: "Blue sky cake with a little cow",
		reel: !1
	}
], b = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), x = (/* @__PURE__ */ o(((e, t) => {
	t.exports = b();
})))();
function S({ cake: e, index: t }) {
	return /* @__PURE__ */ (0, x.jsxs)("a", {
		className: "sticky-tile",
		href: "https://www.instagram.com/bake.byte_ongole/" + e.href,
		target: "_blank",
		rel: "noopener noreferrer",
		"aria-label": e.title + " on Instagram",
		children: [/* @__PURE__ */ (0, x.jsx)("img", {
			src: "/assets/images/gallery/" + e.image + "-enhanced.webp",
			alt: e.title,
			width: "640",
			height: "800",
			loading: "lazy"
		}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsxs)("em", { children: ["Plate ", String(t + 1).padStart(2, "0")] }), /* @__PURE__ */ (0, x.jsx)("svg", {
			width: "14",
			height: "14",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M7 17 17 7M7 7h10v10" })
		})] })]
	});
}
var C = (0, _.forwardRef)((e, t) => /* @__PURE__ */ (0, x.jsxs)("div", {
	className: "sticky-gallery",
	ref: t,
	children: [
		/* @__PURE__ */ (0, x.jsxs)("div", {
			className: "gallery-column",
			children: [
				/* @__PURE__ */ (0, x.jsx)(S, {
					cake: y[0],
					index: 0
				}),
				/* @__PURE__ */ (0, x.jsx)(S, {
					cake: y[2],
					index: 2
				}),
				/* @__PURE__ */ (0, x.jsx)(S, {
					cake: y[5],
					index: 5
				})
			]
		}),
		/* @__PURE__ */ (0, x.jsxs)("div", {
			className: "gallery-column gallery-pinned",
			children: [/* @__PURE__ */ (0, x.jsx)(S, {
				cake: y[3],
				index: 3
			}), /* @__PURE__ */ (0, x.jsx)(S, {
				cake: y[4],
				index: 4
			})]
		}),
		/* @__PURE__ */ (0, x.jsxs)("div", {
			className: "gallery-column",
			children: [/* @__PURE__ */ (0, x.jsx)(S, {
				cake: y[1],
				index: 1
			}), /* @__PURE__ */ (0, x.jsx)(S, {
				cake: y[6],
				index: 6
			})]
		})
	]
}));
C.displayName = "StickyScroll";
// components/cake-inquiry.tsx
function w() {
	return /* @__PURE__ */ (0, x.jsx)("div", {
		className: "cake-studio cake-studio--direct",
		children: /* @__PURE__ */ (0, x.jsxs)("aside", {
			className: "studio-intro",
			"aria-labelledby": "order-intro-title",
			children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "badge",
					style: { alignSelf: "flex-start" },
					children: "Place order"
				}),
				/* @__PURE__ */ (0, x.jsx)("h2", {
					id: "order-intro-title",
					children: "Let’s make your cake personal."
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "studio-policies",
					children: [
						/* @__PURE__ */ (0, x.jsx)("p", { children: "Homemade, fully customized" }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "Place your order 24 hours prior." }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "Pick your own order" })
					]
				}),
				/* @__PURE__ */ (0, x.jsx)("a", {
					className: "btn btn-accent",
					href: "https://wa.me/918008823037",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "Place order"
				})
			]
		})
	});
}
// components/ui/morph-gallery.tsx
var T = "#version 300 es\nin vec2 a_uv;\nuniform vec4 u_from;\nuniform vec4 u_to;\nuniform vec2 u_view;\nuniform float u_progress;\nuniform vec2 u_lead;\nuniform float u_spread;\nout vec2 v_uv;\nout float v_t;\n\nfloat ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }\n\nvoid main() {\n  // 0 at the leading corner, 1 at the far one.\n  vec2 c = a_uv * 2.0 - 1.0;\n  float reach = abs(u_lead.x) + abs(u_lead.y);\n  float behind = reach > 0.0 ? clamp(0.5 - 0.5 * dot(u_lead, c) / reach, 0.0, 1.0) : 0.0;\n  float t = ease(clamp(u_progress * (1.0 + u_spread) - behind * u_spread, 0.0, 1.0));\n  vec2 a = u_from.xy + a_uv * u_from.zw;\n  vec2 b = u_to.xy + a_uv * u_to.zw;\n  vec2 p = mix(a, b, t);\n  vec2 clip = p / u_view * 2.0 - 1.0;\n  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);\n  v_uv = a_uv;\n  v_t = t;\n}", E = "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin float v_t;\nuniform sampler2D u_image;\nuniform vec2 u_imageSize;\nuniform vec4 u_from;\nuniform vec4 u_to;\nuniform float u_radius;\nuniform vec3 u_tint;\nuniform vec2 u_tintRange; // duotone at the start, at the end\nuniform float u_screen;\nout vec4 color;\n\n// object-fit: cover for a box of the given aspect ratio.\nvec2 cover(vec2 uv, float box) {\n  float image = u_imageSize.x / u_imageSize.y;\n  vec2 scale = image > box ? vec2(box / image, 1.0) : vec2(1.0, image / box);\n  return uv * scale + (1.0 - scale) * 0.5;\n}\n\nvoid main() {\n  vec2 size = mix(u_from.zw, u_to.zw, v_t);\n  // Rounded corners, measured in pixels of the plane's current size.\n  vec2 q = abs(v_uv - 0.5) * size - (size * 0.5 - u_radius);\n  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - u_radius;\n  float alpha = 1.0 - smoothstep(-0.75, 0.75, d);\n  if (alpha <= 0.0) discard;\n\n  float box = mix(u_from.z / u_from.w, u_to.z / u_to.w, v_t);\n  vec3 c = texture(u_image, cover(v_uv, box)).rgb;\n  float lum = dot(c, vec3(0.299, 0.587, 0.114));\n  // Shadows in the tint itself, highlights a pale wash of it: a bright duotone, not a dark one. Or, matching\n  // CSS grayscale() under a screened tint: tint + grey - tint * grey.\n  vec3 bright = mix(u_tint, mix(u_tint, vec3(1.0), 0.82), smoothstep(0.08, 0.9, lum));\n  vec3 screen = mix(u_tint, vec3(1.0), dot(c, vec3(0.2126, 0.7152, 0.0722)));\n  vec3 duo = u_screen > 0.5 ? screen : bright;\n  // Colour comes in late, once the plane is most of the way there.\n  float tinted = mix(u_tintRange.x, u_tintRange.y, smoothstep(0.62, 1.0, v_t));\n  color = vec4(mix(c, duo, tinted) * alpha, alpha);\n}", D = 40, O = 40, k = (e) => {
	let t = parseInt(e.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
};
function A(e) {
	let t = e.getContext("webgl2", {
		antialias: !0,
		alpha: !0,
		premultipliedAlpha: !0
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return t.shaderSource(r, n), t.compileShader(r), r;
	}, r = t.createProgram();
	if (t.attachShader(r, n(t.VERTEX_SHADER, T)), t.attachShader(r, n(t.FRAGMENT_SHADER, E)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS)) return null;
	t.useProgram(r);
	let i = [];
	for (let e = 0; e < D; e++) for (let t = 0; t < O; t++) {
		let [n, r, a, o] = [
			t / O,
			(t + 1) / O,
			e / D,
			(e + 1) / D
		];
		i.push(n, a, r, a, n, o, n, o, r, a, r, o);
	}
	t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array(i), t.STATIC_DRAW);
	let a = t.getAttribLocation(r, "a_uv");
	t.enableVertexAttribArray(a), t.vertexAttribPointer(a, 2, t.FLOAT, !1, 0, 0);
	let o = i.length / 2, s = (e) => t.getUniformLocation(r, e), c = {
		from: s("u_from"),
		to: s("u_to"),
		view: s("u_view"),
		progress: s("u_progress"),
		lead: s("u_lead"),
		spread: s("u_spread"),
		imageSize: s("u_imageSize"),
		radius: s("u_radius"),
		tint: s("u_tint"),
		tintRange: s("u_tintRange"),
		screen: s("u_screen")
	};
	t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA);
	let l = /* @__PURE__ */ new Map(), u = (e) => {
		let n = e instanceof HTMLVideoElement, r = n ? e.videoWidth : e.naturalWidth, i = n ? e.videoHeight : e.naturalHeight;
		if (!r || !i) return null;
		let a = l.get(e), o = !a;
		return a ? t.bindTexture(t.TEXTURE_2D, a) : (a = t.createTexture(), t.bindTexture(t.TEXTURE_2D, a), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), l.set(e, a)), (o || n) && t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, e), {
			w: r,
			h: i
		};
	}, d = {
		w: 1,
		h: 1
	};
	return {
		resize(n, r) {
			let i = Math.min(window.devicePixelRatio || 1, 2);
			e.width = Math.max(1, Math.round(n * i)), e.height = Math.max(1, Math.round(r * i)), d = {
				w: n,
				h: r
			}, t.viewport(0, 0, e.width, e.height);
		},
		clear() {
			t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT);
		},
		draw(e, n, r, i, a = {}) {
			let s = u(e);
			if (!s) return;
			let { lead: l = [1, -1], spread: f = .55, radius: p = 10, tint: m = "#3a3df0", tintAtStart: h = 1, tintAtEnd: g = 0, duotone: _ = "bright" } = a;
			t.uniform4f(c.from, n.x, n.y, n.w, n.h), t.uniform4f(c.to, r.x, r.y, r.w, r.h), t.uniform2f(c.view, d.w, d.h), t.uniform1f(c.progress, i), t.uniform2f(c.lead, l[0], l[1]), t.uniform1f(c.spread, f), t.uniform2f(c.imageSize, s.w, s.h), t.uniform1f(c.radius, p), t.uniform3f(c.tint, ...k(m)), t.uniform2f(c.tintRange, h, g), t.uniform1f(c.screen, +(_ === "screen")), t.drawArrays(t.TRIANGLES, 0, o);
		},
		dispose() {
			l.forEach((e) => t.deleteTexture(e)), l.clear(), t.deleteProgram(r);
		}
	};
}
function j(e) {
	let t = new Image();
	return t.crossOrigin = "anonymous", t.decoding = "async", t.src = e, t;
}
var M = (e) => Math.min(1, Math.max(0, e)), ee = (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, N = (e) => {
	let t = e.getBoundingClientRect();
	return {
		x: t.left,
		y: t.top,
		w: t.width,
		h: t.height
	};
}, te = (e) => [e.x + e.w / 2 < window.innerWidth / 2 ? 1 : -1, e.y + e.h / 2 < window.innerHeight / 2 ? 1 : -1];
function P({ items: e, tint: t = "#000000", duration: n = 1.1, spread: r = .6, className: i = "" }) {
	let a = (0, _.useRef)(null), o = (0, _.useRef)(null), s = (0, _.useRef)(null), c = (0, _.useRef)(null), l = (0, _.useRef)(null), u = (0, _.useRef)(/* @__PURE__ */ new Map()), d = (0, _.useRef)({
		mode: "closed",
		index: 0,
		opened: 0,
		next: 0,
		dir: 1,
		queued: 0,
		p: 0,
		from: 0,
		target: 0,
		start: 0,
		scroll: [0, 0]
	}), [f, p] = (0, _.useState)(!1), [m, h] = (0, _.useState)(0), [g, v] = (0, _.useState)(!1), [y, b] = (0, _.useState)(!0), S = (0, _.useRef)({
		duration: n,
		spread: r,
		tint: t
	});
	(0, _.useEffect)(() => {
		S.current = {
			duration: n,
			spread: r,
			tint: t
		};
	}), (0, _.useEffect)(() => {
		let t = A(a.current);
		l.current = t, t || b(!1);
		let n = () => t?.resize(window.innerWidth, window.innerHeight);
		n(), window.addEventListener("resize", n);
		for (let t of e) u.current.has(t.src) || u.current.set(t.src, j(t.src));
		return () => {
			window.removeEventListener("resize", n), t?.dispose(), l.current = null;
		};
	}, [e]);
	let C = (0, _.useCallback)((e) => o.current?.querySelectorAll("[data-thumb]")[e] ?? null, []), w = (0, _.useCallback)((t) => {
		let n = u.current.get(e[t].src), r = window.innerWidth, i = window.innerHeight, a = n?.naturalWidth ? n.naturalWidth / n.naturalHeight : .8, o = Math.min(r - Math.max(32, r * .12), (i - Math.max(136, i * .24)) * a), s = o / a;
		return {
			x: (r - o) / 2,
			y: (i - s) / 2 - i * .03,
			w: o,
			h: s
		};
	}, [e]), T = (e) => {
		let t = d.current;
		t.mode === "closed" && (Object.assign(t, {
			mode: "opening",
			index: e,
			opened: e,
			queued: 0,
			from: 0,
			target: 1,
			start: -1
		}), h(e), p(!0));
	}, E = (0, _.useCallback)((t) => {
		let n = d.current;
		if ((n.mode === "sliding" || n.mode === "opening") && (n.queued = t), n.mode !== "open") return;
		let r = (n.index + t + e.length) % e.length;
		Object.assign(n, {
			mode: "sliding",
			next: r,
			dir: t,
			start: -1
		}), h(r);
	}, [e.length]), D = (0, _.useCallback)(() => {
		let e = d.current;
		if (e.mode === "sliding") e.index = e.next;
		else if (e.mode !== "open" && e.mode !== "opening") return;
		C(e.opened)?.style.setProperty("visibility", "");
		let t = C(e.index);
		t?.style.setProperty("visibility", "hidden"), e.opened = e.index;
		let n = window.scrollY, r = n;
		if (t) {
			let e = t.getBoundingClientRect(), i = Math.min(48, window.innerHeight * .06);
			e.top < i ? r = n + e.top - i : e.bottom > window.innerHeight - i && (r = n + Math.min(e.bottom - window.innerHeight + i, e.top - i)), r = Math.max(0, Math.min(r, document.documentElement.scrollHeight - window.innerHeight));
		}
		Object.assign(e, {
			mode: "closing",
			queued: 0,
			from: e.p,
			target: 0,
			start: -1,
			scroll: [n, r]
		}), v(!1);
	}, [C]);
	(0, _.useEffect)(() => {
		if (!f) return;
		let t = matchMedia("(prefers-reduced-motion: reduce)").matches, n = d.current;
		C(n.index)?.style.setProperty("visibility", "hidden");
		let r = document.documentElement;
		r.style.paddingRight = `${window.innerWidth - r.clientWidth}px`, r.style.overflow = "hidden";
		let i = () => {
			r.style.overflow = "", r.style.paddingRight = "";
		}, a = 0, o = "", s = (t) => u.current.get(e[t].src), m = (e) => {
			a = requestAnimationFrame(m);
			let r = l.current, { duration: u, spread: d, tint: f } = S.current;
			if (n.start < 0 && (n.start = e), n.mode === "opening" || n.mode === "closing") {
				let l = t ? 1 : M((e - n.start) / (u * 1e3));
				n.p = n.from + (n.target - n.from) * l, n.mode === "closing" && n.scroll[0] !== n.scroll[1] && window.scrollTo(0, n.scroll[0] + (n.scroll[1] - n.scroll[0]) * ee(M(l / .66)));
				let m = C(n.index), h = m ? N(m) : w(n.index);
				if (c.current && (c.current.style.opacity = String(ee(M(n.p / .8)))), r?.clear(), r?.draw(s(n.index), h, w(n.index), n.p, {
					tint: f,
					lead: te(h),
					spread: d,
					radius: 6,
					tintAtStart: 0,
					tintAtEnd: 0,
					duotone: "screen"
				}), o = "", l < 1) return;
				if (n.mode === "opening") {
					n.mode = "open", v(!0);
					let e = n.queued;
					n.queued = 0, e && E(e);
					return;
				}
				r?.clear(), m && (m.style.visibility = ""), i(), n.mode = "closed", cancelAnimationFrame(a), p(!1), m?.querySelector("button")?.focus({ preventScroll: !0 });
				return;
			}
			if (n.mode === "sliding") {
				let i = t ? 1 : M((e - n.start) / (u * 750)), a = window.innerWidth, c = (e, t) => ({
					...e,
					x: t > 0 ? a + 24 : -e.w - 24
				}), l = w(n.index), p = w(n.next), m = {
					tint: f,
					lead: [-n.dir, 0],
					spread: d * .4,
					radius: 6,
					duotone: "screen"
				};
				if (r?.clear(), r?.draw(s(n.index), l, c(l, -n.dir), i, {
					...m,
					tintAtStart: 0,
					tintAtEnd: 0
				}), r?.draw(s(n.next), c(p, n.dir), p, i, {
					...m,
					tintAtStart: 0,
					tintAtEnd: 0
				}), o = "", i < 1) return;
				n.index = n.next, n.mode = "open";
				let h = n.queued;
				n.queued = 0, h && E(h);
				return;
			}
			let h = `${n.index}|${window.innerWidth}x${window.innerHeight}|${f}`;
			if (r && h !== o) {
				let e = w(n.index);
				r.clear(), r.draw(s(n.index), e, e, 1, {
					tint: f,
					radius: 6,
					tintAtStart: 0,
					tintAtEnd: 0
				}), s(n.index).complete && s(n.index).naturalWidth && (o = h);
			}
		};
		return a = requestAnimationFrame(m), () => {
			cancelAnimationFrame(a), i();
		};
	}, [
		f,
		e,
		w,
		C,
		E
	]), (0, _.useEffect)(() => {
		if (!f) return;
		s.current?.focus({ preventScroll: !0 });
		let e = (e) => {
			if (e.key === "Escape") D();
			else if (e.key === "ArrowRight") E(1);
			else if (e.key === "ArrowLeft") E(-1);
			else if (e.key === "Tab") {
				let t = Array.from(s.current?.closest("[role=\"dialog\"]")?.querySelectorAll("button:not([tabindex=\"-1\"])") ?? []), n = t.indexOf(document.activeElement);
				e.preventDefault(), t[(n + (e.shiftKey ? -1 : 1) + t.length) % t.length]?.focus();
			}
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		f,
		D,
		E
	]);
	let O = (0, _.useRef)({
		x: 0,
		y: 0,
		used: !1
	}), k = (e) => Object.assign(O.current, {
		x: e.clientX,
		y: e.clientY,
		used: !1
	}), P = (e) => {
		let t = e.clientX - O.current.x, n = e.clientY - O.current.y;
		Math.abs(t) > 40 && Math.abs(t) > Math.abs(n) * 1.2 && (O.current.used = !0, E(t < 0 ? 1 : -1));
	}, ne = () => {
		O.current.used ? O.current.used = !1 : D();
	}, re = e[m], F = "ease-[cubic-bezier(0.19,1,0.22,1)]", ie = `bg-[#0c0c10] text-white transition-[scale,background-color,opacity] duration-500 ${F} hover:bg-[#34343b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0c10]`;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: i,
		style: { "--tint": t },
		children: [
			/* @__PURE__ */ (0, x.jsx)("ul", {
				ref: o,
				className: "grid grid-cols-2 gap-[clamp(0.5rem,1.4vw,1.25rem)] md:grid-cols-3 lg:grid-cols-4",
				children: e.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("li", {
					"data-thumb": !0,
					className: "group relative aspect-[4/5] overflow-hidden rounded-[6px] bg-black/5",
					children: [
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => T(t),
							"aria-label": `Open ${e.title ?? e.alt}`,
							className: "absolute inset-0 z-10 cursor-zoom-in rounded-[6px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c0c10]"
						}),
						/* @__PURE__ */ (0, x.jsx)("img", {
							src: e.src,
							alt: e.alt,
							loading: "lazy",
							decoding: "async",
							className: `size-full object-cover transition-transform duration-700 ${F} group-hover:scale-[1.03]`
						}),
						e.title && /* @__PURE__ */ (0, x.jsx)("span", {
							className: "pointer-events-none absolute bottom-3 left-3 text-[13px] font-medium text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100",
							children: e.title
						})
					]
				}, e.src))
			}),
			/* @__PURE__ */ (0, x.jsx)("canvas", {
				ref: a,
				"aria-hidden": "true",
				className: `pointer-events-none fixed inset-0 z-[2001] size-full ${f ? "" : "invisible"}`
			}),
			f && /* @__PURE__ */ (0, x.jsxs)("div", {
				role: "dialog",
				"data-lenis-prevent": !0,
				"aria-modal": "true",
				"aria-roledescription": "carousel",
				"aria-label": re.title ?? re.alt,
				className: "fixed inset-0 z-[2000] touch-none",
				onPointerDown: k,
				onPointerUp: P,
				children: [
					/* @__PURE__ */ (0, x.jsx)("style", { children: "@keyframes mg-in { from { opacity: 0; transform: translateY(8px); } } .mg-in { animation: mg-in 0.7s cubic-bezier(0.19, 1, 0.22, 1) both; } @media (prefers-reduced-motion: reduce) { .mg-in { animation: none; } }" }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						ref: c,
						type: "button",
						"aria-label": "Close",
						tabIndex: -1,
						onClick: ne,
						className: "absolute inset-0 cursor-zoom-out bg-[#f4f3f0]/92 backdrop-blur-md",
						style: { opacity: 0 }
					}),
					!y && /* @__PURE__ */ (0, x.jsx)("img", {
						src: re.src,
						alt: re.alt,
						className: "pointer-events-none absolute inset-x-[6vw] top-[6vh] bottom-[18vh] m-auto max-h-[76vh] rounded-[6px] object-contain"
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: `pointer-events-none absolute inset-x-[6vw] bottom-[3vh] z-[2002] flex items-end justify-between gap-6 text-[#0c0c10] transition-[opacity,translate] duration-500 ${F} ${g ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`,
						children: [/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "mg-in min-w-0",
							style: { animationDelay: "0.15s" },
							children: [re.title && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "truncate text-[clamp(1.25rem,2.4vw,2rem)] leading-tight font-medium tracking-[-0.02em]",
								children: re.title
							}), re.caption && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "mt-1 truncate text-[14px] opacity-60",
								children: re.caption
							})]
						}, m), e.length > 1 && /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "pointer-events-auto flex shrink-0 items-center gap-2.5",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("p", {
									"aria-live": "polite",
									className: "mr-2 text-[14px] tabular-nums opacity-60",
									children: [
										/* @__PURE__ */ (0, x.jsx)("span", {
											className: "sr-only",
											children: "Photo "
										}),
										m + 1,
										/* @__PURE__ */ (0, x.jsx)("span", {
											"aria-hidden": "true",
											children: " / "
										}),
										/* @__PURE__ */ (0, x.jsx)("span", {
											className: "sr-only",
											children: " of "
										}),
										e.length
									]
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									onClick: () => E(-1),
									"aria-label": "Previous photo",
									className: `grid size-11 place-items-center rounded-full active:scale-95 ${ie}`,
									children: /* @__PURE__ */ (0, x.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										className: "size-4",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M19 12H5M11 6l-6 6 6 6" })
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									onClick: () => E(1),
									"aria-label": "Next photo",
									className: `grid size-11 place-items-center rounded-full active:scale-95 ${ie}`,
									children: /* @__PURE__ */ (0, x.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										className: "size-4",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M5 12h14M13 6l6 6-6 6" })
									})
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						ref: s,
						type: "button",
						onClick: D,
						className: `absolute top-[3vh] right-[4vw] z-[2002] h-10 rounded-full px-4 text-[14px] font-medium ${ie} ${g ? "opacity-100" : "pointer-events-none opacity-0"}`,
						children: "Close"
					})
				]
			})
		]
	});
}
// src/cake-collections.json
var ne = /*#__PURE__*/ JSON.parse("[{\"id\":\"bday-cakes\",\"name\":\"bday cakes\",\"items\":[{\"src\":\"/assets/images/collections/bday-cakes/wine-glass-38th-birthday.jpeg\",\"title\":\"Wine glass and pink rose 38th birthday cake\",\"alt\":\"Wine glass and pink rose 38th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/gold-white-rose-13th-birthday.jpeg\",\"title\":\"White and chocolate 13th birthday cake with gold leaves and roses\",\"alt\":\"White and chocolate 13th birthday cake with gold leaves and roses\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/bumblebee-transformers-birthday.jpeg\",\"title\":\"Bumblebee Transformers birthday cake with city skyline\",\"alt\":\"Bumblebee Transformers birthday cake with city skyline\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/lavender-princess-first-birthday.jpeg\",\"title\":\"Lavender princess and butterfly first birthday cake\",\"alt\":\"Lavender princess and butterfly first birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/winnie-pooh-honey-birthday.jpeg\",\"title\":\"Winnie the Pooh and Tigger honey drip birthday cake\",\"alt\":\"Winnie the Pooh and Tigger honey drip birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/pink-fairy-butterfly-birthday.jpeg\",\"title\":\"Pink fairy and butterfly birthday cake with gold accents\",\"alt\":\"Pink fairy and butterfly birthday cake with gold accents\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/blue-teddy-first-birthday.jpeg\",\"title\":\"Blue first birthday cake with crowned teddy bear and balloons\",\"alt\":\"Blue first birthday cake with crowned teddy bear and balloons\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/naruto-anime-birthday.jpeg\",\"title\":\"Naruto anime birthday cake with orange and black decorations\",\"alt\":\"Naruto anime birthday cake with orange and black decorations\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/white-gold-35th-birthday.jpeg\",\"title\":\"White and gold textured 35th birthday cake\",\"alt\":\"White and gold textured 35th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/46.jpg\",\"title\":\"Twin rainbow unicorn & bear birthday cake\",\"alt\":\"Twin rainbow unicorn & bear birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/45.jpg\",\"title\":\"Minimalist cartoon bento birthday cake\",\"alt\":\"Minimalist cartoon bento birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/44.jpg\",\"title\":\"Three-tier pink & purple fairy garden birthday cake\",\"alt\":\"Three-tier pink & purple fairy garden birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/43.jpg\",\"title\":\"Chocolate drip suit & watch 47th birthday cake\",\"alt\":\"Chocolate drip suit & watch 47th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/42.jpg\",\"title\":\"Two-tier lavender fairy 1st birthday cake\",\"alt\":\"Two-tier lavender fairy 1st birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/41.jpg\",\"title\":\"Blue & white photo-topper birthday cake\",\"alt\":\"Blue & white photo-topper birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/40.jpg\",\"title\":\"Ivory, bronze & white rose 13th birthday cake\",\"alt\":\"Ivory, bronze & white rose 13th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/39.jpg\",\"title\":\"Pink & lavender butterfly doll birthday cake\",\"alt\":\"Pink & lavender butterfly doll birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/38.jpg\",\"title\":\"Transformers Bumblebee cityscape birthday cake\",\"alt\":\"Transformers Bumblebee cityscape birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/37.jpg\",\"title\":\"Winnie the Pooh & Tigger honey-pot birthday cake\",\"alt\":\"Winnie the Pooh & Tigger honey-pot birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/01.jpeg\",\"title\":\"bday cakes · 01\",\"alt\":\"bday cakes custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/02.jpeg\",\"title\":\"bday cakes · 02\",\"alt\":\"bday cakes custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/03.jpeg\",\"title\":\"bday cakes · 03\",\"alt\":\"bday cakes custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/04.jpeg\",\"title\":\"bday cakes · 04\",\"alt\":\"bday cakes custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/05.jpeg\",\"title\":\"bday cakes · 05\",\"alt\":\"bday cakes custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/06.jpeg\",\"title\":\"bday cakes · 06\",\"alt\":\"bday cakes custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/07.jpeg\",\"title\":\"bday cakes · 07\",\"alt\":\"bday cakes custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/08.jpeg\",\"title\":\"bday cakes · 08\",\"alt\":\"bday cakes custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/09.jpeg\",\"title\":\"bday cakes · 09\",\"alt\":\"bday cakes custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/10.jpeg\",\"title\":\"bday cakes · 10\",\"alt\":\"bday cakes custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/11.jpeg\",\"title\":\"bday cakes · 11\",\"alt\":\"bday cakes custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/12.jpeg\",\"title\":\"bday cakes · 12\",\"alt\":\"bday cakes custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/13.jpeg\",\"title\":\"bday cakes · 13\",\"alt\":\"bday cakes custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/14.jpeg\",\"title\":\"bday cakes · 14\",\"alt\":\"bday cakes custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/15.jpeg\",\"title\":\"bday cakes · 15\",\"alt\":\"bday cakes custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/16.jpeg\",\"title\":\"bday cakes · 16\",\"alt\":\"bday cakes custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/17.jpeg\",\"title\":\"bday cakes · 17\",\"alt\":\"bday cakes custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/18.jpeg\",\"title\":\"bday cakes · 18\",\"alt\":\"bday cakes custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/19.jpeg\",\"title\":\"bday cakes · 19\",\"alt\":\"bday cakes custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/20.jpeg\",\"title\":\"bday cakes · 20\",\"alt\":\"bday cakes custom cake design 20\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/21.jpeg\",\"title\":\"bday cakes · 21\",\"alt\":\"bday cakes custom cake design 21\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/22.jpeg\",\"title\":\"bday cakes · 22\",\"alt\":\"bday cakes custom cake design 22\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/23.jpeg\",\"title\":\"bday cakes · 23\",\"alt\":\"bday cakes custom cake design 23\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/24.jpeg\",\"title\":\"bday cakes · 24\",\"alt\":\"bday cakes custom cake design 24\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/25.jpeg\",\"title\":\"bday cakes · 25\",\"alt\":\"bday cakes custom cake design 25\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/26.jpeg\",\"title\":\"bday cakes · 26\",\"alt\":\"bday cakes custom cake design 26\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/27.jpeg\",\"title\":\"bday cakes · 27\",\"alt\":\"bday cakes custom cake design 27\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/28.jpeg\",\"title\":\"bday cakes · 28\",\"alt\":\"bday cakes custom cake design 28\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/29.jpeg\",\"title\":\"bday cakes · 29\",\"alt\":\"bday cakes custom cake design 29\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/30.jpeg\",\"title\":\"bday cakes · 30\",\"alt\":\"bday cakes custom cake design 30\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/31.jpeg\",\"title\":\"bday cakes · 31\",\"alt\":\"bday cakes custom cake design 31\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/32.jpeg\",\"title\":\"bday cakes · 32\",\"alt\":\"bday cakes custom cake design 32\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/33.jpeg\",\"title\":\"bday cakes · 33\",\"alt\":\"bday cakes custom cake design 33\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/34.jpeg\",\"title\":\"bday cakes · 34\",\"alt\":\"bday cakes custom cake design 34\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/35.jpeg\",\"title\":\"bday cakes · 35\",\"alt\":\"bday cakes custom cake design 35\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/36.jpeg\",\"title\":\"bday cakes · 36\",\"alt\":\"bday cakes custom cake design 36\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"baby-shower\",\"name\":\"baby shower\",\"items\":[{\"src\":\"/assets/images/collections/baby-shower/teddy-bear-gender-reveal.jpeg\",\"title\":\"Teddy bear boy or girl baby shower cake with matching cupcakes\",\"alt\":\"Teddy bear boy or girl baby shower cake with matching cupcakes\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/04.jpg\",\"title\":\"Baby cradle naming ceremony celebration cake\",\"alt\":\"Baby cradle naming ceremony celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/01.jpeg\",\"title\":\"baby shower · 01\",\"alt\":\"baby shower custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/02.jpeg\",\"title\":\"baby shower · 02\",\"alt\":\"baby shower custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/03.jpeg\",\"title\":\"baby shower · 03\",\"alt\":\"baby shower custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"special-cakes\",\"name\":\"special cakes\",\"items\":[{\"src\":\"/assets/images/collections/special-cakes/romantic-anniversary.jpeg\",\"title\":\"White anniversary cake with couple topper and red rose\",\"alt\":\"White anniversary cake with couple topper and red rose\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/pink-couple-message.jpeg\",\"title\":\"Pink and white couple cake with message toppers\",\"alt\":\"Pink and white couple cake with message toppers\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/purple-floral-couple.jpeg\",\"title\":\"Two-tier purple floral couple celebration cake\",\"alt\":\"Two-tier purple floral couple celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/family-love-heart.jpeg\",\"title\":\"Heart-covered family celebration cake with fondant figures\",\"alt\":\"Heart-covered family celebration cake with fondant figures\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/23.jpg\",\"title\":\"KitKat hazelnut brownie tower cake\",\"alt\":\"KitKat hazelnut brownie tower cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/22.jpg\",\"title\":\"Merry Christmas piped tree celebration cake\",\"alt\":\"Merry Christmas piped tree celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/21.jpg\",\"title\":\"Chocolate drip shop opening congratulations cake\",\"alt\":\"Chocolate drip shop opening congratulations cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/01.jpeg\",\"title\":\"special cakes · 01\",\"alt\":\"special cakes custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/02.jpeg\",\"title\":\"special cakes · 02\",\"alt\":\"special cakes custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/03.jpeg\",\"title\":\"special cakes · 03\",\"alt\":\"special cakes custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/04.jpeg\",\"title\":\"special cakes · 04\",\"alt\":\"special cakes custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/05.jpeg\",\"title\":\"special cakes · 05\",\"alt\":\"special cakes custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/06.jpeg\",\"title\":\"special cakes · 06\",\"alt\":\"special cakes custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/07.jpeg\",\"title\":\"special cakes · 07\",\"alt\":\"special cakes custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/08.jpeg\",\"title\":\"special cakes · 08\",\"alt\":\"special cakes custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/09.jpeg\",\"title\":\"special cakes · 09\",\"alt\":\"special cakes custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/10.jpeg\",\"title\":\"special cakes · 10\",\"alt\":\"special cakes custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/11.jpeg\",\"title\":\"special cakes · 11\",\"alt\":\"special cakes custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/12.jpeg\",\"title\":\"special cakes · 12\",\"alt\":\"special cakes custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/13.jpeg\",\"title\":\"special cakes · 13\",\"alt\":\"special cakes custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/14.jpeg\",\"title\":\"special cakes · 14\",\"alt\":\"special cakes custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/15.jpeg\",\"title\":\"special cakes · 15\",\"alt\":\"special cakes custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/16.jpeg\",\"title\":\"special cakes · 16\",\"alt\":\"special cakes custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/17.jpeg\",\"title\":\"special cakes · 17\",\"alt\":\"special cakes custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/18.jpeg\",\"title\":\"special cakes · 18\",\"alt\":\"special cakes custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/19.jpeg\",\"title\":\"special cakes · 19\",\"alt\":\"special cakes custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/20.jpeg\",\"title\":\"special cakes · 20\",\"alt\":\"special cakes custom cake design 20\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"engagement\",\"name\":\"engagement\",\"items\":[{\"src\":\"/assets/images/collections/engagement/white-gold-floral-monogram.jpeg\",\"title\":\"Three-tier white and gold floral monogram cake\",\"alt\":\"Three-tier white and gold floral monogram cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/01.jpeg\",\"title\":\"engagement · 01\",\"alt\":\"engagement custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/02.jpeg\",\"title\":\"engagement · 02\",\"alt\":\"engagement custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/03.jpeg\",\"title\":\"engagement · 03\",\"alt\":\"engagement custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/04.jpeg\",\"title\":\"engagement · 04\",\"alt\":\"engagement custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/05.jpeg\",\"title\":\"engagement · 05\",\"alt\":\"engagement custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/06.jpeg\",\"title\":\"engagement · 06\",\"alt\":\"engagement custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/07.jpeg\",\"title\":\"engagement · 07\",\"alt\":\"engagement custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/08.jpeg\",\"title\":\"engagement · 08\",\"alt\":\"engagement custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/09.jpeg\",\"title\":\"engagement · 09\",\"alt\":\"engagement custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/10.jpeg\",\"title\":\"engagement · 10\",\"alt\":\"engagement custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/11.jpeg\",\"title\":\"engagement · 11\",\"alt\":\"engagement custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/12.jpeg\",\"title\":\"engagement · 12\",\"alt\":\"engagement custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/13.jpeg\",\"title\":\"engagement · 13\",\"alt\":\"engagement custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/14.jpeg\",\"title\":\"engagement · 14\",\"alt\":\"engagement custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/15.jpeg\",\"title\":\"engagement · 15\",\"alt\":\"engagement custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/16.jpeg\",\"title\":\"engagement · 16\",\"alt\":\"engagement custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/17.jpeg\",\"title\":\"engagement · 17\",\"alt\":\"engagement custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/18.jpeg\",\"title\":\"engagement · 18\",\"alt\":\"engagement custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/19.jpeg\",\"title\":\"engagement · 19\",\"alt\":\"engagement custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"bride-to-be\",\"name\":\"bride to be\",\"items\":[{\"src\":\"/assets/images/collections/bride-to-be/purple-gown-bride.jpeg\",\"title\":\"White bride-to-be cake with purple gown and pearl details\",\"alt\":\"White bride-to-be cake with purple gown and pearl details\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/01.jpeg\",\"title\":\"bride to be · 01\",\"alt\":\"bride to be custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/02.jpeg\",\"title\":\"bride to be · 02\",\"alt\":\"bride to be custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/03.jpeg\",\"title\":\"bride to be · 03\",\"alt\":\"bride to be custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/04.jpeg\",\"title\":\"bride to be · 04\",\"alt\":\"bride to be custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/05.jpeg\",\"title\":\"bride to be · 05\",\"alt\":\"bride to be custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]}]");
// components/cake-collections.tsx
function re() {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "cake-collections",
		children: [/* @__PURE__ */ (0, x.jsx)("nav", {
			className: "collection-nav",
			"aria-label": "Cake categories",
			children: ne.map((e) => /* @__PURE__ */ (0, x.jsx)("a", {
				href: `#${e.id}`,
				children: e.name
			}, e.id))
		}), ne.map((e) => /* @__PURE__ */ (0, x.jsxs)("section", {
			className: "cake-collection",
			id: e.id,
			"aria-labelledby": `${e.id}-title`,
			children: [/* @__PURE__ */ (0, x.jsx)("div", {
				className: "collection-heading",
				children: /* @__PURE__ */ (0, x.jsx)("h2", {
					id: `${e.id}-title`,
					children: e.name
				})
			}), /* @__PURE__ */ (0, x.jsx)(P, {
				items: e.items,
				tint: "#382116",
				duration: .85
			})]
		}, e.id))]
	});
}
// node_modules/clsx/dist/clsx.mjs
function F(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = F(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ie() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = F(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/tailwind-merge/dist/bundle-mjs.mjs
var I = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, ae = (e, t) => ({
	classGroupId: e,
	validator: t
}), oe = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), se = "-", ce = [], le = "arbitrary..", L = (e) => {
	let t = R(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return de(e);
			let n = e.split(se);
			return ue(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? I(i, t) : t : i || ce;
			}
			return n[e] || ce;
		}
	};
}, ue = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ue(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(se) : e.slice(t).join(se), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, de = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? le + r : void 0;
})(), R = (e) => {
	let { theme: t, classGroups: n } = e;
	return z(n, t);
}, z = (e, t) => {
	let n = oe();
	for (let r in e) B(e[r], n, r, t);
	return n;
}, B = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) fe(e[a], t, n, r);
}, fe = (e, t, n, r) => {
	typeof e == "string" ? pe(e, t, n) : typeof e == "function" ? me(e, t, n, r) : he(e, t, n, r);
}, pe = (e, t, n) => {
	let r = e === "" ? t : ge(t, e);
	r.classGroupId = n;
}, me = (e, t, n, r) => {
	_e(e) ? B(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(ae(n, e)));
}, he = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		B(o, ge(t, a), n, r);
	}
}, ge = (e, t) => {
	let n = e, r = t.split(se), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = oe(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, _e = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ve = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, V = "!", ye = ":", be = [], xe = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Se = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === ye) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (c === "/") {
					a = s;
					continue;
				}
			}
			if (c === "[") n++;
			else if (c === "]") n--;
			else if (c === "(") r++;
			else if (c === ")") r--;
			else if (c === "\\") s++;
			else if (c === "\"" || c === "'") for (; ++s < o;) {
				let t = e[s];
				if (t === "\\") s++;
				else if (t === c) break;
			}
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(V) ? (c = s.slice(0, -1), l = !0) : s.startsWith(V) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(V) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return xe(t, l, c, d);
	};
	if (t) {
		let e = t + ye, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : xe(be, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ce = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, we = (e) => ({
	cache: ve(e.cacheSize),
	parseClassName: Se(e),
	sortModifiers: Ce(e),
	postfixLookupClassGroupIds: Te(e),
	...L(e)
}), Te = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Ee = /\s+/, De = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Ee), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + V : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, Oe = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ke(n)) && (i && (i += " "), i += r);
	return i;
}, ke = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ke(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ae = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = we(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = De(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Oe(...e));
}, je = [], Me = (e) => {
	let t = (t) => t[e] || je;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, Ne = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Pe = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Fe = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ie = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Le = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Re = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, ze = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Be = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Ve = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, He = (e) => Fe.test(e), H = (e) => !!e && !Number.isNaN(Number(e)), Ue = (e) => !!e && Number.isInteger(Number(e)), We = (e) => e.endsWith("%") && H(e.slice(0, -1)), Ge = (e) => Ie.test(e), Ke = () => !0, qe = (e) => Le.test(e) && !Re.test(e), Je = (e) => ze.test(e) && !Re.test(e), Ye = () => !1, Xe = (e) => Be.test(e), Ze = (e) => Ve.test(e), Qe = (e) => !U(e) && !W(e), $e = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), et = (e) => _t(e, xt, Ye), U = (e) => Ne.test(e), tt = (e) => _t(e, St, qe), nt = (e) => _t(e, Ct, Je), rt = (e) => _t(e, wt, H), it = (e) => _t(e, Et, Ke), at = (e) => _t(e, Tt, Ye), ot = (e) => _t(e, yt, Ye), st = (e) => _t(e, bt, Ze), ct = (e) => _t(e, Dt, Xe), W = (e) => Pe.test(e), lt = (e) => vt(e, St), ut = (e) => vt(e, Ct, !0), dt = (e) => vt(e, Tt), ft = (e) => vt(e, yt), pt = (e) => vt(e, xt), mt = (e) => vt(e, bt), ht = (e) => vt(e, Dt, !0), gt = (e) => vt(e, Et, !0), _t = (e, t, n) => {
	let r = Ne.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, vt = (e, t, n = !1) => {
	let r = Pe.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, yt = (e) => e === "position" || e === "percentage", bt = (e) => e === "image" || e === "url", xt = (e) => e === "length" || e === "size" || e === "bg-size", St = (e) => e === "length", Ct = (e) => e !== "color", wt = (e) => e === "number", Tt = (e) => e === "family-name", Et = (e) => e === "number" || e === "weight", Dt = (e) => e === "shadow", Ot = /*#__PURE__*/ Ae(() => {
	let e = Me("color"), t = Me("font"), n = Me("text"), r = Me("font-weight"), i = Me("tracking"), a = Me("leading"), o = Me("breakpoint"), s = Me("container"), c = Me("spacing"), l = Me("radius"), u = Me("shadow"), d = Me("inset-shadow"), f = Me("text-shadow"), p = Me("drop-shadow"), m = Me("blur"), h = Me("perspective"), g = Me("aspect"), _ = Me("ease"), v = Me("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		W,
		U
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		W,
		U,
		c
	], T = () => [
		He,
		"full",
		"auto",
		...w()
	], E = () => [
		Ue,
		"none",
		"subgrid",
		W,
		U
	], D = () => [
		"auto",
		{ span: [
			"full",
			Ue,
			W,
			U
		] },
		Ue,
		W,
		U
	], O = () => [
		Ue,
		"auto",
		W,
		U
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		W,
		U
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], ee = () => [
		He,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		s,
		He,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		He,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		e,
		W,
		U
	], ne = () => [
		...b(),
		ft,
		ot,
		{ position: [W, U] }
	], re = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], F = () => [
		"auto",
		"cover",
		"contain",
		pt,
		et,
		{ size: [W, U] }
	], ie = () => [
		We,
		lt,
		tt
	], I = () => [
		"",
		"none",
		"full",
		l,
		W,
		U
	], ae = () => [
		"",
		H,
		lt,
		tt
	], oe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], se = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], ce = () => [
		H,
		We,
		ut,
		nt
	], le = () => [
		"",
		"none",
		m,
		W,
		U
	], L = () => [
		"none",
		H,
		W,
		U
	], ue = () => [
		"none",
		H,
		W,
		U
	], de = () => [
		H,
		W,
		U
	], R = () => [
		He,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Ge],
			breakpoint: [Ge],
			color: [Ke],
			container: [Ge],
			"drop-shadow": [Ge],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Qe],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Ge],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Ge],
			shadow: [Ge],
			spacing: ["px", H],
			text: [Ge],
			"text-shadow": [Ge],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				He,
				U,
				W,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				W,
				U
			] }],
			"container-named": [$e],
			columns: [{ columns: [
				H,
				"auto",
				U,
				W,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only"],
			"not-sr": ["not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Ue,
				"auto",
				W,
				U
			] }],
			basis: [{ basis: [
				He,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				H,
				He,
				"auto",
				"initial",
				"none",
				W,
				U
			] }],
			grow: [{ grow: [
				"",
				H,
				W,
				U
			] }],
			shrink: [{ shrink: [
				"",
				H,
				W,
				U
			] }],
			order: [{ order: [
				Ue,
				"first",
				"last",
				"none",
				W,
				U
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: ee() }],
			"inline-size": [{ inline: ["auto", ...N()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...N()] }],
			"max-inline-size": [{ "max-inline": ["none", ...N()] }],
			"block-size": [{ block: ["auto", ...te()] }],
			"min-block-size": [{ "min-block": ["auto", ...te()] }],
			"max-block-size": [{ "max-block": ["none", ...te()] }],
			w: [{ w: [
				s,
				"screen",
				...ee()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ee()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ee()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ee()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				lt,
				tt
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				gt,
				it
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				We,
				U
			] }],
			"font-family": [{ font: [
				dt,
				at,
				t
			] }],
			"font-features": [{ "font-features": [U] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				W,
				U
			] }],
			"line-clamp": [{ "line-clamp": [
				H,
				"none",
				W,
				U
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				W,
				U
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				W,
				U
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: P() }],
			"text-color": [{ text: P() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...oe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				H,
				"from-font",
				"auto",
				lt,
				ft,
				tt
			] }],
			"text-decoration-color": [{ decoration: P() }],
			"underline-offset": [{ "underline-offset": [
				H,
				"auto",
				W,
				U
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Ue,
				W,
				U
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				W,
				U
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				W,
				U
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: ne() }],
			"bg-repeat": [{ bg: re() }],
			"bg-size": [{ bg: F() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Ue,
						W,
						U
					],
					radial: [
						"",
						W,
						U
					],
					conic: [
						"",
						Ue,
						W,
						U
					]
				},
				mt,
				st
			] }],
			"bg-color": [{ bg: P() }],
			"gradient-from-pos": [{ from: ie() }],
			"gradient-via-pos": [{ via: ie() }],
			"gradient-to-pos": [{ to: ie() }],
			"gradient-from": [{ from: P() }],
			"gradient-via": [{ via: P() }],
			"gradient-to": [{ to: P() }],
			rounded: [{ rounded: I() }],
			"rounded-s": [{ "rounded-s": I() }],
			"rounded-e": [{ "rounded-e": I() }],
			"rounded-t": [{ "rounded-t": I() }],
			"rounded-r": [{ "rounded-r": I() }],
			"rounded-b": [{ "rounded-b": I() }],
			"rounded-l": [{ "rounded-l": I() }],
			"rounded-ss": [{ "rounded-ss": I() }],
			"rounded-se": [{ "rounded-se": I() }],
			"rounded-ee": [{ "rounded-ee": I() }],
			"rounded-es": [{ "rounded-es": I() }],
			"rounded-tl": [{ "rounded-tl": I() }],
			"rounded-tr": [{ "rounded-tr": I() }],
			"rounded-br": [{ "rounded-br": I() }],
			"rounded-bl": [{ "rounded-bl": I() }],
			"border-w": [{ border: ae() }],
			"border-w-x": [{ "border-x": ae() }],
			"border-w-y": [{ "border-y": ae() }],
			"border-w-s": [{ "border-s": ae() }],
			"border-w-e": [{ "border-e": ae() }],
			"border-w-bs": [{ "border-bs": ae() }],
			"border-w-be": [{ "border-be": ae() }],
			"border-w-t": [{ "border-t": ae() }],
			"border-w-r": [{ "border-r": ae() }],
			"border-w-b": [{ "border-b": ae() }],
			"border-w-l": [{ "border-l": ae() }],
			"divide-x": [{ "divide-x": ae() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ae() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...oe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...oe(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: P() }],
			"border-color-x": [{ "border-x": P() }],
			"border-color-y": [{ "border-y": P() }],
			"border-color-s": [{ "border-s": P() }],
			"border-color-e": [{ "border-e": P() }],
			"border-color-bs": [{ "border-bs": P() }],
			"border-color-be": [{ "border-be": P() }],
			"border-color-t": [{ "border-t": P() }],
			"border-color-r": [{ "border-r": P() }],
			"border-color-b": [{ "border-b": P() }],
			"border-color-l": [{ "border-l": P() }],
			"divide-color": [{ divide: P() }],
			"outline-style": [{ outline: [
				...oe(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				H,
				W,
				U
			] }],
			"outline-w": [{ outline: [
				"",
				H,
				lt,
				tt
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				ht,
				ct
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				ht,
				ct
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: ae() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [H, tt] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": ae() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				ht,
				ct
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				H,
				W,
				U
			] }],
			"mix-blend": [{ "mix-blend": [
				...se(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": se() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [H] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": ce() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": ce() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ce() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ce() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ce() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ce() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ce() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ce() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ce() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ce() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ce() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ce() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ce() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ce() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [W, U] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ce() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ce() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [H] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": ce() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ce() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": P() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: ne() }],
			"mask-repeat": [{ mask: re() }],
			"mask-size": [{ mask: F() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				W,
				U
			] }],
			filter: [{ filter: [
				"",
				"none",
				W,
				U
			] }],
			blur: [{ blur: le() }],
			brightness: [{ brightness: [
				H,
				W,
				U
			] }],
			contrast: [{ contrast: [
				H,
				W,
				U
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				ht,
				ct
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
			grayscale: [{ grayscale: [
				"",
				H,
				W,
				U
			] }],
			"hue-rotate": [{ "hue-rotate": [
				H,
				W,
				U
			] }],
			invert: [{ invert: [
				"",
				H,
				W,
				U
			] }],
			saturate: [{ saturate: [
				H,
				W,
				U
			] }],
			sepia: [{ sepia: [
				"",
				H,
				W,
				U
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				W,
				U
			] }],
			"backdrop-blur": [{ "backdrop-blur": le() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				H,
				W,
				U
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				H,
				W,
				U
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				H,
				W,
				U
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				H,
				W,
				U
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				H,
				W,
				U
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				H,
				W,
				U
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				H,
				W,
				U
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				H,
				W,
				U
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				W,
				U
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				H,
				"initial",
				W,
				U
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				W,
				U
			] }],
			delay: [{ delay: [
				H,
				W,
				U
			] }],
			animate: [{ animate: [
				"none",
				v,
				W,
				U
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				W,
				U
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: L() }],
			"rotate-x": [{ "rotate-x": L() }],
			"rotate-y": [{ "rotate-y": L() }],
			"rotate-z": [{ "rotate-z": L() }],
			scale: [{ scale: ue() }],
			"scale-x": [{ "scale-x": ue() }],
			"scale-y": [{ "scale-y": ue() }],
			"scale-z": [{ "scale-z": ue() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: de() }],
			"skew-x": [{ "skew-x": de() }],
			"skew-y": [{ "skew-y": de() }],
			transform: [{ transform: [
				W,
				U,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: R() }],
			"translate-x": [{ "translate-x": R() }],
			"translate-y": [{ "translate-y": R() }],
			"translate-z": [{ "translate-z": R() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Ue,
				W,
				U
			] }],
			accent: [{ accent: P() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: P() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				W,
				U
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": P() }],
			"scrollbar-track-color": [{ "scrollbar-track": P() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				W,
				U
			] }],
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				H,
				lt,
				tt,
				rt
			] }],
			stroke: [{ stroke: ["none", ...P()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			"place-content": ["align-content", "justify-content"],
			"place-items": ["align-items", "justify-items"],
			"place-self": ["align-self", "justify-self"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			sr: /* @__PURE__ */ "not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace".split("."),
			"not-sr": ["sr"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
			"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
			"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
			"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
			"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
			"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
			"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
			"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
// lib/utils.ts
function kt(...e) {
	return Ot(ie(e));
}
// components/ui/image-stream-hero.tsx
var At = {
	perspective: 30,
	cardWidth: 18,
	cardHeight: 25,
	cardRadius: .4,
	birthHeight: 2.6,
	exitHeight: 46,
	railBirth: -11,
	railExit: 44,
	fan: 3.3,
	turnBirth: 6,
	turnExit: 28,
	stops: 24
};
function jt(e, t, n) {
	let r = [];
	for (let t = 0; t <= n.stops; t++) {
		let i = t / n.stops, a = n.birthHeight / n.cardHeight * (n.exitHeight / n.birthHeight) ** +i, o = n.perspective * (1 - 1 / a), s = n.railExit - (n.railExit - n.railBirth) * (1 - i) ** n.fan, c = n.turnBirth + (n.turnExit - n.turnBirth) * i;
		r.push(`${(i * 100).toFixed(2)}%{transform:translate3d(${(e * s).toFixed(2)}cqw,0,${o.toFixed(2)}cqw) rotateY(${(-e * c).toFixed(2)}deg)}`);
	}
	return `@keyframes ${t}{${r.join("")}}`;
}
function Mt({ images: e, cards: t = 9, speed: n = 18, axis: r = 55, path: i, children: a, className: o, ...s }) {
	let c = _.useId().replace(/[^a-zA-Z0-9]/g, ""), l = `ish-r-${c}`, u = `ish-l-${c}`, d = `ish-c-${c}`, f = _.useMemo(() => ({
		...At,
		...i
	}), [i]), p = _.useMemo(() => `${jt(1, l, f)}${jt(-1, u, f)}@media(prefers-reduced-motion:reduce){.${d}{animation-play-state:paused}}`, [
		l,
		u,
		d,
		f
	]);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: kt("relative overflow-hidden", o),
		...s,
		style: {
			containerType: "inline-size",
			...s.style
		},
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: p }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0",
				style: {
					perspective: `${f.perspective}cqw`,
					perspectiveOrigin: `50% ${r}%`
				},
				children: /* @__PURE__ */ (0, x.jsx)("div", {
					className: "absolute inset-0",
					style: { transformStyle: "preserve-3d" },
					children: [l, u].map((i) => Array.from({ length: t }, (a, o) => {
						let s = e[o % Math.max(e.length, 1)];
						return /* @__PURE__ */ (0, x.jsx)("div", {
							className: kt(d, "absolute overflow-hidden shadow-md"),
							style: {
								left: "50%",
								top: `${r}%`,
								width: `${f.cardWidth}cqw`,
								height: `${f.cardHeight}cqw`,
								marginLeft: `${-f.cardWidth / 2}cqw`,
								marginTop: `${-f.cardHeight / 2}cqw`,
								borderRadius: `${f.cardRadius}cqw`,
								animation: `${i} ${n}s linear infinite`,
								animationDelay: `${-(o * n) / t}s`,
								backfaceVisibility: "hidden"
							},
							children: s ? /* @__PURE__ */ (0, x.jsx)("img", {
								src: s.src,
								alt: s.alt ?? "",
								loading: "lazy",
								decoding: "async",
								className: "h-full w-full object-cover",
								draggable: !1
							}) : null
						}, `${i}-${o}`);
					}))
				})
			}),
			a
		]
	});
}
// components/best-designs-stream.tsx
var Nt = [
	{
		src: "/assets/images/collections/bday-cakes/38.jpg",
		alt: "Transformers Bumblebee cityscape birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/39.jpg",
		alt: "Pink and lavender butterfly doll birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/41.jpg",
		alt: "Blue and white photo-topper birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/42.jpg",
		alt: "Two-tier lavender fairy first birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/43.jpg",
		alt: "Chocolate drip suit and watch 47th birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/45.jpg",
		alt: "Minimalist cartoon bento birthday cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/46.jpg",
		alt: "Twin rainbow unicorn and bear birthday cake"
	},
	{
		src: "/assets/images/collections/special-cakes/21.jpg",
		alt: "Chocolate drip shop opening cake"
	},
	{
		src: "/assets/images/collections/special-cakes/22.jpg",
		alt: "Merry Christmas piped tree cake"
	},
	{
		src: "/assets/images/collections/special-cakes/23.jpg",
		alt: "KitKat hazelnut brownie tower cake"
	},
	{
		src: "/assets/images/collections/baby-shower/04.jpg",
		alt: "Baby cradle naming ceremony cake"
	},
	{
		src: "/assets/images/collections/engagement/01.jpeg",
		alt: "Custom engagement celebration cake"
	},
	{
		src: "/assets/images/collections/bride-to-be/01.jpeg",
		alt: "Bride to be custom cake"
	},
	{
		src: "/assets/images/collections/engagement/05.jpeg",
		alt: "Tiered floral engagement cake"
	},
	{
		src: "/assets/images/collections/special-cakes/06.jpeg",
		alt: "Signature custom special cake"
	},
	{
		src: "/assets/images/collections/bday-cakes/12.jpeg",
		alt: "Custom birthday cake creation"
	}
];
function Pt() {
	let [e, t] = _.useState(() => typeof window < "u" && window.matchMedia("(max-width: 640px)").matches);
	_.useEffect(() => {
		let e = window.matchMedia("(max-width: 640px)"), n = () => t(e.matches);
		return e.addEventListener("change", n), () => e.removeEventListener("change", n);
	}, []);
	let n = document.body.classList.contains("is-continuous-home") ? "#cake-gallery" : "index.html#cake-gallery", r = /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "stream-copy",
		children: [
			/* @__PURE__ */ (0, x.jsx)("span", {
				className: "badge",
				children: "Best cake designs"
			}),
			/* @__PURE__ */ (0, x.jsx)("h2", { children: "Favorites from our kitchen." }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: "Real homemade cakes crafted for birthdays, engagements, and milestone celebrations in Ongole." }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "family-actions",
				style: { paddingTop: "8px" },
				children: [/* @__PURE__ */ (0, x.jsx)("a", {
					className: "family-pill family-pill--dark",
					href: n,
					children: "View cake gallery"
				}), /* @__PURE__ */ (0, x.jsx)("a", {
					className: "family-pill family-pill--light",
					href: "https://www.instagram.com/bake.byte_ongole/",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "@bake.byte_ongole ↗"
				})]
			})
		]
	});
	return e ? /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "mobile-cake-showcase",
		children: [r, /* @__PURE__ */ (0, x.jsx)("div", {
			className: "mobile-cake-grid",
			children: Nt.slice(0, 4).map((e) => /* @__PURE__ */ (0, x.jsx)("a", {
				href: n,
				"aria-label": `View ${e.alt} in the cake gallery`,
				children: /* @__PURE__ */ (0, x.jsx)("img", {
					src: e.src,
					alt: e.alt,
					width: "320",
					height: "400",
					loading: "lazy",
					decoding: "async"
				})
			}, e.src))
		})]
	}) : /* @__PURE__ */ (0, x.jsx)(Mt, {
		images: Nt,
		cards: 9,
		speed: 20,
		axis: 55,
		path: { cardRadius: .7 },
		className: "stream-stage stream-stage--full",
		children: /* @__PURE__ */ (0, x.jsx)("div", {
			className: "stream-overlay",
			children: r
		})
	});
}
// components/ui/step-stack.tsx
var Ft = 16, It = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), Lt = (e) => e * e * (3 - 2 * e);
function Rt({ step: e }) {
	let t = "radial-gradient(circle at 50% 0%, #000 calc(var(--fill) * 130% - 22%), transparent calc(var(--fill) * 130% - 4%))";
	return /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
		/* @__PURE__ */ (0, x.jsx)("div", {
			className: "absolute inset-0",
			children: e.content
		}),
		/* @__PURE__ */ (0, x.jsx)("div", {
			className: "absolute inset-0",
			style: {
				"--step-bg": "var(--tint)",
				"--step-ink": "var(--tint-ink)",
				"--step-mute": "color-mix(in srgb, var(--tint-ink) 74%, transparent)",
				"--step-accent": "var(--tint-ink)",
				"--step-track": "color-mix(in srgb, var(--tint-ink) 28%, transparent)",
				maskImage: t,
				WebkitMaskImage: t
			},
			children: e.content
		}),
		/* @__PURE__ */ (0, x.jsx)("span", {
			className: "pointer-events-none absolute inset-0",
			style: {
				background: "linear-gradient(0deg, transparent 35%, #160f0b)",
				opacity: "var(--sh)"
			}
		}),
		/* @__PURE__ */ (0, x.jsx)("span", {
			className: "pointer-events-none absolute inset-0 bg-[#160f0b]",
			style: { opacity: "var(--dim)" }
		})
	] });
}
function zt({ step: e, k: t }) {
	let n = 1 - (t + 1) / Ft, r = t / Ft, i = (e) => `calc(${(e * 100).toFixed(3)}% - 1px)`;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "absolute left-0 w-full [transform-style:preserve-3d]",
		style: {
			bottom: t === 0 ? 0 : "100%",
			height: t === 0 ? `${100 / Ft}%` : "100%",
			transformOrigin: "50% 100%",
			transform: t === 0 ? void 0 : "rotateX(calc(var(--c) * 1deg))"
		},
		children: [/* @__PURE__ */ (0, x.jsx)("div", {
			className: "absolute left-0 w-full overflow-hidden",
			style: {
				top: `${-(15 - t) * 100}%`,
				height: "1600%",
				borderRadius: "var(--radius)",
				clipPath: `inset(${i(n)} 0 ${i(r)} 0)`
			},
			children: /* @__PURE__ */ (0, x.jsx)(Rt, { step: e })
		}), t + 1 < Ft && /* @__PURE__ */ (0, x.jsx)(zt, {
			step: e,
			k: t + 1
		})]
	});
}
function Bt({ steps: e, marquee: t = "How It Works", length: n = 5, aspect: r = 1.12, radius: i = 24, tint: a = "#ffb31a", tintInk: o = "#171717", curl: s = 110, bounce: c = .5, children: l, marqueeClassName: u = "", className: d = "" }) {
	let f = (0, _.useRef)(null), p = (0, _.useRef)(null), m = (0, _.useRef)({
		aspect: r,
		curl: s,
		bounce: c
	});
	return (0, _.useEffect)(() => {
		m.current = {
			aspect: r,
			curl: s,
			bounce: c
		};
	}), (0, _.useEffect)(() => {
		let e = f.current, t = p.current, n = [...t.querySelectorAll("[data-step]")], r = t.querySelector("[data-band]"), i = t.querySelector("[data-unit]"), a = t.querySelector("[data-deck]"), o = matchMedia("(prefers-reduced-motion: reduce)").matches, s = n.length, c = n.map(() => ({
			x: +!!o,
			v: 0
		})), l = {
			x: 0,
			v: 0
		}, u = 0, d = performance.now(), h = 0, g = -1, _ = 0, v = 0, y = 0, b = {
			w: 0,
			h: 0
		}, x = 1, S = () => {
			v = t.clientWidth, y = t.clientHeight;
			let { aspect: e } = m.current, r = v < 640 ? Math.min(v * .72, 320) : Math.min(v * .25, 340, y * .54 / e);
			b = {
				w: r,
				h: r * e
			}, n.forEach((e) => {
				e.style.width = `${r}px`, e.style.height = `${b.h}px`, e.style.margin = `${-b.h / 2}px 0 0 ${-r / 2}px`;
			}), x = i?.offsetWidth || 1, a && (a.style.perspective = `${Math.max(800, v * .9)}px`);
		}, C = (i) => {
			let a = Math.min(.05, (i - d) / 1e3);
			d = i, h += a;
			let { curl: f, bounce: p } = m.current, S = e.getBoundingClientRect(), E = o ? .88 : It(-S.top / Math.max(1, S.height - y));
			g = g < 0 ? E : g + (E - g) * (1 - Math.exp(-a * 6)), t.style.setProperty("--p", g.toFixed(4));
			let D = (g - _) / Math.max(a, .001);
			_ = g;
			let O = s > 1 ? .84 / s : .84, k = Math.min(.11, O * .72), A = 2 * Math.sqrt(110) * (1 - p * .55), j = Math.ceil(a / .008);
			n.forEach((e, t) => {
				let n = o ? 1 : It((g - .04 - t * O) / k), r = c[t];
				for (let e = 0; e < j; e++) {
					let e = a / j;
					r.v += (110 * (n - r.x) - A * r.v) * e, r.x += r.v * e;
				}
			});
			let M = o ? 0 : It(D * 26, -1, 1);
			for (let e = 0; e < j; e++) {
				let e = a / j;
				l.v += (40 * (M - l.x) - 2 * Math.sqrt(40) * .7 * l.v) * e, l.x += l.v * e;
			}
			if (n.forEach((e, t) => {
				let n = It(c[t].x, -.1, 1.15), r = It(n);
				if (n <= .001 && !o) {
					e.style.visibility = "hidden";
					return;
				}
				e.style.visibility = "visible";
				let i = 0;
				for (let e = t + 1; e < s; e++) i += It(c[e].x);
				let a = i, u = r * (1 - Math.min(1, a)), d = Math.sin(h * .8 + t * 1.7), p = (1 - n) * (y / 2 + b.h * .95) - a * b.h * .075 + d * 3 * u, m = Math.sin(Math.PI * r) * 60, g = 12 * (1 - r) + l.x * 8 * r, _ = (t % 2 ? 1 : -1) * 7 * (1 - r) ** 1.5 + Math.sin(h * .6 + t * 1.3) * .8 * u, v = 1 - a * .05;
				e.style.transform = `translate3d(0, ${p.toFixed(1)}px, ${m.toFixed(1)}px) rotateX(${g.toFixed(2)}deg) rotateZ(${_.toFixed(2)}deg) scale(${v.toFixed(4)})`;
				let x = o ? 0 : f * (1 - r) ** 1.4;
				e.style.setProperty("--c", (x / 15).toFixed(3));
				let S = x < .3;
				e.children[0].style.visibility = S ? "hidden" : "", e.children[1].style.visibility = S ? "" : "hidden", e.style.setProperty("--sh", Math.min(.55, x / 160).toFixed(3)), e.style.setProperty("--dim", Math.min(.45, a * .12).toFixed(3)), e.style.setProperty("--fill", (o ? 0 : 1 - Lt(It((n - .45) / .5))).toFixed(3));
			}), r) {
				let e = -((g * v * 2.4 + h * 24) % x + x);
				r.style.transform = `translate3d(${e.toFixed(1)}px, 0, 0)`;
			}
			T && !o ? u = requestAnimationFrame(C) : w = !1;
		}, w = !1, T = !0, E = () => {
			!w && T && (w = !0, d = performance.now(), u = requestAnimationFrame(C));
		}, D = new IntersectionObserver(([e]) => {
			T = e.isIntersecting, E();
		}, { rootMargin: "100px" });
		D.observe(e), S();
		let O = new ResizeObserver(() => {
			S(), E();
		});
		return O.observe(t), document.fonts?.ready.then(() => {
			S(), E();
		}), E(), () => {
			cancelAnimationFrame(u), D.disconnect(), O.disconnect();
		};
	}, [e.length]), /* @__PURE__ */ (0, x.jsx)("section", {
		ref: f,
		className: `relative ${d}`,
		style: { height: `calc(${n} * 100svh)` },
		children: /* @__PURE__ */ (0, x.jsxs)("div", {
			ref: p,
			className: "sticky top-0 h-svh overflow-hidden",
			style: {
				"--tint": a,
				"--tint-ink": o,
				"--radius": `${i}px`,
				"--p": 0
			},
			children: [
				l,
				/* @__PURE__ */ (0, x.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden",
					children: /* @__PURE__ */ (0, x.jsx)("div", {
						"data-band": !0,
						className: `flex w-max whitespace-nowrap will-change-transform ${u}`,
						children: [
							0,
							1,
							2,
							3,
							4
						].map((e) => /* @__PURE__ */ (0, x.jsxs)("span", {
							"data-unit": e === 0 ? "" : void 0,
							className: "flex items-center",
							children: [t, /* @__PURE__ */ (0, x.jsx)("span", { className: "mx-[0.35em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-[var(--tint)]" })]
						}, e))
					})
				}),
				/* @__PURE__ */ (0, x.jsx)("div", {
					"data-deck": !0,
					className: "pointer-events-none absolute top-1/2 left-1/2 h-0 w-0",
					style: { perspectiveOrigin: "0 0" },
					"aria-hidden": "true",
					children: e.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("div", {
						"data-step": !0,
						className: "absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]",
						style: {
							visibility: "hidden",
							transformOrigin: "50% 0%"
						},
						children: [/* @__PURE__ */ (0, x.jsx)("div", {
							className: "absolute inset-0 [transform-style:preserve-3d]",
							children: /* @__PURE__ */ (0, x.jsx)(zt, {
								step: e,
								k: 0
							})
						}), /* @__PURE__ */ (0, x.jsx)("div", {
							className: "absolute inset-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]",
							style: {
								borderRadius: "var(--radius)",
								visibility: "hidden"
							},
							children: /* @__PURE__ */ (0, x.jsx)(Rt, { step: e })
						})]
					}, t))
				}),
				/* @__PURE__ */ (0, x.jsx)("ol", {
					className: "sr-only",
					children: e.map((e, t) => /* @__PURE__ */ (0, x.jsx)("li", { children: e.label }, t))
				})
			]
		})
	});
}
// components/process-step-stack.tsx
var Vt = [
	{
		title: "Share Your Idea",
		line: "Pick your date, servings, flavor direction, design reference & budget."
	},
	{
		title: "Confirm Details",
		line: "Chat directly with the owner on WhatsApp. No automated checkout."
	},
	{
		title: "Baked Fresh",
		line: "Prepared to order in our home kitchen with at least 24 hours’ notice."
	},
	{
		title: "Custom Finished",
		line: "Colors, piping, florals & toppers crafted around your celebration."
	},
	{
		title: "Pickup in Ongole",
		line: "Packed chilled and carefully boxed for safe collection."
	}
], Ht = Vt.map((e, t) => ({
	label: `Step ${t + 1} of ${Vt.length}: ${e.title}. ${e.line}`,
	content: /* @__PURE__ */ (0, x.jsx)("div", {
		className: "h-full w-full bg-[var(--step-bg,#fffdf9)] text-[var(--step-ink,#171717)] [container-type:size]",
		children: /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "flex h-full flex-col px-[8cqw] pt-[10cqw] pb-[8cqw]",
			children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "text-[28cqw] leading-[0.8] font-medium tracking-[-0.07em] text-[var(--step-accent,#c88208)]",
					children: String(t + 1).padStart(2, "0")
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "mt-auto text-[8.8cqw] leading-[1.05] font-semibold tracking-[-0.03em]",
					children: e.title
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "mt-[2.8cqw] text-[4.5cqw] leading-[1.38] text-[var(--step-mute,#5d4a3d)]",
					children: e.line
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "mt-[6.5cqw] flex gap-[1.6cqw]",
					children: Vt.map((e, n) => /* @__PURE__ */ (0, x.jsx)("span", {
						className: "h-[1.2cqw] flex-1 rounded-full",
						style: { background: n <= t ? "var(--step-accent, #c88208)" : "var(--step-track, rgba(23,23,23,0.1))" }
					}, n))
				})
			]
		})
	})
}));
function Ut() {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "w-full",
		style: { background: "#160f0b" },
		children: [/* @__PURE__ */ (0, x.jsxs)(Bt, {
			steps: Ht,
			marquee: "How It Works",
			length: 5,
			tint: "#ffb31a",
			tintInk: "#171717",
			curl: 110,
			bounce: .5,
			marqueeClassName: "text-[clamp(4.2rem,12vw,11.5rem)] leading-none font-light tracking-[-0.045em] text-[#fdf9f2]/85",
			children: [/* @__PURE__ */ (0, x.jsx)("div", { className: "absolute inset-0 bg-[#160f0b]" }), /* @__PURE__ */ (0, x.jsx)("div", { className: "absolute inset-x-[-20%] bottom-0 h-[72svh] bg-[radial-gradient(50%_62%_at_50%_100%,rgba(255,179,26,0.34),rgba(255,179,26,0.08)_52%,transparent_80%)]" })]
		}), /* @__PURE__ */ (0, x.jsxs)("section", {
			className: "flex flex-col items-center justify-center gap-6 bg-[#f7f3ec] px-6 py-20 text-center text-[#171717]",
			children: [
				/* @__PURE__ */ (0, x.jsxs)("p", {
					className: "max-w-2xl text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em]",
					children: [
						"Five steps.",
						" ",
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "text-[#7a685b]",
							children: "Then we bake."
						})
					]
				}),
				/* @__PURE__ */ (0, x.jsx)("p", {
					className: "max-w-md text-sm text-[#5d4a3d]",
					children: "Homemade, fully customized cakes in Ongole. Preorder at least 24 hours ahead. Pickup only."
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "flex flex-wrap justify-center gap-3 pt-2",
					children: [/* @__PURE__ */ (0, x.jsx)("a", {
						className: "family-pill family-pill--dark",
						href: "customization.html",
						children: "Plan a cake"
					}), /* @__PURE__ */ (0, x.jsx)("a", {
						className: "family-pill family-pill--light",
						href: "cake-gallery.html",
						children: "Browse cake gallery"
					})]
				})
			]
		})]
	});
}
// components/ui/tile-transition.tsx
var Wt = "cubic-bezier(0.76, 0, 0.24, 1)";
function Gt({ ref: e, tiles: t = 12, color: n = "#171717", duration: r = 520, className: i = "" }) {
	let a = (0, _.useRef)(null), o = (0, _.useRef)(null), [s, c] = (0, _.useState)({
		cols: t,
		rows: 8
	}), l = (0, _.useRef)(!1);
	(0, _.useEffect)(() => {
		let e = () => {
			let e = window.innerWidth, n = window.innerHeight, r = Math.max(e, n) / t;
			c({
				cols: Math.ceil(e / r),
				rows: Math.ceil(n / r)
			});
		};
		return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [t]);
	let u = (e, t) => {
		let { cols: n, rows: i } = s, a = window.innerWidth / n, o = window.innerHeight / i, c = Math.max(...[0, window.innerWidth].flatMap((n) => [0, window.innerHeight].map((r) => Math.hypot(n - e, r - t))));
		return (i) => {
			let s = i % n * a + a / 2, l = Math.floor(i / n) * o + o / 2;
			return Math.hypot(s - e, l - t) / c * r * .9;
		};
	};
	return (0, _.useImperativeHandle)(e, () => ({
		run: async (e, t = {}) => {
			if (l.current) return;
			l.current = !0;
			let n = a.current, i = matchMedia("(prefers-reduced-motion: reduce)").matches, s = [...n.querySelectorAll("[data-tile]")], c = t.x ?? window.innerWidth / 2, d = t.y ?? window.innerHeight / 2, f = u(c, d), p = (e) => Promise.all(s.map((t, n) => t.animate(e ? [{
				scale: 0,
				borderRadius: "50%"
			}, {
				scale: 1.06,
				borderRadius: "0%"
			}] : [{
				scale: 1.06,
				borderRadius: "0%"
			}, {
				scale: 0,
				borderRadius: "50%"
			}], {
				duration: i ? 1 : r,
				delay: i ? 0 : f(n),
				easing: Wt,
				fill: "forwards"
			}).finished));
			n.style.visibility = "visible", n.style.pointerEvents = "auto", await p(!0), await e(), t.keepCovered || (o.current && t.label && !i && (o.current.textContent = t.label, await o.current.animate([
				{
					opacity: 0,
					transform: "translateY(30%)"
				},
				{
					opacity: 1,
					transform: "none",
					offset: .35
				},
				{
					opacity: 1,
					transform: "none",
					offset: .7
				},
				{
					opacity: 0,
					transform: "translateY(-30%)"
				}
			], {
				duration: 720,
				easing: "cubic-bezier(0.22, 1, 0.36, 1)"
			}).finished), await p(!1), s.forEach((e) => e.getAnimations().forEach((e) => e.cancel())), n.style.visibility = "hidden", n.style.pointerEvents = "", l.current = !1);
		},
		uncover: async (e = {}) => {
			if (l.current) return;
			l.current = !0;
			let t = a.current, n = matchMedia("(prefers-reduced-motion: reduce)").matches, i = [...t.querySelectorAll("[data-tile]")], s = e.x ?? window.innerWidth / 2, c = e.y ?? window.innerHeight / 2, d = u(s, c);
			t.style.visibility = "visible", t.style.pointerEvents = "auto", i.forEach((e) => {
				e.style.transform = "scale(1.06)", e.style.borderRadius = "0%";
			}), document.documentElement.classList.remove("is-tile-entering"), o.current && e.label && !n && (o.current.textContent = e.label, await o.current.animate([
				{
					opacity: 0,
					transform: "translateY(24%)"
				},
				{
					opacity: 1,
					transform: "none",
					offset: .35
				},
				{
					opacity: 1,
					transform: "none",
					offset: .72
				},
				{
					opacity: 0,
					transform: "translateY(-24%)"
				}
			], {
				duration: 640,
				easing: "cubic-bezier(0.22, 1, 0.36, 1)"
			}).finished), await Promise.all(i.map((e, t) => e.animate([{
				transform: "scale(1.06)",
				borderRadius: "0%"
			}, {
				transform: "scale(0)",
				borderRadius: "50%"
			}], {
				duration: n ? 1 : r,
				delay: n ? 0 : d(t),
				easing: Wt,
				fill: "forwards"
			}).finished)), i.forEach((e) => {
				e.getAnimations().forEach((e) => e.cancel()), e.style.transform = "", e.style.borderRadius = "";
			}), t.style.visibility = "hidden", t.style.pointerEvents = "", l.current = !1;
		},
		reset: () => {
			let e = a.current;
			document.documentElement.classList.remove("is-tile-entering"), e && ([...e.querySelectorAll("[data-tile]")].forEach((e) => {
				e.getAnimations().forEach((e) => e.cancel()), e.style.transform = "", e.style.borderRadius = "";
			}), e.style.visibility = "hidden", e.style.pointerEvents = "", l.current = !1);
		}
	})), /* @__PURE__ */ (0, x.jsxs)("div", {
		ref: a,
		"aria-hidden": "true",
		className: `pointer-events-none fixed inset-0 z-[1100] grid ${i}`,
		style: {
			visibility: "hidden",
			gridTemplateColumns: `repeat(${s.cols}, 1fr)`,
			gridTemplateRows: `repeat(${s.rows}, 1fr)`
		},
		children: [Array.from({ length: s.cols * s.rows }, (e, t) => /* @__PURE__ */ (0, x.jsx)("div", {
			"data-tile": !0,
			className: "scale-0",
			style: { background: n }
		}, t)), /* @__PURE__ */ (0, x.jsx)("p", {
			ref: o,
			className: "absolute inset-0 m-auto h-fit text-center text-[clamp(2.2rem,6vw,5.2rem)] leading-none font-semibold tracking-[-0.04em] text-[var(--label,#fdfbf7)] opacity-0"
		})]
	});
}
// components/page-tile-transition.tsx
var Kt = "bakebyte-tile-transition", qt = {
	"index.html": "Home",
	"cake-gallery.html": "Cake Gallery",
	"how-it-works.html": "About the Chef",
	"customization.html": "Plan a Cake",
	"privacy.html": "Privacy",
	"menu.html": "Menu",
	"about.html": "About the Chef",
	"faq.html": "FAQs",
	"contact.html": "Plan a Cake"
};
function Jt(e) {
	return qt[e.split("?")[0].split("#")[0].split("/").pop() || "index.html"] || "BAKE BYTE";
}
function Yt() {
	let e = (0, _.useRef)(null);
	return (0, _.useEffect)(() => {
		let t = matchMedia("(prefers-reduced-motion: reduce)").matches;
		try {
			let n = sessionStorage.getItem(Kt);
			if (n) {
				if (sessionStorage.removeItem(Kt), t) document.documentElement.classList.remove("is-tile-entering");
				else {
					let t = JSON.parse(n);
					requestAnimationFrame(() => {
						e.current?.uncover({
							x: t.x ?? window.innerWidth / 2,
							y: t.y ?? window.innerHeight / 2,
							label: t.label
						});
					});
				}
			} else document.documentElement.classList.remove("is-tile-entering");
		} catch {
			document.documentElement.classList.remove("is-tile-entering");
		}
		let n = (t) => {
			t.persisted && e.current?.reset();
		};
		if (window.addEventListener("pageshow", n), t) return () => window.removeEventListener("pageshow", n);
		let r = (t) => {
			if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
			let n = t.target?.closest("a[href]");
			if (!n || n.target === "_blank" || n.hasAttribute("download")) return;
			let r = n.getAttribute("href") || "";
			if (!r || r.startsWith("#") || r.startsWith("mailto:") || r.startsWith("tel:")) return;
			let i;
			try {
				i = new URL(n.href, window.location.href);
			} catch {
				return;
			}
			if (i.origin !== window.location.origin || !i.pathname.endsWith(".html") && i.pathname !== "/" || i.pathname === window.location.pathname && i.hash || i.href === window.location.href) return;
			t.preventDefault();
			let a = Jt(i.pathname), o = t.clientX, s = t.clientY;
			e.current?.run(() => {
				try {
					sessionStorage.setItem(Kt, JSON.stringify({
						x: o,
						y: s,
						label: a
					}));
				} catch {}
				window.location.href = i.href;
			}, {
				x: o,
				y: s,
				keepCovered: !0
			});
		};
		return document.addEventListener("click", r), () => {
			document.removeEventListener("click", r), window.removeEventListener("pageshow", n);
		};
	}, []), /* @__PURE__ */ (0, x.jsx)(Gt, {
		ref: e,
		tiles: 12,
		duration: 480,
		color: "#171717"
	});
}
// node_modules/gsap/gsap-core.js
function Xt(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Zt(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
var Qt = {
	autoSleep: 120,
	force3D: "auto",
	nullTargetWarn: 1,
	units: { lineHeight: "" }
}, $t = {
	duration: .5,
	overwrite: !1,
	delay: 0
}, en, tn, nn, rn = 1e8, an = 1 / rn, on = Math.PI * 2, sn = on / 4, cn = 0, ln = Math.sqrt, un = Math.cos, dn = Math.sin, fn = function(e) {
	return typeof e == "string";
}, pn = function(e) {
	return typeof e == "function";
}, mn = function(e) {
	return typeof e == "number";
}, hn = function(e) {
	return e === void 0;
}, gn = function(e) {
	return typeof e == "object";
}, _n = function(e) {
	return e !== !1;
}, vn = function() {
	return typeof window < "u";
}, yn = function(e) {
	return pn(e) || fn(e);
}, bn = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {}, xn = Array.isArray, Sn = /random\([^)]+\)/g, Cn = /,\s*/g, wn = /(?:-?\.?\d|\.)+/gi, Tn = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, En = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Dn = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, On = /[+-]=-?[.\d]+/, kn = /[^,'"\[\]\s]+/gi, An = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, jn, Mn, Nn, Pn, Fn = {}, In = {}, Ln, Rn = function(e) {
	return (In = gr(e, Fn)) && Pa;
}, zn = function(e, t) {
	return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()");
}, Bn = function(e, t) {
	return !t && console.warn(e);
}, Vn = function(e, t) {
	return e && (Fn[e] = t) && In && (In[e] = t) || Fn;
}, Hn = function() {
	return 0;
}, Un = {
	suppressEvents: !0,
	isStart: !0,
	kill: !1
}, Wn = {
	suppressEvents: !0,
	kill: !1
}, Gn = { suppressEvents: !0 }, Kn = {}, qn = [], Jn = {}, Yn, Xn = {}, Zn = {}, Qn = 30, $n = [], er = "", tr = function(e) {
	var t = e[0], n, r;
	if (gn(t) || pn(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
		for (r = $n.length; r-- && !$n[r].targetTest(t););
		n = $n[r];
	}
	for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new Gi(e[r], n))) || e.splice(r, 1);
	return e;
}, nr = function(e) {
	return e._gsap || tr($r(e))[0]._gsap;
}, rr = function(e, t, n) {
	return (n = e[t]) && pn(n) ? e[t]() : hn(n) && e.getAttribute && e.getAttribute(t) || n;
}, ir = function(e, t) {
	return (e = e.split(",")).forEach(t) || e;
}, ar = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, or = function(e) {
	return Math.round(e * 1e7) / 1e7 || 0;
}, sr = function(e, t) {
	var n = t.charAt(0), r = parseFloat(t.substr(2));
	return e = parseFloat(e), n === "+" ? e + r : n === "-" ? e - r : n === "*" ? e * r : e / r;
}, cr = function(e, t) {
	for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
	return r < n;
}, lr = function() {
	var e = qn.length, t = qn.slice(0), n, r;
	for (Jn = {}, qn.length = 0, n = 0; n < e; n++) r = t[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, ur = function(e) {
	return !!(e._initted || e._startAt || e.add);
}, dr = function(e, t, n, r) {
	qn.length && !tn && lr(), e.render(t, n, r || !!(tn && t < 0 && ur(e))), qn.length && !tn && lr();
}, fr = function(e) {
	var t = parseFloat(e);
	return (t || t === 0) && (e + "").match(kn).length < 2 ? t : fn(e) ? e.trim() : e;
}, pr = function(e) {
	return e;
}, mr = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, hr = function(e) {
	return function(t, n) {
		for (var r in n) r in t || r === "duration" && e || r === "ease" || (t[r] = n[r]);
	};
}, gr = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, _r = function e(t, n) {
	for (var r in n) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (t[r] = gn(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
	return t;
}, vr = function(e, t) {
	var n = {}, r;
	for (r in e) r in t || (n[r] = e[r]);
	return n;
}, yr = function(e) {
	var t = e.parent || jn, n = e.keyframes ? hr(xn(e.keyframes)) : mr;
	if (_n(e.inherit)) for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
	return e;
}, br = function(e, t) {
	for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
	return n < 0;
}, xr = function(e, t, n, r, i) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var a = e[r], o;
	if (i) for (o = t[i]; a && a[i] > o;) a = a._prev;
	return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t;
}, Sr = function(e, t, n, r) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var i = t._prev, a = t._next;
	i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null;
}, Cr = function(e, t) {
	e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, wr = function(e, t) {
	if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n;) n._dirty = 1, n = n.parent;
	return e;
}, Tr = function(e) {
	for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
	return e;
}, Er = function(e, t, n, r) {
	return e._startAt && (tn ? e._startAt.revert(Wn) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
}, Dr = function e(t) {
	return !t || t._ts && e(t.parent);
}, Or = function(e) {
	return e._repeat ? kr(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, kr = function(e, t) {
	var n = Math.floor(e = or(e / t));
	return e && n === e ? n - 1 : n;
}, Ar = function(e, t) {
	return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}, jr = function(e) {
	return e._end = or(e._start + (e._tDur / Math.abs(e._ts || e._rts || an) || 0));
}, Mr = function(e, t) {
	var n = e._dp;
	return n && n.smoothChildTiming && e._ts && (e._start = or(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), jr(e), n._dirty || wr(n, e)), e;
}, Nr = function(e, t) {
	var n;
	if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = Ar(e.rawTime(), t), (!t._dur || qr(0, t.totalDuration(), n) - t._tTime > an) && t.render(n, !0)), wr(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
		if (e._dur < e.duration()) for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
		e._zTime = -an;
	}
}, Pr = function(e, t, n, r) {
	return t.parent && Cr(t), t._start = or((mn(n) ? n : !n && Rr(t) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : n || e !== jn ? Wr(e, n, t) : e._time) + t._delay), t._end = or(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), xr(e, t, "_first", "_last", e._sort ? "_start" : 0), Rr(t) || (e._recent = t), r || Nr(e, t), e._ts < 0 && Mr(e, e._tTime), e;
}, Fr = function(e, t) {
	return (Fn.ScrollTrigger || zn("scrollTrigger", t)) && Fn.ScrollTrigger.create(t, e);
}, Ir = function(e, t, n, r, i) {
	if (G(e, t, i), !e._initted) return 1;
	if (!n && e._pt && !tn && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && Yn !== ji.frame) return qn.push(e), e._lazy = [i, r], 1;
}, Lr = function e(t) {
	var n = t.parent;
	return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
}, Rr = function(e) {
	var t = e.data;
	return t === "isFromStart" || t === "isStart";
}, zr = function(e, t, n, r) {
	var i = e.ratio, a = t < 0 || !t && (!e._start && Lr(e) && (e._initted || !Rr(e)) || (e._ts < 0 || e._dp._ts < 0) && !Rr(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
	if (o && e._repeat && (s = qr(0, e._tDur, t), l = kr(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== kr(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || tn || r || e._zTime === an || !t && e._zTime) {
		if (!e._initted && Ir(e, t, r, n, s)) return;
		for (u = e._zTime, e._zTime = t || (n ? an : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
		t < 0 && Er(e, t, n, !0), e._onUpdate && !n && gi(e, "onUpdate"), s && e._repeat && !n && e.parent && gi(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === a && (a && Cr(e, 1), !n && !tn && (gi(e, a ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
	} else e._zTime ||= t;
}, Br = function(e, t, n) {
	var r;
	if (n > t) for (r = e._first; r && r._start <= n;) {
		if (r.data === "isPause" && r._start > t) return r;
		r = r._next;
	}
	else for (r = e._last; r && r._start >= n;) {
		if (r.data === "isPause" && r._start < t) return r;
		r = r._prev;
	}
}, Vr = function(e, t, n, r) {
	var i = e._repeat, a = or(t) || 0, o = e._tTime / e._tDur;
	return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : or(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && Mr(e, e._tTime = e._tDur * o), e.parent && jr(e), n || wr(e.parent, e), e;
}, Hr = function(e) {
	return e instanceof qi ? wr(e) : Vr(e, e._dur);
}, Ur = {
	_start: 0,
	endTime: Hn,
	totalDuration: Hn
}, Wr = function e(t, n, r) {
	var i = t.labels, a = t._recent || Ur, o = t.duration() >= rn ? a.endTime(!1) : t._dur, s, c, l;
	return fn(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === "%", s = n.indexOf("="), c === "<" || c === ">" ? (s >= 0 && (n = n.replace(/=/, "")), (c === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (xn(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n;
}, Gr = function(e, t, n) {
	var r = mn(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
	if (r && (a.duration = t[1]), a.parent = n, e) {
		for (o = a, s = n; s && !("immediateRender" in o);) o = s.vars.defaults || {}, s = _n(s.vars.inherit) && s.parent;
		a.immediateRender = _n(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1];
	}
	return new oa(t[0], a, t[i + 1]);
}, Kr = function(e, t) {
	return e || e === 0 ? t(e) : t;
}, qr = function(e, t, n) {
	return n < e ? e : n > t ? t : n;
}, Jr = function(e, t) {
	return !fn(e) || !(t = An.exec(e)) ? "" : t[1];
}, Yr = function(e, t, n) {
	return Kr(n, function(n) {
		return qr(e, t, n);
	});
}, Xr = [].slice, Zr = function(e, t) {
	return e && gn(e) && "length" in e && (!t && !e.length || e.length - 1 in e && gn(e[0])) && !e.nodeType && e !== Mn;
}, Qr = function(e, t, n) {
	return n === void 0 && (n = []), e.forEach(function(e) {
		var r;
		return fn(e) && !t || Zr(e, 1) ? (r = n).push.apply(r, $r(e)) : n.push(e);
	}) || n;
}, $r = function(e, t, n) {
	return nn && !t && nn.selector ? nn.selector(e) : fn(e) && !n && (Nn || !Mi()) ? Xr.call((t || Pn).querySelectorAll(e), 0) : xn(e) ? Qr(e, n) : Zr(e) ? Xr.call(e, 0) : e ? [e] : [];
}, ei = function(e) {
	return e = $r(e)[0] || Bn("Invalid scope") || {}, function(t) {
		var n = e.current || e.nativeElement || e;
		return $r(t, n.querySelectorAll ? n : n === e ? Bn("Invalid scope") || Pn.createElement("div") : e);
	};
}, ti = function(e) {
	return e.sort(function() {
		return .5 - Math.random();
	});
}, ni = function(e) {
	if (pn(e)) return e;
	var t = gn(e) ? e : { each: e }, n = Bi(t.ease), r = t.from || 0, i = parseFloat(t.base) || 0, a = {}, o = r > 0 && r < 1, s = isNaN(r) || o, c = t.axis, l = r, u = r;
	return fn(r) ? l = u = {
		center: .5,
		edges: .5,
		end: 1
	}[r] || 0 : !o && s && (l = r[0], u = r[1]), function(e, o, d) {
		var f = (d || t).length, p = a[f], m, h, g, _, v, y, b, x, S;
		if (!p) {
			if (S = t.grid === "auto" ? 0 : (t.grid || [1, rn])[1], !S) {
				for (b = -rn; b < (b = d[S++].getBoundingClientRect().left) && S < f;);
				S < f && S--;
			}
			for (p = a[f] = [], m = s ? Math.min(S, f) * l - .5 : r % S, h = S === rn ? 0 : s ? f * u / S - .5 : r / S | 0, b = 0, x = rn, y = 0; y < f; y++) g = y % S - m, _ = h - (y / S | 0), p[y] = v = c ? Math.abs(c === "y" ? _ : g) : ln(g * g + _ * _), v > b && (b = v), v < x && (x = v);
			r === "random" && ti(p), p.max = b - x, p.min = x, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (S > f ? f - 1 : c ? c === "y" ? f / S : S : Math.max(S, f / S)) || 0) * (r === "edges" ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = Jr(t.amount || t.each) || 0, n = n && f < 0 ? zi(n) : n;
		}
		return f = (p[e] - p.min) / p.max || 0, or(p.b + (n ? n(f) : f) * p.v) + p.u;
	};
}, ri = function(e) {
	var t = 10 ** ((e + "").split(".")[1] || "").length;
	return function(n) {
		var r = or(Math.round(parseFloat(n) / e) * e * t);
		return (r - r % 1) / t + (mn(n) ? 0 : Jr(n));
	};
}, ii = function(e, t) {
	var n = xn(e), r, i;
	return !n && gn(e) && (r = n = e.radius || rn, e.values ? (e = $r(e.values), (i = !mn(e[0])) && (r *= r)) : e = ri(e.increment)), Kr(t, n ? pn(e) ? function(t) {
		return i = e(t), Math.abs(i - t) <= r ? i : t;
	} : function(t) {
		for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = rn, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
		return s = !r || o <= r ? e[s] : t, i || s === t || mn(t) ? s : s + Jr(t);
	} : ri(e));
}, ai = function(e, t, n, r) {
	return Kr(xn(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
		return xn(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + "").length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r;
	});
}, oi = function() {
	var e = [...arguments];
	return function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
}, si = function(e, t) {
	return function(n) {
		return e(parseFloat(n)) + (t || Jr(n));
	};
}, ci = function(e, t, n) {
	return pi(e, t, 0, 1, n);
}, li = function(e, t, n) {
	return Kr(n, function(n) {
		return e[~~t(n)];
	});
}, ui = function e(t, n, r) {
	var i = n - t;
	return xn(t) ? li(t, e(0, t.length), n) : Kr(r, function(e) {
		return (i + (e - t) % i) % i + t;
	});
}, di = function e(t, n, r) {
	var i = n - t, a = i * 2;
	return xn(t) ? li(t, e(0, t.length - 1), n) : Kr(r, function(e) {
		return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e);
	});
}, fi = function(e) {
	return e.replace(Sn, function(e) {
		var t = e.indexOf("[") + 1, n = e.substring(t || 7, t ? e.indexOf("]") : e.length - 1).split(Cn);
		return ai(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
	});
}, pi = function(e, t, n, r, i) {
	var a = t - e, o = r - n;
	return Kr(i, function(t) {
		return n + ((t - e) / a * o || 0);
	});
}, mi = function e(t, n, r, i) {
	var a = isNaN(t + n) ? 0 : function(e) {
		return (1 - e) * t + e * n;
	};
	if (!a) {
		var o = fn(t), s = {}, c, l, u, d, f;
		if (r === !0 && (i = 1) && (r = null), o) t = { p: t }, n = { p: n };
		else if (xn(t) && !xn(n)) {
			for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
			d--, a = function(e) {
				e *= d;
				var t = Math.min(f, ~~e);
				return u[t](e - t);
			}, r = n;
		} else i || (t = gr(xn(t) ? [] : {}, t));
		if (!u) {
			for (c in n) Yi.call(s, t, c, "get", n[c]);
			a = function(e) {
				return ha(e, s) || (o ? t.p : t);
			};
		}
	}
	return Kr(r, a);
}, hi = function(e, t, n) {
	var r = e.labels, i = rn, a, o, s;
	for (a in r) o = r[a] - t, o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
	return s;
}, gi = function(e, t, n) {
	var r = e.vars, i = r[t], a = nn, o = e._ctx, s, c, l;
	if (i) return s = r[t + "Params"], c = r.callbackScope || e, n && qn.length && lr(), o && (nn = o), l = s ? i.apply(c, s) : i.call(c), nn = a, l;
}, _i = function(e) {
	return Cr(e), e.scrollTrigger && e.scrollTrigger.kill(!!tn), e.progress() < 1 && gi(e, "onInterrupt"), e;
}, vi, yi = [], bi = function(e) {
	if (e) {
		if (e = !e.name && e.default || e, vn() || e.headless) {
			var t = e.name, n = pn(e), r = t && !n && e.init ? function() {
				this._props = [];
			} : e, i = {
				init: Hn,
				render: ha,
				add: Yi,
				kill: _a,
				modifier: ga,
				rawVars: 0
			}, a = {
				targetTest: 0,
				get: 0,
				getSetter: da,
				aliases: {},
				register: 0
			};
			if (Mi(), e !== r) {
				if (Xn[t]) return;
				mr(r, mr(vr(e, i), a)), gr(r.prototype, gr(i, vr(e, a))), Xn[r.prop = t] = r, e.targetTest && ($n.push(r), Kn[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin";
			}
			Vn(t, r), e.register && e.register(Pa, r, ba);
		} else yi.push(e);
	}
}, xi = 255, Si = {
	aqua: [
		0,
		xi,
		xi
	],
	lime: [
		0,
		xi,
		0
	],
	silver: [
		192,
		192,
		192
	],
	black: [
		0,
		0,
		0
	],
	maroon: [
		128,
		0,
		0
	],
	teal: [
		0,
		128,
		128
	],
	blue: [
		0,
		0,
		xi
	],
	navy: [
		0,
		0,
		128
	],
	white: [
		xi,
		xi,
		xi
	],
	olive: [
		128,
		128,
		0
	],
	yellow: [
		xi,
		xi,
		0
	],
	orange: [
		xi,
		165,
		0
	],
	gray: [
		128,
		128,
		128
	],
	purple: [
		128,
		0,
		128
	],
	green: [
		0,
		128,
		0
	],
	red: [
		xi,
		0,
		0
	],
	pink: [
		xi,
		192,
		203
	],
	cyan: [
		0,
		xi,
		xi
	],
	transparent: [
		xi,
		xi,
		xi,
		0
	]
}, Ci = function(e, t, n) {
	return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * xi + .5 | 0;
}, wi = function(e, t, n) {
	var r = e ? mn(e) ? [
		e >> 16,
		e >> 8 & xi,
		e & xi
	] : 0 : Si.black, i, a, o, s, c, l, u, d, f, p;
	if (!r) {
		if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), Si[e]) r = Si[e];
		else if (e.charAt(0) === "#") {
			if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = "#" + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [
				r >> 16,
				r >> 8 & xi,
				r & xi,
				parseInt(e.substr(7), 16) / 255
			];
			e = parseInt(e.substr(1), 16), r = [
				e >> 16,
				e >> 8 & xi,
				e & xi
			];
		} else if (e.substr(0, 3) === "hsl") {
			if (r = p = e.match(wn), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = Ci(s + 1 / 3, i, a), r[1] = Ci(s, i, a), r[2] = Ci(s - 1 / 3, i, a);
			else if (~e.indexOf("=")) return r = e.match(Tn), n && r.length < 4 && (r[3] = 1), r;
		} else r = e.match(wn) || Si.transparent;
		r = r.map(Number);
	}
	return t && !p && (i = r[0] / xi, a = r[1] / xi, o = r[2] / xi, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r;
}, Ti = function(e) {
	var t = [], n = [], r = -1;
	return e.split(Di).forEach(function(e) {
		var i = e.match(En) || [];
		t.push.apply(t, i), n.push(r += i.length + 1);
	}), t.c = n, t;
}, Ei = function(e, t, n) {
	var r = "", i = (e + r).match(Di), a = t ? "hsla(" : "rgba(", o = 0, s, c, l, u;
	if (!i) return e;
	if (i = i.map(function(e) {
		return (e = wi(e, t, 1)) && a + (t ? e[0] + "," + e[1] + "%," + e[2] + "%," + e[3] : e.join(",")) + ")";
	}), n && (l = Ti(e), s = n.c, s.join(r) !== l.c.join(r))) for (c = e.replace(Di, "1").split(En), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + "0,0,0,0)" : (l.length ? l : i.length ? i : n).shift());
	if (!c) for (c = e.split(Di), u = c.length - 1; o < u; o++) r += c[o] + i[o];
	return r + c[u];
}, Di = function() {
	var e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
	for (t in Si) e += "|" + t + "\\b";
	return RegExp(e + ")", "gi");
}(), Oi = /hsl[a]?\(/, ki = function(e) {
	var t = e.join(" "), n;
	if (Di.lastIndex = 0, Di.test(t)) return n = Oi.test(t), e[1] = Ei(e[1], n), e[0] = Ei(e[0], n, Ti(e[1])), !0;
}, Ai, ji = function() {
	var e = Date.now, t = 500, n = 33, r = e(), i = r, a = 1e3 / 240, o = a, s = [], c, l, u, d, f, p, m = function u(m) {
		var h = e() - i, g = m === !0, _, v, y, b;
		if ((h > t || h < 0) && (r += h - n), i += h, y = i - r, _ = y - o, (_ > 0 || g) && (b = ++d.frame, f = y - d.time * 1e3, d.time = y /= 1e3, o += _ + (_ >= a ? 0 : a - _), v = 1), g || (c = l(u)), v) for (p = 0; p < s.length; p++) s[p](y, f, b, m);
	};
	return d = {
		time: 0,
		frame: 0,
		tick: function() {
			m(!0);
		},
		deltaRatio: function(e) {
			return f / (1e3 / (e || 60));
		},
		wake: function() {
			Ln && (!Nn && vn() && (Mn = Nn = window, Pn = Mn.document || {}, Fn.gsap = Pa, (Mn.gsapVersions || (Mn.gsapVersions = [])).push(Pa.version), Rn(In || Mn.GreenSockGlobals || !Mn.gsap && Mn || {}), yi.forEach(bi)), u = typeof requestAnimationFrame < "u" && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
				return setTimeout(e, o - d.time * 1e3 + 1 | 0);
			}, Ai = 1, m(2));
		},
		sleep: function() {
			(u ? cancelAnimationFrame : clearTimeout)(c), Ai = 0, l = Hn;
		},
		lagSmoothing: function(e, r) {
			t = e || 1e400, n = Math.min(r || 33, t);
		},
		fps: function(e) {
			a = 1e3 / (e || 240), o = d.time * 1e3 + a;
		},
		add: function(e, t, n) {
			var r = t ? function(t, n, i, a) {
				e(t, n, i, a), d.remove(r);
			} : e;
			return d.remove(e), s[n ? "unshift" : "push"](r), Mi(), r;
		},
		remove: function(e, t) {
			~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
		},
		_listeners: s
	}, d;
}(), Mi = function() {
	return !Ai && ji.wake();
}, Ni = {}, Pi = /^[\d.\-M][\d.\-,\s]/, Fi = /["']/g, Ii = function(e) {
	for (var t = {}, n = e.substr(1, e.length - 3).split(":"), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(","), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(Fi, "").trim() : +c, r = s.substr(o + 1).trim();
	return t;
}, Li = function(e) {
	var t = e.indexOf("(") + 1, n = e.indexOf(")"), r = e.indexOf("(", t);
	return e.substring(t, ~r && r < n ? e.indexOf(")", n + 1) : n);
}, Ri = function(e) {
	var t = (e + "").split("("), n = Ni[t[0]];
	return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf("{") ? [Ii(t[1])] : Li(e).split(",").map(fr)) : Ni._CE && Pi.test(e) ? Ni._CE("", e) : n;
}, zi = function(e) {
	return function(t) {
		return 1 - e(1 - t);
	};
}, Bi = function(e, t) {
	return e && (pn(e) ? e : Ni[e] || Ri(e)) || t;
}, Vi = function(e, t, n, r) {
	n === void 0 && (n = function(e) {
		return 1 - t(1 - e);
	}), r === void 0 && (r = function(e) {
		return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2;
	});
	var i = {
		easeIn: t,
		easeOut: n,
		easeInOut: r
	}, a;
	return ir(e, function(e) {
		for (var t in Ni[e] = Fn[e] = i, Ni[a = e.toLowerCase()] = n, i) Ni[a + (t === "easeIn" ? ".in" : t === "easeOut" ? ".out" : ".inOut")] = Ni[e + "." + t] = i[t];
	}), i;
}, Hi = function(e) {
	return function(t) {
		return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2;
	};
}, Ui = function e(t, n, r) {
	var i = n >= 1 ? n : 1, a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1), o = a / on * (Math.asin(1 / i) || 0), s = function(e) {
		return e === 1 ? 1 : i * 2 ** (-10 * e) * dn((e - o) * a) + 1;
	}, c = t === "out" ? s : t === "in" ? function(e) {
		return 1 - s(1 - e);
	} : Hi(s);
	return a = on / a, c.config = function(n, r) {
		return e(t, n, r);
	}, c;
}, Wi = function e(t, n) {
	n === void 0 && (n = 1.70158);
	var r = function(e) {
		return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
	}, i = t === "out" ? r : t === "in" ? function(e) {
		return 1 - r(1 - e);
	} : Hi(r);
	return i.config = function(n) {
		return e(t, n);
	}, i;
};
ir("Linear,Quad,Cubic,Quart,Quint,Strong", function(e, t) {
	var n = t < 5 ? t + 1 : t;
	Vi(e + ",Power" + (n - 1), t ? function(e) {
		return e ** +n;
	} : function(e) {
		return e;
	}, function(e) {
		return 1 - (1 - e) ** n;
	}, function(e) {
		return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
	});
}), Ni.Linear.easeNone = Ni.none = Ni.Linear.easeIn, Vi("Elastic", Ui("in"), Ui("out"), Ui()), (function(e, t) {
	var n = 1 / t, r = 2 * n, i = 2.5 * n, a = function(a) {
		return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375;
	};
	Vi("Bounce", function(e) {
		return 1 - a(1 - e);
	}, a);
})(7.5625, 2.75), Vi("Expo", function(e) {
	return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
}), Vi("Circ", function(e) {
	return -(ln(1 - e * e) - 1);
}), Vi("Sine", function(e) {
	return e === 1 ? 1 : -un(e * sn) + 1;
}), Vi("Back", Wi("in"), Wi("out"), Wi()), Ni.SteppedEase = Ni.steps = Fn.SteppedEase = { config: function(e, t) {
	e === void 0 && (e = 1);
	var n = 1 / e, r = e + +!t, i = +!!t, a = 1 - an;
	return function(e) {
		return ((r * qr(0, a, e) | 0) + i) * n;
	};
} }, $t.ease = Ni["quad.out"], ir("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(e) {
	return er += e + "," + e + "Params,";
});
var Gi = function(e, t) {
	this.id = cn++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : rr, this.set = t ? t.getSetter : da;
}, Ki = /*#__PURE__*/ function() {
	function e(e) {
		this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1e400 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, Vr(this, +e.duration, 1, 1), this.data = e.data, nn && (this._ctx = nn, nn.data.push(this)), Ai || ji.wake();
	}
	var t = e.prototype;
	return t.delay = function(e) {
		return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
	}, t.duration = function(e) {
		return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
	}, t.totalDuration = function(e) {
		return arguments.length ? (this._dirty = 0, Vr(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
	}, t.totalTime = function(e, t) {
		if (Mi(), !arguments.length) return this._tTime;
		var n = this._dp;
		if (n && n.smoothChildTiming && this._ts) {
			for (Mr(this, e), !n._dp || n.parent || Nr(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
			!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && Pr(this._dp, this, this._start - this._delay);
		}
		return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === an || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), dr(this, e, t)), this;
	}, t.time = function(e, t) {
		return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + Or(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time;
	}, t.totalProgress = function(e, t) {
		return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
	}, t.progress = function(e, t) {
		return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + Or(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0);
	}, t.iteration = function(e, t) {
		var n = this.duration() + this._rDelay;
		return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? kr(this._tTime, n) + 1 : 1;
	}, t.timeScale = function(e, t) {
		if (!arguments.length) return this._rts === -an ? 0 : this._rts;
		if (this._rts === e) return this;
		var n = this.parent && this._ts ? Ar(this.parent._time, this) : this._tTime, r = this._rts < 0;
		this._rts = +e || 0, this._ts = this._ps || e === -an ? 0 : this._rts;
		var i = this.totalDuration();
		return (r !== this._rts < 0 || n > 0 && n < i) && this.totalTime(qr(-Math.abs(this._delay), i, n), t !== !1), jr(this), Tr(this);
	}, t.paused = function(e) {
		if (!arguments.length) return this._ps;
		if (this._ps !== e) {
			if (this._ps = e, e) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
			else {
				Mi(), this._ts = this._rts;
				var t = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== an, r;
				if (n) for (this._tTime -= an, r = this._first; r;) {
					if (!r._dur && r._zTime < 0 && r._ts && r._start <= t + an) {
						n = !1;
						break;
					}
					r = r._next;
				}
				this.totalTime(t, n);
			}
		}
		return this;
	}, t.startTime = function(e) {
		if (arguments.length) {
			this._start = or(e);
			var t = this.parent || this._dp;
			return t && (t._sort || !this.parent) && Pr(t, this, this._start - this._delay), this;
		}
		return this._start;
	}, t.endTime = function(e) {
		return this._start + (_n(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
	}, t.rawTime = function(e) {
		var t = this.parent || this._dp;
		return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Ar(t.rawTime(e), this) : this._tTime : this._tTime;
	}, t.revert = function(e) {
		e === void 0 && (e = Gn);
		var t = tn;
		return tn = e, ur(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== "nested" && e.kill !== !1 && this.kill(), tn = t, this;
	}, t.globalTime = function(e) {
		for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
		return !this.parent && this._sat ? this._sat.globalTime(e) : n;
	}, t.repeat = function(e) {
		return arguments.length ? (this._repeat = e === 1e400 ? -2 : e, Hr(this)) : this._repeat === -2 ? 1e400 : this._repeat;
	}, t.repeatDelay = function(e) {
		if (arguments.length) {
			var t = this._time;
			return this._rDelay = e, Hr(this), t ? this.time(t) : this;
		}
		return this._rDelay;
	}, t.yoyo = function(e) {
		return arguments.length ? (this._yoyo = e, this) : this._yoyo;
	}, t.seek = function(e, t) {
		return this.totalTime(Wr(this, e), _n(t));
	}, t.restart = function(e, t) {
		return this.play().totalTime(e ? -this._delay : 0, _n(t)), this._dur || (this._zTime = -an), this;
	}, t.play = function(e, t) {
		return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
	}, t.reverse = function(e, t) {
		return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
	}, t.pause = function(e, t) {
		return e != null && this.seek(e, t), this.paused(!0);
	}, t.resume = function() {
		return this.paused(!1);
	}, t.reversed = function(e) {
		return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -an : 0)), this) : this._rts < 0;
	}, t.invalidate = function() {
		return this._initted = this._act = 0, this._zTime = -an, this;
	}, t.isActive = function() {
		var e = this.parent || this._dp, t = this._start, n;
		return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - an);
	}, t.eventCallback = function(e, t, n) {
		var r = this.vars;
		return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + "Params"] = n), e === "onUpdate" && (this._onUpdate = t)) : delete r[e], this) : r[e];
	}, t.then = function(e) {
		var t = this, n = t._prom;
		return new Promise(function(r) {
			var i = pn(e) ? e : pr, a = function() {
				var e = t.then;
				t.then = null, n && n(), pn(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e;
			};
			t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a;
		});
	}, t.kill = function() {
		_i(this);
	}, e;
}();
mr(Ki.prototype, {
	_time: 0,
	_start: 0,
	_end: 0,
	_tTime: 0,
	_tDur: 0,
	_dirty: 0,
	_repeat: 0,
	_yoyo: !1,
	parent: null,
	_initted: !1,
	_rDelay: 0,
	_ts: 1,
	_dp: 0,
	ratio: 0,
	_zTime: -an,
	_prom: 0,
	_ps: !1,
	_rts: 1
});
var qi = /*#__PURE__*/ function(e) {
	Zt(t, e);
	function t(t, n) {
		var r;
		return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = _n(t.sortChildren), jn && Pr(t.parent || jn, Xt(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && Fr(Xt(r), t.scrollTrigger), r;
	}
	var n = t.prototype;
	return n.to = function(e, t, n) {
		return Gr(0, arguments, this), this;
	}, n.from = function(e, t, n) {
		return Gr(1, arguments, this), this;
	}, n.fromTo = function(e, t, n, r) {
		return Gr(2, arguments, this), this;
	}, n.set = function(e, t, n) {
		return t.duration = 0, t.parent = this, yr(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new oa(e, t, Wr(this, n), 1), this;
	}, n.call = function(e, t, n) {
		return Pr(this, oa.delayedCall(0, e, t), n);
	}, n.staggerTo = function(e, t, n, r, i, a, o) {
		return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new oa(e, n, Wr(this, i)), this;
	}, n.staggerFrom = function(e, t, n, r, i, a, o) {
		return n.runBackwards = 1, yr(n).immediateRender = _n(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o);
	}, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
		return r.startAt = n, yr(r).immediateRender = _n(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s);
	}, n.render = function(e, t, n) {
		var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : or(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, _, v, y;
		if (this !== jn && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
			if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), (e || !t) && (this._zTime = e)), this._repeat) {
				if (v = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
				if (c = or(o % f), o === i ? (d = this._repeat, c = a) : (_ = or(o / f), d = ~~_, d && d === _ && (c = a, d--), c > a && (c = a)), _ = kr(this._tTime, f), !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d), v && d & 1 && (c = a - c, y = 1), d !== _ && !this._lock) {
					var b = v && _ & 1, x = b === (v && d & 1);
					if (d < _ && (b = !b), r = b ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (y ? 0 : or(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && gi(this, "onRepeat"), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, _ = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, x && (this._lock = 2, r = b ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !p)) return this;
				}
			}
			if (this._hasPause && !this._forcing && this._lock < 2 && (m = Br(this, or(r), or(c)), m && (o -= c - (c = m._start))), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !_ && (gi(this, "onStart"), this._tTime !== o)) return this;
			if (c >= r && e >= 0) for (l = this._first; l;) {
				if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
					if (l.parent !== this) return this.render(e, t, n);
					if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
						m = 0, u && (o += this._zTime = -an);
						break;
					}
				}
				l = u;
			}
			else {
				l = this._last;
				for (var S = e < 0 ? e : c; l;) {
					if (u = l._prev, (l._act || S <= l._end) && l._ts && m !== l) {
						if (l.parent !== this) return this.render(e, t, n);
						if (l.render(l._ts > 0 ? (S - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts, t, n || tn && ur(l)), c !== this._time || !this._ts && !p) {
							m = 0, u && (o += this._zTime = S ? -an : an);
							break;
						}
					}
					l = u;
				}
			}
			if (m && !t && (this.pause(), m.render(c >= r ? 0 : -an)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, jr(this), this.render(e, t, n);
			this._onUpdate && !t && gi(this, "onUpdate", !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g !== this._start && Math.abs(h) === Math.abs(this._ts) || this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && Cr(this, 1), t || e < 0 && !r || !o && !r && i || (gi(this, o === i && e >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
		}
		return this;
	}, n.add = function(e, t) {
		var n = this;
		if (mn(t) || (t = Wr(this, t, e)), !(e instanceof Ki)) {
			if (xn(e)) return e.forEach(function(e) {
				return n.add(e, t);
			}), this;
			if (fn(e)) return this.addLabel(e, t);
			if (pn(e)) e = oa.delayedCall(0, e);
			else return this;
		}
		return this === e ? this : Pr(this, e, t);
	}, n.getChildren = function(e, t, n, r) {
		e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -rn);
		for (var i = [], a = this._first; a;) a._start >= r && (a instanceof oa ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
		return i;
	}, n.getById = function(e) {
		for (var t = this.getChildren(1, 1, 1), n = t.length; n--;) if (t[n].vars.id === e) return t[n];
	}, n.remove = function(e) {
		return fn(e) ? this.removeLabel(e) : pn(e) ? this.killTweensOf(e) : (e.parent === this && Sr(this, e), e === this._recent && (this._recent = this._last), wr(this));
	}, n.totalTime = function(t, n) {
		return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = or(ji.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime;
	}, n.addLabel = function(e, t) {
		return this.labels[e] = Wr(this, t), this;
	}, n.removeLabel = function(e) {
		return delete this.labels[e], this;
	}, n.addPause = function(e, t, n) {
		var r = oa.delayedCall(0, t || Hn, n);
		return r.data = "isPause", this._hasPause = 1, Pr(this, r, Wr(this, e));
	}, n.removePause = function(e) {
		var t = this._first;
		for (e = Wr(this, e); t;) t._start === e && t.data === "isPause" && Cr(t), t = t._next;
	}, n.killTweensOf = function(e, t, n) {
		for (var r = this.getTweensOf(e, n), i = r.length; i--;) Qi !== r[i] && r[i].kill(e, t);
		return this;
	}, n.getTweensOf = function(e, t) {
		for (var n = [], r = $r(e), i = this._first, a = mn(t), o; i;) i instanceof oa ? cr(i._targets, r) && (a ? (!Qi || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
		return n;
	}, n.tweenTo = function(e, t) {
		t ||= {};
		var n = this, r = Wr(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = oa.to(n, mr({
			ease: t.ease || "none",
			lazy: !1,
			immediateRender: !1,
			time: r,
			overwrite: "auto",
			duration: t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale()) || an,
			onStart: function() {
				if (n.pause(), !l) {
					var e = t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale());
					u._dur !== e && Vr(u, e, 0, 1).render(u._time, !0, !0), l = 1;
				}
				o && o.apply(u, s || []);
			}
		}, t));
		return c ? u.render(0) : u;
	}, n.tweenFromTo = function(e, t, n) {
		return this.tweenTo(t, mr({ startAt: { time: Wr(this, e) } }, n));
	}, n.recent = function() {
		return this._recent;
	}, n.nextLabel = function(e) {
		return e === void 0 && (e = this._time), hi(this, Wr(this, e));
	}, n.previousLabel = function(e) {
		return e === void 0 && (e = this._time), hi(this, Wr(this, e), 1);
	}, n.currentLabel = function(e) {
		return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + an);
	}, n.shiftChildren = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this._first, i = this.labels, a;
		for (e = or(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
		if (t) for (a in i) i[a] >= n && (i[a] += e);
		return wr(this);
	}, n.invalidate = function(t) {
		var n = this._first;
		for (this._lock = 0; n;) n.invalidate(t), n = n._next;
		return e.prototype.invalidate.call(this, t);
	}, n.clear = function(e) {
		e === void 0 && (e = !0);
		for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
		return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), wr(this);
	}, n.totalDuration = function(e) {
		var t = 0, n = this, r = n._last, i = rn, a, o, s;
		if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
		if (n._dirty) {
			for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), o = r._start, o > i && n._sort && r._ts && !n._lock ? (n._lock = 1, Pr(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += or(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -1e400), i = 0), r._end > t && r._ts && (t = r._end), r = a;
			Vr(n, n === jn && n._time > t ? n._time : t, 1, 1), n._dirty = 0;
		}
		return n._tDur;
	}, t.updateRoot = function(e) {
		if (jn._ts && (dr(jn, Ar(e, jn)), Yn = ji.frame), ji.frame >= Qn) {
			Qn += Qt.autoSleep || 120;
			var t = jn._first;
			if ((!t || !t._ts) && Qt.autoSleep && ji._listeners.length < 2) {
				for (; t && !t._ts;) t = t._next;
				t || ji.sleep();
			}
		}
	}, t;
}(Ki);
mr(qi.prototype, {
	_lock: 0,
	_hasPause: 0,
	_forcing: 0
});
var Ji = function(e, t, n, r, i, a, o) {
	var s = new ba(this._pt, e, t, 0, 1, ma, null, i), c = 0, l = 0, u, d, f, p, m, h, g, _;
	for (s.b = n, s.e = r, n += "", r += "", (g = ~r.indexOf("random(")) && (r = fi(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match(Dn) || []; u = Dn.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === "rgba(" && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
		_next: s._pt,
		p: m || l === 1 ? m : ",",
		s: h,
		c: p.charAt(1) === "=" ? sr(h, p) - h : parseFloat(p) - h,
		m: f && f < 4 ? Math.round : 0
	}, c = Dn.lastIndex);
	return s.c = c < r.length ? r.substring(c, r.length) : "", s.fp = o, (On.test(r) || g) && (s.e = 0), this._pt = s, s;
}, Yi = function(e, t, n, r, i, a, o, s, c, l) {
	pn(r) && (r = r(i || 0, e, a));
	var u = e[t], d = n === "get" ? pn(u) ? c ? e[t.indexOf("set") || !pn(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](c) : e[t]() : u : n, f = pn(u) ? c ? la : ca : sa, p;
	if (fn(r) && (~r.indexOf("random(") && (r = fi(r)), r.charAt(1) === "=" && (p = sr(d, r) + (Jr(d) || 0), (p || p === 0) && (r = p))), !l || d !== r || $i) return !isNaN(d * r) && r !== "" ? (p = new ba(this._pt, e, t, +d || 0, r - (d || 0), typeof u == "boolean" ? pa : fa, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && zn(t, r), Ji.call(this, e, t, d, r, f, s || Qt.stringFilter, c));
}, Xi = function(e, t, n, r, i) {
	if (pn(e) && (e = ra(e, i, t, n, r)), !gn(e) || e.style && e.nodeType || xn(e) || bn(e)) return fn(e) ? ra(e, i, t, n, r) : e;
	var a = {}, o;
	for (o in e) a[o] = ra(e[o], i, t, n, r);
	return a;
}, Zi = function(e, t, n, r, i, a) {
	var o, s, c, l;
	if (Xn[e] && (o = new Xn[e]()).init(i, o.rawVars ? t[e] : Xi(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new ba(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== vi)) for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
	return o;
}, Qi, $i, G = function e(t, n, r) {
	var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, h = t._startAt, g = t._targets, _ = t.parent, v = _ && _.data === "nested" ? _.vars.targets : g, y = t._overwrite === "auto" && !en, b = t.timeline, x = i.easeReverse || d, S, C, w, T, E, D, O, k, A, j, M, ee, N;
	if (!b || f && a || (a = "none"), t._ease = Bi(a, $t.ease), t._rEase = x && (Bi(x) || t._ease), t._from = !b && !!i.runBackwards, t._from && (t.ratio = 1), !b || f && !i.stagger) {
		if (k = g[0] ? nr(g[0]).harness : 0, ee = k && i[k.prop], S = vr(i, Kn), h && (h._zTime < 0 && h.progress(1), n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? Wn : Un), h._lazy = 0), o) {
			if (Cr(t._startAt = oa.set(g, mr({
				data: "isStart",
				overwrite: !1,
				parent: _,
				immediateRender: !0,
				lazy: !h && _n(c),
				startAt: null,
				delay: 0,
				onUpdate: l && function() {
					return gi(t, "onUpdate");
				},
				stagger: 0
			}, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (tn || !s && !p) && t._startAt.revert(Wn), s && m && n <= 0 && r <= 0) {
				n && (t._zTime = n);
				return;
			}
		} else if (u && m && !h) {
			if (n && (s = !1), w = mr({
				overwrite: !1,
				data: "isFromStart",
				lazy: s && !h && _n(c),
				immediateRender: s,
				stagger: 0,
				parent: _
			}, S), ee && (w[k.prop] = ee), Cr(t._startAt = oa.set(g, w)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (tn ? t._startAt.revert(Wn) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, an, an);
			else if (!n) return;
		}
		for (t._pt = t._ptCache = 0, c = m && _n(c) || c && !m, C = 0; C < g.length; C++) {
			if (E = g[C], O = E._gsap || tr(g)[C]._gsap, t._ptLookup[C] = j = {}, Jn[O.id] && qn.length && lr(), M = v === g ? C : v.indexOf(E), k && (A = new k()).init(E, ee || S, t, M, v) !== !1 && (t._pt = T = new ba(t._pt, E, A.name, 0, 1, A.render, A, 0, A.priority), A._props.forEach(function(e) {
				j[e] = T;
			}), A.priority && (D = 1)), !k || ee) for (w in S) Xn[w] && (A = Zi(w, S, t, M, E, v)) ? A.priority && (D = 1) : j[w] = T = Yi.call(t, E, w, "get", S[w], M, v, 0, i.stringFilter);
			t._op && t._op[C] && t.kill(E, t._op[C]), y && t._pt && (Qi = t, jn.killTweensOf(E, j, t.globalTime(n)), N = !t.parent, Qi = 0), t._pt && c && (Jn[O.id] = 1);
		}
		D && ya(t), t._onInit && t._onInit(t);
	}
	t._onUpdate = l, t._initted = (!t._op || t._pt) && !N, f && n <= 0 && b.render(rn, !0, !0);
}, ea = function(e, t, n, r, i, a, o, s) {
	var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
	if (!c) for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
		if (l = d[f][t], l && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
		if (!l) return $i = 1, e.vars[t] = "+=0", G(e, o), $i = 0, s ? Bn(t + " not eligible for reset. Try splitting into individual properties") : 1;
		c.push(l);
	}
	for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e && (u.e = ar(n) + Jr(u.e)), u.b && (u.b = l.s + Jr(u.b));
}, ta = function(e, t) {
	var n = e[0] ? nr(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
	if (!r) return t;
	for (a in i = gr({}, t), r) if (a in i) for (s = r[a].split(","), o = s.length; o--;) i[s[o]] = i[a];
	return i;
}, na = function(e, t, n, r) {
	var i = t.ease || r || "power1.inOut", a, o;
	if (xn(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
		return o.push({
			t: n / (t.length - 1) * 100,
			v: e,
			e: i
		});
	});
	else for (a in t) o = n[a] || (n[a] = []), a === "ease" || o.push({
		t: parseFloat(e),
		v: t[a],
		e: i
	});
}, ra = function(e, t, n, r, i) {
	return pn(e) ? e.call(t, n, r, i) : fn(e) && ~e.indexOf("random(") ? fi(e) : e;
}, ia = er + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", aa = {};
ir(ia + ",id,stagger,delay,duration,paused,scrollTrigger", function(e) {
	return aa[e] = 1;
}), ia = ia.split(",");
var oa = /*#__PURE__*/ function(e) {
	Zt(t, e);
	function t(t, n, r, i) {
		var a;
		typeof n == "number" && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : yr(n)) || this;
		var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, f = o.keyframes, p = o.defaults, m = o.scrollTrigger, h = n.parent || jn, g = (xn(t) || bn(t) ? mn(t[0]) : "length" in n) ? [t] : $r(t), _, v, y, b, x, S, C, w;
		if (a._targets = g.length ? tr(g) : Bn("GSAP target " + t + " not found. https://gsap.com", !Qt.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, f || u || yn(s) || yn(c)) {
			n = a.vars;
			var T = n.easeReverse || n.yoyoEase;
			if (_ = a.timeline = new qi({
				data: "nested",
				defaults: p || {},
				targets: h && h.data === "nested" ? h.vars.targets : g
			}), _.kill(), _.parent = _._dp = Xt(a), _._start = 0, u || yn(s) || yn(c)) {
				if (b = g.length, C = u && ni(u), gn(u)) for (x in u) ~ia.indexOf(x) && (w ||= {}, w[x] = u[x]);
				for (v = 0; v < b; v++) y = vr(n, aa), y.stagger = 0, T && (y.easeReverse = T), w && gr(y, w), S = g[v], y.duration = +ra(s, Xt(a), v, S, g), y.delay = (+ra(c, Xt(a), v, S, g) || 0) - a._delay, !u && b === 1 && y.delay && (a._delay = c = y.delay, a._start += c, y.delay = 0), _.to(S, y, C ? C(v, S, g) : 0), _._ease = Ni.none;
				_.duration() ? s = c = 0 : a.timeline = 0;
			} else if (f) {
				yr(mr(_.vars.defaults, { ease: "none" })), _._ease = Bi(f.ease || n.ease || "none");
				var E = 0, D, O, k;
				if (xn(f)) f.forEach(function(e) {
					return _.to(g, e, ">");
				}), _.duration();
				else {
					for (x in y = {}, f) x === "ease" || x === "easeEach" || na(x, f[x], y, f.easeEach);
					for (x in y) for (D = y[x].sort(function(e, t) {
						return e.t - t.t;
					}), E = 0, v = 0; v < D.length; v++) O = D[v], k = {
						ease: O.e,
						duration: (O.t - (v ? D[v - 1].t : 0)) / 100 * s
					}, k[x] = O.v, _.to(g, k, E), E += k.duration;
					_.duration() < s && _.to({}, { duration: s - _.duration() });
				}
			}
			s || a.duration(s = _.duration());
		} else a.timeline = 0;
		return d === !0 && !en && (Qi = Xt(a), jn.killTweensOf(g), Qi = 0), Pr(h, Xt(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !f && a._start === or(h._time) && _n(l) && Dr(Xt(a)) && h.data !== "nested") && (a._tTime = -an, a.render(Math.max(0, -c) || 0)), m && Fr(Xt(a), m), a;
	}
	var n = t.prototype;
	return n.render = function(e, t, n) {
		var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - an && !o ? i : e < an ? 0 : e, c, l, u, d, f, p, m, h;
		if (!a) zr(this, e, t, n);
		else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
			if (c = s, h = this.timeline, this._repeat) {
				if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
				if (c = or(s % d), s === i ? (u = this._repeat, c = a) : (f = or(s / d), u = ~~f, u && u === f ? (c = a, u--) : c > a && (c = a)), p = this._yoyo && u & 1, p && (c = a - c), f = kr(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
				u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(or(d * u), !0).invalidate()._lock = 0);
			}
			if (!this._initted) {
				if (Ir(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
				if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
				if (a !== this._dur) return this.render(e, t, n);
			}
			if (this._rEase) {
				var g = c < r;
				if (g !== this._inv) {
					var _ = g ? r : a - r;
					this._inv = g, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = r, this._invRecip = _ ? (g ? -1 : 1) / _ : 0, this._invScale = g ? -this.ratio : 1 - this.ratio, this._invEase = g ? this._rEase : this._ease;
				}
				this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip);
			} else this.ratio = m = this._ease(c / a);
			if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (gi(this, "onStart"), this._tTime !== s)) return this;
			for (l = this._pt; l;) l.r(m, l.d), l = l._next;
			h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && Er(this, e, t, n), gi(this, "onUpdate")), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && gi(this, "onRepeat"), s !== this._tDur && s || this._tTime !== s || (o && !this._onUpdate && Er(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && Cr(this, 1), !t && (!o || r) && (s || r || p) && (gi(this, s === i ? "onComplete" : "onReverseComplete", !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
		}
		return this;
	}, n.targets = function() {
		return this._targets;
	}, n.invalidate = function(t) {
		return t && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t);
	}, n.resetTo = function(e, t, n, r, i) {
		Ai || ji.wake(), this._ts || this.play();
		var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
		return this._initted || G(this, a), o = this._ease(a / this._dur), ea(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (Mr(this, 0), this.parent || xr(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
	}, n.kill = function(e, t) {
		if (t === void 0 && (t = "all"), !e && (!t || t === "all")) return this._lazy = this._pt = 0, this.parent ? _i(this) : this.scrollTrigger && this.scrollTrigger.kill(!!tn), this;
		if (this.timeline) {
			var n = this.timeline.totalDuration();
			return this.timeline.killTweensOf(e, t, Qi && Qi.vars.overwrite !== !0)._first || _i(this), this.parent && n !== this.timeline.totalDuration() && Vr(this, this._dur * this.timeline._tDur / n, 0, 1), this;
		}
		var r = this._targets, i = e ? $r(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
		if ((!t || t === "all") && br(r, i)) return t === "all" && (this._pt = 0), _i(this);
		for (s = this._op = this._op || [], t !== "all" && (fn(t) && (d = {}, ir(t, function(e) {
			return d[e] = 1;
		}), t = d), t = ta(r, t)), p = r.length; p--;) if (~i.indexOf(r[p])) for (d in c = a[p], t === "all" ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) f = c && c[d], f && ("kill" in f.d && f.d.kill(d) !== !0 || Sr(this, f, "_pt"), delete c[d]), l !== "all" && (l[d] = 1);
		return this._initted && !this._pt && o && _i(this), this;
	}, t.to = function(e, n) {
		return new t(e, n, arguments[2]);
	}, t.from = function(e, t) {
		return Gr(1, arguments);
	}, t.delayedCall = function(e, n, r, i) {
		return new t(n, 0, {
			immediateRender: !1,
			lazy: !1,
			overwrite: !1,
			delay: e,
			onComplete: n,
			onReverseComplete: n,
			onCompleteParams: r,
			onReverseCompleteParams: r,
			callbackScope: i
		});
	}, t.fromTo = function(e, t, n) {
		return Gr(2, arguments);
	}, t.set = function(e, n) {
		return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n);
	}, t.killTweensOf = function(e, t, n) {
		return jn.killTweensOf(e, t, n);
	}, t;
}(Ki);
mr(oa.prototype, {
	_targets: [],
	_lazy: 0,
	_startAt: 0,
	_op: 0,
	_onInit: 0
}), ir("staggerTo,staggerFrom,staggerFromTo", function(e) {
	oa[e] = function() {
		var t = new qi(), n = Xr.call(arguments, 0);
		return n.splice(e === "staggerFromTo" ? 5 : 4, 0, 0), t[e].apply(t, n);
	};
});
var sa = function(e, t, n) {
	return e[t] = n;
}, ca = function(e, t, n) {
	return e[t](n);
}, la = function(e, t, n, r) {
	return e[t](r.fp, n);
}, ua = function(e, t, n) {
	return e.setAttribute(t, n);
}, da = function(e, t) {
	return pn(e[t]) ? ca : hn(e[t]) && e.setAttribute ? ua : sa;
}, fa = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
}, pa = function(e, t) {
	return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}, ma = function(e, t) {
	var n = t._pt, r = "";
	if (!e && t.b) r = t.b;
	else if (e === 1 && t.e) r = t.e;
	else {
		for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
		r += t.c;
	}
	t.set(t.t, t.p, r, t);
}, ha = function(e, t) {
	for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
}, ga = function(e, t, n, r) {
	for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a;
}, _a = function(e) {
	for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? Sr(this, t, "_pt") : t.dep || (n = 1), t = r;
	return !n;
}, va = function(e, t, n, r) {
	r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
}, ya = function(e) {
	for (var t = e._pt, n, r, i, a; t;) {
		for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
		(t._prev = r ? r._prev : a) ? t._prev._next = t : i = t, (t._next = r) ? r._prev = t : a = t, t = n;
	}
	e._pt = i;
}, ba = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || fa, this.d = o || this, this.set = s || sa, this.pr = c || 0, this._next = e, e && (e._prev = this);
	}
	var t = e.prototype;
	return t.modifier = function(e, t, n) {
		this.mSet = this.mSet || this.set, this.set = va, this.m = e, this.mt = n, this.tween = t;
	}, e;
}();
ir(er + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(e) {
	return Kn[e] = 1;
}), Fn.TweenMax = Fn.TweenLite = oa, Fn.TimelineLite = Fn.TimelineMax = qi, jn = new qi({
	sortChildren: !1,
	defaults: $t,
	autoRemoveChildren: !0,
	id: "root",
	smoothChildTiming: !0
}), Qt.stringFilter = ki;
var xa = [], Sa = {}, Ca = [], wa = 0, Ta = 0, Ea = function(e) {
	return (Sa[e] || Ca).map(function(e) {
		return e();
	});
}, Da = function() {
	var e = Date.now(), t = [];
	e - wa > 2 && (Ea("matchMediaInit"), xa.forEach(function(e) {
		var n = e.queries, r = e.conditions, i, a, o, s;
		for (a in n) i = Mn.matchMedia(n[a]).matches, i && (o = 1), i !== r[a] && (r[a] = i, s = 1);
		s && (e.revert(), o && t.push(e));
	}), Ea("matchMediaRevert"), t.forEach(function(e) {
		return e.onMatch(e, function(t) {
			return e.add(null, t);
		});
	}), wa = e, Ea("matchMedia"));
}, Oa = /*#__PURE__*/ function() {
	function e(e, t) {
		this.selector = t && ei(t), this.data = [], this._r = [], this.isReverted = !1, this.id = Ta++, e && this.add(e);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		pn(e) && (n = t, t = e, e = pn);
		var r = this, i = function() {
			var e = nn, i = r.selector, a;
			return e && e !== r && e.data.push(r), n && (r.selector = ei(n)), nn = r, a = t.apply(r, arguments), pn(a) && r._r.push(a), nn = e, r.selector = i, r.isReverted = !1, a;
		};
		return r.last = i, e === pn ? i(r, function(e) {
			return r.add(null, e);
		}) : e ? r[e] = i : i;
	}, t.ignore = function(e) {
		var t = nn;
		nn = null, e(this), nn = t;
	}, t.getTweens = function() {
		var t = [];
		return this.data.forEach(function(n) {
			return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof oa && !(n.parent && n.parent.data === "nested") && t.push(n);
		}), t;
	}, t.clear = function() {
		this._r.length = this.data.length = 0;
	}, t.kill = function(e, t) {
		var n = this;
		if (e ? (function() {
			for (var t = n.getTweens(), r = n.data.length, i; r--;) i = n.data[r], i.data === "isFlip" && (i.revert(), i.getChildren(!0, !0, !1).forEach(function(e) {
				return t.splice(t.indexOf(e), 1);
			}));
			for (t.map(function(e) {
				return {
					g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -1e400,
					t: e
				};
			}).sort(function(e, t) {
				return t.g - e.g || -1e400;
			}).forEach(function(t) {
				return t.t.revert(e);
			}), r = n.data.length; r--;) i = n.data[r], i instanceof qi ? i.data !== "nested" && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof oa) && i.revert && i.revert(e);
			n._r.forEach(function(t) {
				return t(e, n);
			}), n.isReverted = !0;
		})() : this.data.forEach(function(e) {
			return e.kill && e.kill();
		}), this.clear(), t) {
			for (var r = xa.length; r--;) xa[r].id === this.id && xa.splice(r, 1);
			this._mqs && this._mqs.forEach(function(e) {
				return e.removeListener ? e.removeListener(Da) : e.removeEventListener("change", Da);
			}), this._mqs = null;
		}
	}, t.revert = function(e) {
		this.kill(e || {});
	}, e;
}(), ka = /*#__PURE__*/ function() {
	function e(e) {
		this.contexts = [], this.scope = e, nn && nn.data.push(this);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		gn(e) || (e = { matches: e });
		var r = new Oa(0, n || this.scope), i = r.conditions = {}, a, o, s;
		for (o in nn && !r.selector && (r.selector = nn.selector), this.contexts.push(r), t = r.add("onMatch", t), r.queries = e, e) o === "all" ? s = 1 : (a = Mn.matchMedia(e[o]), a && (xa.indexOf(r) < 0 && xa.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener(Da) : a.addEventListener("change", Da), (r._mqs ||= []).push(a)));
		return s && t(r, function(e) {
			return r.add(null, e);
		}), this;
	}, t.revert = function(e) {
		this.kill(e || {});
	}, t.kill = function(e) {
		this.contexts.forEach(function(t) {
			return t.kill(e, !0);
		});
	}, e;
}(), Aa = {
	registerPlugin: function() {
		[...arguments].forEach(function(e) {
			return bi(e);
		});
	},
	timeline: function(e) {
		return new qi(e);
	},
	getTweensOf: function(e, t) {
		return jn.getTweensOf(e, t);
	},
	getProperty: function(e, t, n, r) {
		fn(e) && (e = $r(e)[0]);
		var i = nr(e || {}).get, a = n ? pr : fr;
		return n === "native" && (n = ""), e && (t ? a((Xn[t] && Xn[t].get || i)(e, t, n, r)) : function(t, n, r) {
			return a((Xn[t] && Xn[t].get || i)(e, t, n, r));
		});
	},
	quickSetter: function(e, t, n) {
		if (e = $r(e), e.length > 1) {
			var r = e.map(function(e) {
				return Pa.quickSetter(e, t, n);
			}), i = r.length;
			return function(e) {
				for (var t = i; t--;) r[t](e);
			};
		}
		e = e[0] || {};
		var a = Xn[t], o = nr(e), s = o.harness && (o.harness.aliases || {})[t] || t, c = a ? function(t) {
			var r = new a();
			vi._pt = 0, r.init(e, n ? t + n : t, vi, 0, [e]), r.render(1, r), vi._pt && ha(1, vi);
		} : o.set(e, s);
		return a ? c : function(t) {
			return c(e, s, n ? t + n : t, o, 1);
		};
	},
	quickTo: function(e, t, n) {
		var r, i = Pa.to(e, mr((r = {}, r[t] = "+=0.1", r.paused = !0, r.stagger = 0, r), n || {})), a = function(e, n, r) {
			return i.resetTo(t, e, n, r);
		};
		return a.tween = i, a;
	},
	isTweening: function(e) {
		return jn.getTweensOf(e, !0).length > 0;
	},
	defaults: function(e) {
		return e && e.ease && (e.ease = Bi(e.ease, $t.ease)), _r($t, e || {});
	},
	config: function(e) {
		return _r(Qt, e || {});
	},
	registerEffect: function(e) {
		var t = e.name, n = e.effect, r = e.plugins, i = e.defaults, a = e.extendTimeline;
		(r || "").split(",").forEach(function(e) {
			return e && !Xn[e] && !Fn[e] && Bn(t + " effect requires " + e + " plugin.");
		}), Zn[t] = function(e, t, r) {
			return n($r(e), mr(t || {}, i), r);
		}, a && (qi.prototype[t] = function(e, n, r) {
			return this.add(Zn[t](e, gn(n) ? n : (r = n) && {}, this), r);
		});
	},
	registerEase: function(e, t) {
		Ni[e] = Bi(t);
	},
	parseEase: function(e, t) {
		return arguments.length ? Bi(e, t) : Ni;
	},
	getById: function(e) {
		return jn.getById(e);
	},
	exportRoot: function(e, t) {
		e === void 0 && (e = {});
		var n = new qi(e), r, i;
		for (n.smoothChildTiming = _n(e.smoothChildTiming), jn.remove(n), n._dp = 0, n._time = n._tTime = jn._time, r = jn._first; r;) i = r._next, (t || !(!r._dur && r instanceof oa && r.vars.onComplete === r._targets[0])) && Pr(n, r, r._start - r._delay), r = i;
		return Pr(jn, n, 0), n;
	},
	context: function(e, t) {
		return e ? new Oa(e, t) : nn;
	},
	matchMedia: function(e) {
		return new ka(e);
	},
	matchMediaRefresh: function() {
		return xa.forEach(function(e) {
			var t = e.conditions, n, r;
			for (r in t) t[r] && (t[r] = !1, n = 1);
			n && e.revert();
		}) || Da();
	},
	addEventListener: function(e, t) {
		var n = Sa[e] || (Sa[e] = []);
		~n.indexOf(t) || n.push(t);
	},
	removeEventListener: function(e, t) {
		var n = Sa[e], r = n && n.indexOf(t);
		r >= 0 && n.splice(r, 1);
	},
	utils: {
		wrap: ui,
		wrapYoyo: di,
		distribute: ni,
		random: ai,
		snap: ii,
		normalize: ci,
		getUnit: Jr,
		clamp: Yr,
		splitColor: wi,
		toArray: $r,
		selector: ei,
		mapRange: pi,
		pipe: oi,
		unitize: si,
		interpolate: mi,
		shuffle: ti
	},
	install: Rn,
	effects: Zn,
	ticker: ji,
	updateRoot: qi.updateRoot,
	plugins: Xn,
	globalTimeline: jn,
	core: {
		PropTween: ba,
		globals: Vn,
		Tween: oa,
		Timeline: qi,
		Animation: Ki,
		getCache: nr,
		_removeLinkedListItem: Sr,
		reverting: function() {
			return tn;
		},
		context: function(e) {
			return e && nn && (nn.data.push(e), e._ctx = nn), nn;
		},
		suppressOverwrites: function(e) {
			return en = e;
		}
	}
};
ir("to,from,fromTo,delayedCall,set,killTweensOf", function(e) {
	return Aa[e] = oa[e];
}), ji.add(qi.updateRoot), vi = Aa.to({}, { duration: 0 });
var ja = function(e, t) {
	for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
	return n;
}, Ma = function(e, t) {
	var n = e._targets, r, i, a;
	for (r in t) for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = ja(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
}, Na = function(e, t) {
	return {
		name: e,
		headless: 1,
		rawVars: 1,
		init: function(e, n, r) {
			r._onInit = function(e) {
				var r, i;
				if (fn(n) && (r = {}, ir(n, function(e) {
					return r[e] = 1;
				}), n = r), t) {
					for (i in r = {}, n) r[i] = t(n[i]);
					n = r;
				}
				Ma(e, n);
			};
		}
	};
}, Pa = Aa.registerPlugin({
	name: "attr",
	init: function(e, t, n, r, i) {
		var a, o, s;
		for (a in this.tween = n, t) s = e.getAttribute(a) || "", o = this.add(e, "setAttribute", (s || 0) + "", t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a);
	},
	render: function(e, t) {
		for (var n = t._pt; n;) tn ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next;
	}
}, {
	name: "endArray",
	headless: 1,
	init: function(e, t) {
		for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
	}
}, Na("roundProps", ri), Na("modifiers"), Na("snap", ii)) || Aa;
oa.version = qi.version = Pa.version = "3.15.1", Ln = 1, vn() && Mi(), Ni.Power0, Ni.Power1, Ni.Power2, Ni.Power3, Ni.Power4, Ni.Linear, Ni.Quad, Ni.Cubic, Ni.Quart, Ni.Quint, Ni.Strong, Ni.Elastic, Ni.Back, Ni.SteppedEase, Ni.Bounce, Ni.Sine, Ni.Expo, Ni.Circ;
// node_modules/gsap/CSSPlugin.js
var Fa, Ia, La, Ra, za, Ba, Va, Ha = function() {
	return typeof window < "u";
}, Ua = {}, Wa = 180 / Math.PI, Ga = Math.PI / 180, Ka = Math.atan2, qa = 1e8, Ja = /([A-Z])/g, Ya = /(left|right|width|margin|padding|x)/i, Xa = /[\s,\(]\S/, Za = {
	autoAlpha: "opacity,visibility",
	scale: "scaleX,scaleY",
	alpha: "opacity"
}, Qa = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, $a = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, eo = function(e, t) {
	return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, to = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, no = function(e, t) {
	var n = t.s + t.c * e;
	t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t);
}, ro = function(e, t) {
	return t.set(t.t, t.p, e ? t.e : t.b, t);
}, io = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
}, ao = function(e, t, n) {
	return e.style[t] = n;
}, oo = function(e, t, n) {
	return e.style.setProperty(t, n);
}, so = function(e, t, n) {
	return e._gsap[t] = n;
}, co = function(e, t, n) {
	return e._gsap.scaleX = e._gsap.scaleY = n;
}, lo = function(e, t, n, r, i) {
	var a = e._gsap;
	a.scaleX = a.scaleY = n, a.renderTransform(i, a);
}, uo = function(e, t, n, r, i) {
	var a = e._gsap;
	a[t] = n, a.renderTransform(i, a);
}, fo = "transform", po = fo + "Origin", mo = function e(t, n) {
	var r = this, i = this.target, a = i.style, o = i._gsap;
	if (t in Ua && a) {
		if (this.tfm = this.tfm || {}, t !== "transform") t = Za[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(e) {
			return r.tfm[e] = No(i, e);
		}) : this.tfm[t] = o.x ? o[t] : No(i, t), t === po && (this.tfm.zOrigin = o.zOrigin);
		else return Za.transform.split(",").forEach(function(t) {
			return e.call(r, t, n);
		});
		if (this.props.indexOf(fo) >= 0) return;
		o.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(po, n, "")), t = fo;
	}
	(a || n) && this.props.push(t, n, a[t]);
}, ho = function(e) {
	e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, go = function() {
	for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === "--" ? e[i] : e[i].replace(Ja, "-$1").toLowerCase());
	if (this.tfm) {
		for (a in this.tfm) r[a] = this.tfm[a];
		r.svg && (r.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), i = Va(), i && i.isStart || n[fo] || (ho(n), r.zOrigin && n[po] && (n[po] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
	}
}, _o = function(e, t) {
	var n = {
		target: e,
		props: [],
		revert: go,
		save: mo
	};
	return e._gsap || Pa.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(e) {
		return n.save(e);
	}), n;
}, vo, yo = function(e, t) {
	var n = Ia.createElementNS ? Ia.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : Ia.createElement(e);
	return n && n.style ? n : Ia.createElement(e);
}, bo = function e(t, n, r) {
	var i = getComputedStyle(t);
	return i[n] || i.getPropertyValue(n.replace(Ja, "-$1").toLowerCase()) || i.getPropertyValue(n) || !r && e(t, So(n) || n, 1) || "";
}, xo = "O,Moz,ms,Ms,Webkit".split(","), So = function(e, t, n) {
	var r = (t || za).style, i = 5;
	if (e in r && !n) return e;
	for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(xo[i] + e in r););
	return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? xo[i] : "") + e;
}, Co = function() {
	Ha() && window.document && (Fa = window, Ia = Fa.document, La = Ia.documentElement, za = yo("div") || { style: {} }, yo("div"), fo = So(fo), po = fo + "Origin", za.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", vo = !!So("perspective"), Va = Pa.core.reverting, Ra = 1);
}, wo = function(e) {
	var t = e.ownerSVGElement, n = yo("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = e.cloneNode(!0), i;
	r.style.display = "block", n.appendChild(r), La.appendChild(n);
	try {
		i = r.getBBox();
	} catch {}
	return n.removeChild(r), La.removeChild(n), i;
}, To = function(e, t) {
	for (var n = t.length; n--;) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
}, Eo = function(e) {
	var t, n;
	try {
		t = e.getBBox();
	} catch {
		t = wo(e), n = 1;
	}
	return t && (t.width || t.height) || n || (t = wo(e)), t && !t.width && !t.x && !t.y ? {
		x: +To(e, [
			"x",
			"cx",
			"x1"
		]) || 0,
		y: +To(e, [
			"y",
			"cy",
			"y1"
		]) || 0,
		width: 0,
		height: 0
	} : t;
}, Do = function(e) {
	return !(!e.getCTM || e.parentNode && !e.ownerSVGElement || !Eo(e));
}, Oo = function(e, t) {
	if (t) {
		var n = e.style, r;
		t in Ua && t !== po && (t = fo), n.removeProperty ? (r = t.substr(0, 2), (r === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), n.removeProperty(r === "--" ? t : t.replace(Ja, "-$1").toLowerCase())) : n.removeAttribute(t);
	}
}, ko = function(e, t, n, r, i, a) {
	var o = new ba(e._pt, t, n, 0, 1, a ? io : ro);
	return e._pt = o, o.b = r, o.e = i, e._props.push(n), o;
}, Ao = {
	deg: 1,
	rad: 1,
	turn: 1
}, jo = {
	grid: 1,
	flex: 1
}, Mo = function e(t, n, r, i) {
	var a = parseFloat(r) || 0, o = (r + "").trim().substr((a + "").length) || "px", s = za.style, c = Ya.test(n), l = t.tagName.toLowerCase() === "svg", u = (l ? "client" : "offset") + (c ? "Width" : "Height"), d = 100, f = i === "px", p = i === "%", m, h, g, _;
	if (i === o || !a || Ao[i] || Ao[o]) return a;
	if (o !== "px" && !f && (a = e(t, n, r, "px")), _ = t.getCTM && Do(t), (p || o === "%") && (Ua[n] || ~n.indexOf("adius"))) return m = _ ? t.getBBox()[c ? "width" : "height"] : t[u], ar(p ? a / m * d : a / 100 * m);
	if (s[c ? "width" : "height"] = d + (f ? o : i), h = i !== "rem" && ~n.indexOf("adius") || i === "em" && t.appendChild && !l ? t : t.parentNode, _ && (h = (t.ownerSVGElement || {}).parentNode), h && h !== Ia && h.appendChild || (h = Ia.body), g = h._gsap, g && p && g.width && c && g.time === ji.time && !g.uncache) return ar(a / g.width * d);
	if (p && (n === "height" || n === "width")) {
		var v = t.style[n];
		t.style[n] = d + i, m = t[u], v ? t.style[n] = v : Oo(t, n);
	} else (p || o === "%") && !jo[bo(h, "display")] && (s.position = bo(t, "position")), h === t && (s.position = "static"), h.appendChild(za), m = za[u], h.removeChild(za), s.position = "absolute";
	return c && p && (g = nr(h), g.time = ji.time, g.width = h[u]), ar(f ? m * a / d : m && a ? d / m * a : 0);
}, No = function(e, t, n, r) {
	var i;
	return Ra || Co(), t in Za && t !== "transform" && (t = Za[t], ~t.indexOf(",") && (t = t.split(",")[0])), Ua[t] && t !== "transform" ? (i = Wo(e, r), i = t === "transformOrigin" ? i.svg ? i.origin : Go(bo(e, po)) + " " + i.zOrigin + "px" : i[t]) : (i = e.style[t], (!i || i === "auto" || r || ~(i + "").indexOf("calc(")) && (i = K[t] && K[t](e, t, n) || bo(e, t) || rr(e, t) || +(t === "opacity"))), n && !~(i + "").trim().indexOf(" ") ? Mo(e, t, i, n) + n : i;
}, Po = function(e, t, n, r) {
	if (!n || n === "none") {
		var i = So(t, e, 1), a = i && bo(e, i, 1);
		a && a !== n ? (t = i, n = a) : t === "borderColor" && (n = bo(e, "borderTopColor"));
	}
	var o = new ba(this._pt, e.style, t, 0, 1, ma), s = 0, c = 0, l, u, d, f, p, m, h, g, _, v, y, b;
	if (o.b = n, o.e = r, n += "", r += "", r.substring(0, 6) === "var(--" && (r = bo(e, r.substring(4, r.indexOf(")")))), r === "auto" && (m = e.style[t], e.style[t] = r, r = bo(e, t) || r, m ? e.style[t] = m : Oo(e, t)), l = [n, r], ki(l), n = l[0], r = l[1], d = n.match(En) || [], b = r.match(En) || [], b.length) {
		for (; u = En.exec(r);) h = u[0], _ = r.substring(s, u.index), p ? p = (p + 1) % 5 : (_.substr(-5) === "rgba(" || _.substr(-5) === "hsla(") && (p = 1), h !== (m = d[c++] || "") && (f = parseFloat(m) || 0, y = m.substr((f + "").length), h.charAt(1) === "=" && (h = sr(f, h) + y), g = parseFloat(h), v = h.substr((g + "").length), s = En.lastIndex - v.length, v || (v = v || Qt.units[t] || y, s === r.length && (r += v, o.e += v)), y !== v && (f = Mo(e, t, m, v) || 0), o._pt = {
			_next: o._pt,
			p: _ || c === 1 ? _ : ",",
			s: f,
			c: g - f,
			m: p && p < 4 || t === "zIndex" ? Math.round : 0
		});
		o.c = s < r.length ? r.substring(s, r.length) : "";
	} else o.r = t === "display" && r === "none" ? io : ro;
	return On.test(r) && (o.e = 0), this._pt = o, o;
}, Fo = {
	top: "0%",
	bottom: "100%",
	left: "0%",
	right: "100%",
	center: "50%"
}, Io = function(e) {
	var t = e.split(" "), n = t[0], r = t[1] || "50%";
	return (n === "top" || n === "bottom" || r === "left" || r === "right") && (e = n, n = r, r = e), t[0] = Fo[n] || n, t[1] = Fo[r] || r, t.join(" ");
}, Lo = function(e, t) {
	if (t.tween && t.tween._time === t.tween._dur) {
		var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
		if (i === "all" || i === !0) r.cssText = "", s = 1;
		else for (i = i.split(","), c = i.length; --c > -1;) o = i[c], Ua[o] && (s = 1, o = o === "transformOrigin" ? po : fo), Oo(n, o);
		s && (Oo(n, fo), a && (a.svg && n.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Wo(n, 1), a.uncache = 1, ho(r)));
	}
}, K = { clearProps: function(e, t, n, r, i) {
	if (i.data !== "isFromStart") {
		var a = e._pt = new ba(e._pt, t, n, 0, 0, Lo);
		return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1;
	}
} }, Ro = [
	1,
	0,
	0,
	1,
	0,
	0
], zo = {}, Bo = function(e) {
	return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, Vo = function(e) {
	var t = bo(e, fo);
	return Bo(t) ? Ro : t.substr(7).match(Tn).map(ar);
}, Ho = function(e, t) {
	var n = e._gsap || nr(e), r = e.style, i = Vo(e), a, o, s, c;
	return n.svg && e.getAttribute("transform") ? (s = e.transform.baseVal.consolidate().matrix, i = [
		s.a,
		s.b,
		s.c,
		s.d,
		s.e,
		s.f
	], i.join(",") === "1,0,0,1,0,0" ? Ro : i) : (i === Ro && !e.offsetParent && e !== La && !n.svg && (s = r.display, r.display = "block", a = e.parentNode, a && (e.offsetParent || e.getBoundingClientRect().width) || (c = 1, o = e.nextElementSibling, La.appendChild(e)), i = Vo(e), s ? r.display = s : Oo(e, "display"), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : La.removeChild(e))), t && i.length > 6 ? [
		i[0],
		i[1],
		i[4],
		i[5],
		i[12],
		i[13]
	] : i);
}, Uo = function(e, t, n, r, i, a) {
	var o = e._gsap, s = i || Ho(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(" "), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
	n ? s !== Ro && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = Eo(e), y = x.x + (~v[0].indexOf("%") ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf("%") ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[po] = "0px 0px", a && (ko(a, o, "xOrigin", c, y), ko(a, o, "yOrigin", l, b), ko(a, o, "xOffset", u, o.xOffset), ko(a, o, "yOffset", d, o.yOffset)), e.setAttribute("data-svg-origin", y + " " + b);
}, Wo = function(e, t) {
	var n = e._gsap || new Gi(e);
	if ("x" in n && !t && !n.uncache) return n;
	var r = e.style, i = n.scaleX < 0, a = "px", o = "deg", s = getComputedStyle(e), c = bo(e, po) || "0", l = u = d = m = h = g = _ = v = y = 0, u, d, f = p = 1, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, ee, N, te, P, ne, re, F, ie;
	return n.svg = !!(e.getCTM && Do(e)), s.translate && ((s.translate !== "none" || s.scale !== "none" || s.rotate !== "none") && (r[fo] = (s.translate === "none" ? "" : "translate3d(" + (s.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") ") + (s.rotate === "none" ? "" : "rotate(" + s.rotate + ") ") + (s.scale === "none" ? "" : "scale(" + s.scale.split(" ").join(",") + ") ") + (s[fo] === "none" ? "" : s[fo])), r.scale = r.rotate = r.translate = "none"), S = Ho(e, n.svg), n.svg && (n.uncache ? (ee = e.getBBox(), c = n.xOrigin - ee.x + "px " + (n.yOrigin - ee.y) + "px", M = "") : M = !t && e.getAttribute("data-svg-origin"), Uo(e, M || c, !!M || n.originIsAbsolute, n.smooth !== !1, S)), b = n.xOrigin || 0, x = n.yOrigin || 0, S !== Ro && (E = S[0], D = S[1], O = S[2], k = S[3], l = A = S[4], u = j = S[5], S.length === 6 ? (f = Math.sqrt(E * E + D * D), p = Math.sqrt(k * k + O * O), m = E || D ? Ka(D, E) * Wa : 0, _ = O || k ? Ka(O, k) * Wa + m : 0, _ && (p *= Math.abs(Math.cos(_ * Ga))), n.svg && (l -= b - (b * E + x * O), u -= x - (b * D + x * k))) : (ie = S[6], re = S[7], te = S[8], P = S[9], ne = S[10], F = S[11], l = S[12], u = S[13], d = S[14], C = Ka(ie, ne), h = C * Wa, C && (w = Math.cos(-C), T = Math.sin(-C), M = A * w + te * T, ee = j * w + P * T, N = ie * w + ne * T, te = A * -T + te * w, P = j * -T + P * w, ne = ie * -T + ne * w, F = re * -T + F * w, A = M, j = ee, ie = N), C = Ka(-O, ne), g = C * Wa, C && (w = Math.cos(-C), T = Math.sin(-C), M = E * w - te * T, ee = D * w - P * T, N = O * w - ne * T, F = k * T + F * w, E = M, D = ee, O = N), C = Ka(D, E), m = C * Wa, C && (w = Math.cos(C), T = Math.sin(C), M = E * w + D * T, ee = A * w + j * T, D = D * w - E * T, j = j * w - A * T, E = M, A = ee), h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0, g = 180 - g), f = ar(Math.sqrt(E * E + D * D + O * O)), p = ar(Math.sqrt(j * j + ie * ie)), C = Ka(A, j), _ = Math.abs(C) > 2e-4 ? C * Wa : 0, y = F ? 1 / (F < 0 ? -F : F) : 0), n.svg && (M = e.getAttribute("transform"), n.forceCSS = e.setAttribute("transform", "") || !Bo(bo(e, fo)), M && e.setAttribute("transform", M))), Math.abs(_) > 90 && Math.abs(_) < 270 && (i ? (f *= -1, _ += m <= 0 ? 180 : -180, m += m <= 0 ? 180 : -180) : (p *= -1, _ += _ <= 0 ? 180 : -180)), t ||= n.uncache, n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a, n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a, n.z = d + a, n.scaleX = ar(f), n.scaleY = ar(p), n.rotation = ar(m) + o, n.rotationX = ar(h) + o, n.rotationY = ar(g) + o, n.skewX = _ + o, n.skewY = v + o, n.transformPerspective = y + a, (n.zOrigin = parseFloat(c.split(" ")[2]) || !t && n.zOrigin || 0) && (r[po] = Go(c)), n.xOffset = n.yOffset = 0, n.force3D = Qt.force3D, n.renderTransform = n.svg ? Qo : vo ? Zo : qo, n.uncache = 0, n;
}, Go = function(e) {
	return (e = e.split(" "))[0] + " " + e[1];
}, Ko = function(e, t, n) {
	var r = Jr(t);
	return ar(parseFloat(t) + parseFloat(Mo(e, "x", n + "px", r))) + r;
}, qo = function(e, t) {
	t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, Zo(e, t);
}, Jo = "0deg", Yo = "0px", Xo = ") ", Zo = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.z, c = n.rotation, l = n.rotationY, u = n.rotationX, d = n.skewX, f = n.skewY, p = n.scaleX, m = n.scaleY, h = n.transformPerspective, g = n.force3D, _ = n.target, v = n.zOrigin, y = "", b = g === "auto" && e && e !== 1 || g === !0;
	if (v && (u !== Jo || l !== Jo)) {
		var x = parseFloat(l) * Ga, S = Math.sin(x), C = Math.cos(x), w;
		x = parseFloat(u) * Ga, w = Math.cos(x), a = Ko(_, a, S * w * -v), o = Ko(_, o, -Math.sin(x) * -v), s = Ko(_, s, C * w * -v + v);
	}
	h !== Yo && (y += "perspective(" + h + Xo), (r || i) && (y += "translate(" + r + "%, " + i + "%) "), (b || a !== Yo || o !== Yo || s !== Yo) && (y += s !== Yo || b ? "translate3d(" + a + ", " + o + ", " + s + ") " : "translate(" + a + ", " + o + Xo), c !== Jo && (y += "rotate(" + c + Xo), l !== Jo && (y += "rotateY(" + l + Xo), u !== Jo && (y += "rotateX(" + u + Xo), (d !== Jo || f !== Jo) && (y += "skew(" + d + ", " + f + Xo), (p !== 1 || m !== 1) && (y += "scale(" + p + ", " + m + Xo), _.style[fo] = y || "translate(0, 0)";
}, Qo = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
	s = parseFloat(s), c = parseFloat(c), l = parseFloat(l), l && (l = parseFloat(l), c += l, s += l), s || c ? (s *= Ga, c *= Ga, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= Ga, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = ar(b), x = ar(x), S = ar(S), C = ar(C)) : (b = u, C = d, x = S = 0), (v && !~(a + "").indexOf("px") || y && !~(o + "").indexOf("px")) && (v = Mo(f, "x", a, "px"), y = Mo(f, "y", o, "px")), (p || m || h || g) && (v = ar(v + p - (p * b + m * S) + h), y = ar(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = ar(v + r / 100 * w.width), y = ar(y + i / 100 * w.height)), w = "matrix(" + b + "," + x + "," + S + "," + C + "," + v + "," + y + ")", f.setAttribute("transform", w), _ && (f.style[fo] = w);
}, $o = function(e, t, n, r, i) {
	var a = 360, o = fn(i), s = parseFloat(i) * (o && ~i.indexOf("rad") ? Wa : 1) - r, c = r + s + "deg", l, u;
	return o && (l = i.split("_")[1], l === "short" && (s %= a, s !== s % (a / 2) && (s += s < 0 ? a : -a)), l === "cw" && s < 0 ? s = (s + a * qa) % a - ~~(s / a) * a : l === "ccw" && s > 0 && (s = (s - a * qa) % a - ~~(s / a) * a)), e._pt = u = new ba(e._pt, t, n, r, s, $a), u.e = c, u.u = "deg", e._props.push(n), u;
}, es = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, ts = function(e, t, n) {
	var r = es({}, n._gsap), i = "perspective,force3D,transformOrigin,svgOrigin", a = n.style, o, s, c, l, u, d, f, p;
	for (s in r.svg ? (c = n.getAttribute("transform"), n.setAttribute("transform", ""), a[fo] = t, o = Wo(n, 1), Oo(n, fo), n.setAttribute("transform", c)) : (c = getComputedStyle(n)[fo], a[fo] = t, o = Wo(n, 1), a[fo] = c), Ua) c = r[s], l = o[s], c !== l && i.indexOf(s) < 0 && (f = Jr(c), p = Jr(l), u = f === p ? parseFloat(c) : Mo(n, s, c, p), d = parseFloat(l), e._pt = new ba(e._pt, o, s, u, d - u, Qa), e._pt.u = p || 0, e._props.push(s));
	es(o, r);
};
ir("padding,margin,Width,Radius", function(e, t) {
	var n = "Top", r = "Right", i = "Bottom", a = "Left", o = (t < 3 ? [
		n,
		r,
		i,
		a
	] : [
		n + a,
		n + r,
		i + r,
		i + a
	]).map(function(n) {
		return t < 2 ? e + n : "border" + n + e;
	});
	K[t > 1 ? "border" + e : e] = function(e, t, n, r, i) {
		var a, s;
		if (arguments.length < 4) return a = o.map(function(t) {
			return No(e, t, n);
		}), s = a.join(" "), s.split(a[0]).length === 5 ? a[0] : s;
		a = (r + "").split(" "), s = {}, o.forEach(function(e, t) {
			return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0];
		}), e.init(t, s, i);
	};
});
var ns = {
	name: "css",
	register: Co,
	targetTest: function(e) {
		return e.style && e.nodeType;
	},
	init: function(e, t, n, r, i) {
		var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
		for (m in Ra || Co(), this.styles = this.styles || _o(e), C = this.styles.props, this.tween = n, t) if (m !== "autoRound" && (l = t[m], !(Xn[m] && Zi(m, t, n, r, e, i)))) {
			if (f = typeof l, p = K[m], f === "function" && (l = l.call(n, r, e, i), f = typeof l), f === "string" && ~l.indexOf("random(") && (l = fi(l)), p) p(this, e, m, l, n) && (S = 1);
			else if (m.substr(0, 2) === "--") c = (getComputedStyle(e).getPropertyValue(m) + "").trim(), l += "", Di.lastIndex = 0, Di.test(c) || (h = Jr(c), g = Jr(l), g ? h !== g && (c = Mo(e, m, c, g) + g) : h && (l += h)), this.add(o, "setProperty", c, l, r, i, 0, 0, m), a.push(m), C.push(m, 0, o[m]);
			else if (f !== "undefined") {
				if (s && m in s ? (c = typeof s[m] == "function" ? s[m].call(n, r, e, i) : s[m], fn(c) && ~c.indexOf("random(") && (c = fi(c)), Jr(c + "") || c === "auto" || (c += Qt.units[m] || Jr(No(e, m)) || ""), (c + "").charAt(1) === "=" && (c = No(e, m))) : c = No(e, m), d = parseFloat(c), _ = f === "string" && l.charAt(1) === "=" && l.substr(0, 2), _ && (l = l.substr(2)), u = parseFloat(l), m in Za && (m === "autoAlpha" && (d === 1 && No(e, "visibility") === "hidden" && u && (d = 0), C.push("visibility", 0, o.visibility), ko(this, o, "visibility", d ? "inherit" : "hidden", u ? "inherit" : "hidden", !u)), m !== "scale" && m !== "transform" && (m = Za[m], ~m.indexOf(",") && (m = m.split(",")[0]))), v = m in Ua, v) {
					if (this.styles.save(m), w = l, f === "string" && l.substring(0, 6) === "var(--") {
						if (l = bo(e, l.substring(4, l.indexOf(")"))), l.substring(0, 5) === "calc(") {
							var T = e.style.perspective;
							e.style.perspective = l, l = bo(e, "perspective"), T ? e.style.perspective = T : Oo(e, "perspective");
						}
						u = parseFloat(l);
					}
					if (y || (b = e._gsap, b.renderTransform && !t.parseTransform || Wo(e, t.parseTransform), x = t.smoothOrigin !== !1 && b.smooth, y = this._pt = new ba(this._pt, o, fo, 0, 1, b.renderTransform, b, 0, -1), y.dep = 1), m === "scale") this._pt = new ba(this._pt, b, "scaleY", b.scaleY, (_ ? sr(b.scaleY, _ + u) : u) - b.scaleY || 0, Qa), this._pt.u = 0, a.push("scaleY", m), m += "X";
					else if (m === "transformOrigin") {
						C.push(po, 0, o[po]), l = Io(l), b.svg ? Uo(e, l, 0, x, 0, this) : (g = parseFloat(l.split(" ")[2]) || 0, g !== b.zOrigin && ko(this, b, "zOrigin", b.zOrigin, g), ko(this, o, m, Go(c), Go(l)));
						continue;
					} else if (m === "svgOrigin") {
						Uo(e, l, 1, x, 0, this);
						continue;
					} else if (m in zo) {
						$o(this, b, m, d, _ ? sr(d, _ + l) : l);
						continue;
					} else if (m === "smoothOrigin") {
						ko(this, b, "smooth", b.smooth, l);
						continue;
					} else if (m === "force3D") {
						b[m] = l;
						continue;
					} else if (m === "transform") {
						ts(this, l, e);
						continue;
					}
				} else m in o || (m = So(m) || m);
				if (v || (u || u === 0) && (d || d === 0) && !Xa.test(l) && m in o) h = (c + "").substr((d + "").length), u ||= 0, g = Jr(l) || (m in Qt.units ? Qt.units[m] : h), h !== g && (d = Mo(e, m, c, g)), this._pt = new ba(this._pt, v ? b : o, m, d, (_ ? sr(d, _ + u) : u) - d, !v && (g === "px" || m === "zIndex") && t.autoRound !== !1 ? no : Qa), this._pt.u = g || 0, v && w !== l ? (this._pt.b = c, this._pt.e = w, this._pt.r = to) : h !== g && g !== "%" && (this._pt.b = c, this._pt.r = eo);
				else if (m in o) Po.call(this, e, m, c, _ ? _ + l : l);
				else if (m in e) this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
				else if (m !== "parseTransform") {
					zn(m, l);
					continue;
				}
				v || (m in o ? C.push(m, 0, o[m]) : typeof e[m] == "function" ? C.push(m, 2, e[m]()) : C.push(m, 1, c || e[m])), a.push(m);
			}
		}
		S && ya(this);
	},
	render: function(e, t) {
		if (t.tween._time || !Va()) for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
		else t.styles.revert();
	},
	get: No,
	aliases: Za,
	getSetter: function(e, t, n) {
		var r = Za[t];
		return r && r.indexOf(",") < 0 && (t = r), t in Ua && t !== po && (e._gsap.x || No(e, "x")) ? n && Ba === n ? t === "scale" ? co : so : (Ba = n || {}) && (t === "scale" ? lo : uo) : e.style && !hn(e.style[t]) ? ao : ~t.indexOf("-") ? oo : da(e, t);
	},
	core: {
		_removeProperty: Oo,
		_getMatrix: Ho
	}
};
Pa.utils.checkPrefix = So, Pa.core.getStyleSaver = _o, (function(e, t, n, r) {
	var i = ir(e + "," + t + "," + n, function(e) {
		Ua[e] = 1;
	});
	ir(t, function(e) {
		Qt.units[e] = "deg", zo[e] = 1;
	}), Za[i[13]] = e + "," + t, ir(r, function(e) {
		var t = e.split(":");
		Za[t[1]] = i[t[0]];
	});
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"), ir("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(e) {
	Qt.units[e] = "px";
}), Pa.registerPlugin(ns);
// node_modules/gsap/index.js
var q = Pa.registerPlugin(ns) || Pa;
q.core.Tween;
// node_modules/gsap/Observer.js
function rs(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function is(e, t, n) {
	return t && rs(e.prototype, t), n && rs(e, n), e;
}
var as, os, ss, cs, ls, us, ds, fs, ps, ms, hs, gs, _s, vs = function() {
	return as || typeof window < "u" && (as = window.gsap) && as.registerPlugin && as;
}, ys = 1, bs = [], J = [], xs = [], Ss = Date.now, Cs = function(e, t) {
	return t;
}, ws = function() {
	var e = ps.core, t = e.bridge || {}, n = e._scrollers, r = e._proxies;
	n.push.apply(n, J), r.push.apply(r, xs), J = n, xs = r, Cs = function(e, n) {
		return t[e](n);
	};
}, Ts = function(e, t) {
	return ~xs.indexOf(e) && xs[xs.indexOf(e) + 1][t];
}, Es = function(e) {
	return !!~ms.indexOf(e);
}, Ds = function(e, t, n, r, i) {
	return e.addEventListener(t, n, {
		passive: r !== !1,
		capture: !!i
	});
}, Os = function(e, t, n, r) {
	return e.removeEventListener(t, n, !!r);
}, ks = "scrollLeft", As = "scrollTop", js = function() {
	return hs && hs.isPressed || J.cache++;
}, Ms = function(e, t) {
	var n = function n(r) {
		if (r || r === 0) {
			ys && ss.history.scrollRestoration !== "manual" && (ss.history.scrollRestoration = "manual");
			var i = hs && hs.isPressed;
			r = n.v = Math.round(r) || (hs && hs.iOS ? 1 : 0), e(r), n.cacheID = J.cache, i && Cs("ss", r);
		} else (t || J.cache !== n.cacheID || Cs("ref")) && (n.cacheID = J.cache, n.v = e());
		return n.v + n.offset;
	};
	return n.offset = 0, e && n;
}, Ns = {
	s: ks,
	p: "left",
	p2: "Left",
	os: "right",
	os2: "Right",
	d: "width",
	d2: "Width",
	a: "x",
	sc: Ms(function(e) {
		return arguments.length ? ss.scrollTo(e, Ps.sc()) : ss.pageXOffset || cs[ks] || ls[ks] || us[ks] || 0;
	})
}, Ps = {
	s: As,
	p: "top",
	p2: "Top",
	os: "bottom",
	os2: "Bottom",
	d: "height",
	d2: "Height",
	a: "y",
	op: Ns,
	sc: Ms(function(e) {
		return arguments.length ? ss.scrollTo(Ns.sc(), e) : ss.pageYOffset || cs[As] || ls[As] || us[As] || 0;
	})
}, Fs = function(e, t) {
	return (t && t._ctx && t._ctx.selector || as.utils.toArray)(e)[0] || (typeof e == "string" && as.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null);
}, Is = function(e, t) {
	for (var n = t.length; n--;) if (t[n] === e || t[n].contains(e)) return !0;
	return !1;
}, Ls = function(e, t) {
	var n = t.s, r = t.sc;
	Es(e) && (e = cs.scrollingElement || ls);
	var i = J.indexOf(e), a = r === Ps.sc ? 1 : 2;
	!~i && (i = J.push(e) - 1), J[i + a] || Ds(e, "scroll", js);
	var o = J[i + a], s = o || (J[i + a] = Ms(Ts(e, n), !0) || (Es(e) ? r : Ms(function(t) {
		return arguments.length ? e[n] = t : e[n];
	})));
	return s.target = e, o || (s.smooth = as.getProperty(e, "scrollBehavior") === "smooth"), s;
}, Rs = function(e, t, n) {
	var r = e, i = e, a = Ss(), o = a, s = t || 50, c = Math.max(500, s * 3), l = function(e, t) {
		var c = Ss();
		t || c - a > s ? (i = r, r = e, o = a, a = c) : n ? r += e : r = i + (e - i) / (c - o) * (a - o);
	};
	return {
		update: l,
		reset: function() {
			i = r = n ? 0 : r, o = a = 0;
		},
		getVelocity: function(e) {
			var t = o, s = i, u = Ss();
			return (e || e === 0) && e !== r && l(e), a === o || u - o > c ? 0 : (r + (n ? s : -s)) / ((n ? u : a) - t) * 1e3;
		}
	};
}, zs = function(e, t) {
	return t && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e;
}, Bs = function(e) {
	var t = Math.max.apply(Math, e), n = Math.min.apply(Math, e);
	return Math.abs(t) >= Math.abs(n) ? t : n;
}, Vs = function() {
	ps = as.core.globals().ScrollTrigger, ps && ps.core && ws();
}, Hs = function(e) {
	return as = e || vs(), !os && as && typeof document < "u" && document.body && (ss = window, cs = document, ls = cs.documentElement, us = cs.body, ms = [
		ss,
		cs,
		ls,
		us
	], as.utils.clamp, _s = as.core.context || function() {}, fs = "onpointerenter" in us ? "pointer" : "mouse", ds = Us.isTouch = ss.matchMedia && ss.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in ss || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, gs = Us.eventTypes = ("ontouchstart" in ls ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in ls ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
		return ys = 0;
	}, 500), os = 1), ps || Vs(), os;
};
Ns.op = Ps, J.cache = 0;
var Us = /*#__PURE__*/ function() {
	function e(e) {
		this.init(e);
	}
	var t = e.prototype;
	return t.init = function(e) {
		os || Hs(as) || console.warn("Please gsap.registerPlugin(Observer)"), ps || Vs();
		var t = e.tolerance, n = e.dragMinimum, r = e.type, i = e.target, a = e.lineHeight, o = e.debounce, s = e.preventDefault, c = e.onStop, l = e.onStopDelay, u = e.ignore, d = e.wheelSpeed, f = e.event, p = e.onDragStart, m = e.onDragEnd, h = e.onDrag, g = e.onPress, _ = e.onRelease, v = e.onRight, y = e.onLeft, b = e.onUp, x = e.onDown, S = e.onChangeX, C = e.onChangeY, w = e.onChange, T = e.onToggleX, E = e.onToggleY, D = e.onHover, O = e.onHoverEnd, k = e.onMove, A = e.ignoreCheck, j = e.isNormalizer, M = e.onGestureStart, ee = e.onGestureEnd, N = e.onWheel, te = e.onEnable, P = e.onDisable, ne = e.onClick, re = e.scrollSpeed, F = e.capture, ie = e.allowClicks, I = e.lockAxis, ae = e.onLockAxis;
		this.target = i = Fs(i) || ls, this.vars = e, u &&= as.utils.toArray(u), t ||= 1e-9, n ||= 0, d ||= 1, re ||= 1, r ||= "wheel,touch,pointer", o = o !== !1, a ||= parseFloat(ss.getComputedStyle(us).lineHeight) || 22;
		var oe, se, ce, le, L, ue, de, R = this, z = 0, B = 0, fe = e.passive || !s && e.passive !== !1, pe = Ls(i, Ns), me = Ls(i, Ps), he = pe(), ge = me(), _e = ~r.indexOf("touch") && !~r.indexOf("pointer") && gs[0] === "pointerdown", ve = Es(i), V = i.ownerDocument || cs, ye = [
			0,
			0,
			0
		], be = [
			0,
			0,
			0
		], xe = 0, Se = function() {
			return xe = Ss();
		}, Ce = function(e, t) {
			return (R.event = e) && u && Is(e.target, u) || t && _e && e.pointerType !== "touch" || A && A(e, t);
		}, we = function() {
			R._vx.reset(), R._vy.reset(), se.pause(), c && c(R);
		}, Te = function() {
			var e = R.deltaX = Bs(ye), n = R.deltaY = Bs(be), r = Math.abs(e) >= t, i = Math.abs(n) >= t;
			w && (r || i) && w(R, e, n, ye, be), r && (v && R.deltaX > 0 && v(R), y && R.deltaX < 0 && y(R), S && S(R), T && R.deltaX < 0 != z < 0 && T(R), z = R.deltaX, ye[0] = ye[1] = ye[2] = 0), i && (x && R.deltaY > 0 && x(R), b && R.deltaY < 0 && b(R), C && C(R), E && R.deltaY < 0 != B < 0 && E(R), B = R.deltaY, be[0] = be[1] = be[2] = 0), (le || ce) && (k && k(R), ce &&= (p && ce === 1 && p(R), h && h(R), 0), le = !1), ue && !(ue = !1) && ae && ae(R), L &&= (N(R), !1), oe = 0;
		}, Ee = function(e, t, n) {
			ye[n] += e, be[n] += t, R._vx.update(e), R._vy.update(t), o ? oe ||= requestAnimationFrame(Te) : Te();
		}, De = function(e, t) {
			I && !de && (R.axis = de = Math.abs(e) > Math.abs(t) ? "x" : "y", ue = !0), de !== "y" && (ye[2] += e, R._vx.update(e, !0)), de !== "x" && (be[2] += t, R._vy.update(t, !0)), o ? oe ||= requestAnimationFrame(Te) : Te();
		}, Oe = function(e) {
			if (!Ce(e, 1)) {
				e = zs(e, s);
				var t = e.clientX, r = e.clientY, i = t - R.x, a = r - R.y, o = R.isDragging;
				R.x = t, R.y = r, (o || (i || a) && (Math.abs(R.startX - t) >= n || Math.abs(R.startY - r) >= n)) && (ce ||= o ? 2 : 1, o || (R.isDragging = !0), De(i, a));
			}
		}, ke = R.onPress = function(e) {
			Ce(e, 1) || e && e.button || (R.axis = de = null, se.pause(), R.isPressed = !0, e = zs(e), z = B = 0, R.startX = R.x = e.clientX, R.startY = R.y = e.clientY, R._vx.reset(), R._vy.reset(), Ds(j ? i : V, gs[1], Oe, fe, !0), R.deltaX = R.deltaY = 0, g && g(R));
		}, Ae = R.onRelease = function(e) {
			if (!Ce(e, 1)) {
				Os(j ? i : V, gs[1], Oe, !0);
				var t = !isNaN(R.y - R.startY), n = R.isDragging, r = n && (Math.abs(R.x - R.startX) > 3 || Math.abs(R.y - R.startY) > 3), a = zs(e);
				!r && t && (R._vx.reset(), R._vy.reset(), s && ie && as.delayedCall(.08, function() {
					if (Ss() - xe > 300 && !e.defaultPrevented) {
						if (e.target.click) e.target.click();
						else if (V.createEvent) {
							var t = V.createEvent("MouseEvents");
							t.initMouseEvent("click", !0, !0, ss, 1, a.screenX, a.screenY, a.clientX, a.clientY, !1, !1, !1, !1, 0, null), e.target.dispatchEvent(t);
						}
					}
				})), R.isDragging = R.isGesturing = R.isPressed = !1, c && n && !j && se.restart(!0), ce && Te(), m && n && m(R), _ && _(R, r);
			}
		}, je = function(e) {
			return e.touches && e.touches.length > 1 && (R.isGesturing = !0) && M(e, R.isDragging);
		}, Me = function() {
			return (R.isGesturing = !1) || ee(R);
		}, Ne = function(e) {
			if (!Ce(e)) {
				var t = pe(), n = me();
				Ee((t - he) * re, (n - ge) * re, 1), he = t, ge = n, c && se.restart(!0);
			}
		}, Pe = function(e) {
			if (!Ce(e)) {
				e = zs(e, s), N && (L = !0);
				var t = (e.deltaMode === 1 ? a : e.deltaMode === 2 ? ss.innerHeight : 1) * d;
				Ee(e.deltaX * t, e.deltaY * t, 0), c && !j && se.restart(!0);
			}
		}, Fe = function(e) {
			if (!Ce(e)) {
				var t = e.clientX, n = e.clientY, r = t - R.x, i = n - R.y;
				R.x = t, R.y = n, le = !0, c && se.restart(!0), (r || i) && De(r, i);
			}
		}, Ie = function(e) {
			R.event = e, D(R);
		}, Le = function(e) {
			R.event = e, O(R);
		}, Re = function(e) {
			return Ce(e) || zs(e, s) && ne(R);
		};
		se = R._dc = as.delayedCall(l || .25, we).pause(), R.deltaX = R.deltaY = 0, R._vx = Rs(0, 50, !0), R._vy = Rs(0, 50, !0), R.scrollX = pe, R.scrollY = me, R.isDragging = R.isGesturing = R.isPressed = !1, _s(this), R.enable = function(e) {
			return R.isEnabled || (Ds(ve ? V : i, "scroll", js), r.indexOf("scroll") >= 0 && Ds(ve ? V : i, "scroll", Ne, fe, F), r.indexOf("wheel") >= 0 && Ds(i, "wheel", Pe, fe, F), (r.indexOf("touch") >= 0 && ds || r.indexOf("pointer") >= 0) && (Ds(i, gs[0], ke, fe, F), Ds(V, gs[2], Ae), Ds(V, gs[3], Ae), ie && Ds(i, "click", Se, !0, !0), ne && Ds(i, "click", Re), M && Ds(V, "gesturestart", je), ee && Ds(V, "gestureend", Me), D && Ds(i, fs + "enter", Ie), O && Ds(i, fs + "leave", Le), k && Ds(i, fs + "move", Fe)), R.isEnabled = !0, R.isDragging = R.isGesturing = R.isPressed = le = ce = !1, R._vx.reset(), R._vy.reset(), he = pe(), ge = me(), e && e.type && ke(e), te && te(R)), R;
		}, R.disable = function() {
			R.isEnabled && (bs.filter(function(e) {
				return e !== R && Es(e.target);
			}).length || Os(ve ? V : i, "scroll", js), R.isPressed && (R._vx.reset(), R._vy.reset(), Os(j ? i : V, gs[1], Oe, !0)), Os(ve ? V : i, "scroll", Ne, F), Os(i, "wheel", Pe, F), Os(i, gs[0], ke, F), Os(V, gs[2], Ae), Os(V, gs[3], Ae), Os(i, "click", Se, !0), Os(i, "click", Re), Os(V, "gesturestart", je), Os(V, "gestureend", Me), Os(i, fs + "enter", Ie), Os(i, fs + "leave", Le), Os(i, fs + "move", Fe), R.isEnabled = R.isPressed = R.isDragging = !1, P && P(R));
		}, R.kill = R.revert = function() {
			R.disable();
			var e = bs.indexOf(R);
			e >= 0 && bs.splice(e, 1), hs === R && (hs = 0);
		}, bs.push(R), j && Es(i) && (hs = R), R.enable(f);
	}, is(e, [{
		key: "velocityX",
		get: function() {
			return this._vx.getVelocity();
		}
	}, {
		key: "velocityY",
		get: function() {
			return this._vy.getVelocity();
		}
	}]), e;
}();
Us.version = "3.15.1", Us.create = function(e) {
	return new Us(e);
}, Us.register = Hs, Us.getAll = function() {
	return bs.slice();
}, Us.getById = function(e) {
	return bs.filter(function(t) {
		return t.vars.id === e;
	})[0];
}, vs() && as.registerPlugin(Us);
// node_modules/gsap/ScrollTrigger.js
var Y, Ws, X, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc, mc, hc, gc, _c, vc, yc, bc, xc, Sc = 1, Cc = Date.now, wc = Cc(), Tc = 0, Ec = 0, Dc = function(e, t, n) {
	var r = Uc(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
	return n["_" + t + "Clamp"] = r, r ? e.substr(6, e.length - 7) : e;
}, Oc = function(e, t) {
	return t && (!Uc(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e;
}, kc = function e() {
	return Ec && requestAnimationFrame(e);
}, Ac = function() {
	return tc = 1;
}, jc = function() {
	return tc = 0;
}, Mc = function(e) {
	return e;
}, Nc = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, Pc = function() {
	return typeof window < "u";
}, Fc = function() {
	return Y || Pc() && (Y = window.gsap) && Y.registerPlugin && Y;
}, Ic = function(e) {
	return !!~Js.indexOf(e);
}, Lc = function(e) {
	return (e === "Height" ? vc : X["inner" + e]) || Ks["client" + e] || qs["client" + e];
}, Rc = function(e) {
	return Ts(e, "getBoundingClientRect") || (Ic(e) ? function() {
		return uu.width = X.innerWidth, uu.height = vc, uu;
	} : function() {
		return ml(e);
	});
}, zc = function(e, t, n) {
	var r = n.d, i = n.d2, a = n.a;
	return (a = Ts(e, "getBoundingClientRect")) ? function() {
		return a()[r];
	} : function() {
		return (t ? Lc(i) : e["client" + i]) || 0;
	};
}, Bc = function(e, t) {
	return !t || ~xs.indexOf(e) ? Rc(e) : function() {
		return uu;
	};
}, Vc = function(e, t) {
	var n = t.s, r = t.d2, i = t.d, a = t.a;
	return Math.max(0, (n = "scroll" + r) && (a = Ts(e, n)) ? a() - Rc(e)()[i] : Ic(e) ? (Ks[n] || qs[n]) - Lc(r) : e[n] - e["offset" + r]);
}, Hc = function(e, t) {
	for (var n = 0; n < oc.length; n += 3) (!t || ~t.indexOf(oc[n + 1])) && e(oc[n], oc[n + 1], oc[n + 2]);
}, Uc = function(e) {
	return typeof e == "string";
}, Wc = function(e) {
	return typeof e == "function";
}, Gc = function(e) {
	return typeof e == "number";
}, Kc = function(e) {
	return typeof e == "object";
}, qc = function(e, t, n) {
	return e && e.progress(+!t) && n && e.pause();
}, Jc = function(e, t, n) {
	if (e.enabled) {
		var r = e._ctx ? e._ctx.add(function() {
			return t(e, n);
		}) : t(e, n);
		r && r.totalTime && (e.callbackAnimation = r);
	}
}, Yc = Math.abs, Xc = "left", Zc = "top", Qc = "right", $c = "bottom", el = "width", tl = "height", nl = "Right", rl = "Left", il = "Top", al = "Bottom", ol = "padding", sl = "margin", cl = "Width", ll = "Height", ul = "px", dl = function(e) {
	return X.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}, fl = function(e) {
	var t = dl(e).position;
	e.style.position = t === "absolute" || t === "fixed" ? t : "relative";
}, pl = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, ml = function(e, t) {
	var n = t && dl(e)[nc] !== "matrix(1, 0, 0, 1, 0, 0)" && Y.to(e, {
		x: 0,
		y: 0,
		xPercent: 0,
		yPercent: 0,
		rotation: 0,
		rotationX: 0,
		rotationY: 0,
		scale: 1,
		skewX: 0,
		skewY: 0
	}).progress(1), r = e.getBoundingClientRect ? e.getBoundingClientRect() : e.scrollingElement.getBoundingClientRect();
	return n && n.progress(0).kill(), r;
}, hl = function(e, t) {
	var n = t.d2;
	return e["offset" + n] || e["client" + n] || 0;
}, gl = function(e) {
	var t = [], n = e.labels, r = e.duration(), i;
	for (i in n) t.push(n[i] / r);
	return t;
}, _l = function(e) {
	return function(t) {
		return Y.utils.snap(gl(e), t);
	};
}, vl = function(e) {
	var t = Y.utils.snap(e), n = Array.isArray(e) && e.slice(0).sort(function(e, t) {
		return e - t;
	});
	return n ? function(e, r, i) {
		i === void 0 && (i = .001);
		var a;
		if (!r) return t(e);
		if (r > 0) {
			for (e -= i, a = 0; a < n.length; a++) if (n[a] >= e) return n[a];
			return n[a - 1];
		}
		for (a = n.length, e += i; a--;) if (n[a] <= e) return n[a];
		return n[0];
	} : function(n, r, i) {
		i === void 0 && (i = .001);
		var a = t(n);
		return !r || Math.abs(a - n) < i || a - n < 0 == r < 0 ? a : t(r < 0 ? n - e : n + e);
	};
}, yl = function(e) {
	return function(t, n) {
		return vl(gl(e))(t, n.direction);
	};
}, bl = function(e, t, n, r) {
	return n.split(",").forEach(function(n) {
		return e(t, n, r);
	});
}, xl = function(e, t, n, r, i) {
	return e.addEventListener(t, n, {
		passive: !r,
		capture: !!i
	});
}, Sl = function(e, t, n, r) {
	return e.removeEventListener(t, n, !!r);
}, Cl = function(e, t, n) {
	n &&= n.wheelHandler, n && (e(t, "wheel", n), e(t, "touchmove", n));
}, wl = {
	startColor: "green",
	endColor: "red",
	indent: 0,
	fontSize: "16px",
	fontWeight: "normal"
}, Tl = {
	toggleActions: "play",
	anticipatePin: 0
}, El = {
	top: 0,
	left: 0,
	center: .5,
	bottom: 1,
	right: 1
}, Dl = function(e, t) {
	if (Uc(e)) {
		var n = e.indexOf("="), r = ~n ? +(e.charAt(n - 1) + 1) * parseFloat(e.substr(n + 1)) : 0;
		~n && (e.indexOf("%") > n && (r *= t / 100), e = e.substr(0, n - 1)), e = r + (e in El ? El[e] * t : ~e.indexOf("%") ? parseFloat(e) * t / 100 : parseFloat(e) || 0);
	}
	return e;
}, Ol = function(e, t, n, r, i, a, o, s) {
	var c = i.startColor, l = i.endColor, u = i.fontSize, d = i.indent, f = i.fontWeight, p = Gs.createElement("div"), m = Ic(n) || Ts(n, "pinType") === "fixed", h = e.indexOf("scroller") !== -1, g = m ? qs : n.tagName === "IFRAME" ? n.contentDocument.body : n, _ = e.indexOf("start") !== -1, v = _ ? c : l, y = "border-color:" + v + ";font-size:" + u + ";color:" + v + ";font-weight:" + f + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
	return y += "position:" + ((h || s) && m ? "fixed;" : "absolute;"), (h || s || !m) && (y += (r === Ps ? Qc : $c) + ":" + (a + parseFloat(d)) + "px;"), o && (y += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), p._isStart = _, p.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")), p.style.cssText = y, p.innerText = t || t === 0 ? e + "-" + t : e, g.children[0] ? g.insertBefore(p, g.children[0]) : g.appendChild(p), p._offset = p["offset" + r.op.d2], kl(p, 0, r, _), p;
}, kl = function(e, t, n, r) {
	var i = { display: "block" }, a = n[r ? "os2" : "p2"], o = n[r ? "p2" : "os2"];
	e._isFlipped = r, i[n.a + "Percent"] = r ? -100 : 0, i[n.a] = r ? "1px" : 0, i["border" + a + cl] = 1, i["border" + o + cl] = 0, i[n.p] = t + "px", Y.set(e, i);
}, Z = [], Al = {}, jl, Ml = function() {
	return Cc() - Tc > 34 && (jl ||= requestAnimationFrame(tu));
}, Nl = function() {
	(!uc || !uc.isPressed || uc.startX > qs.clientWidth) && (J.cache++, uc ? jl ||= requestAnimationFrame(tu) : tu(), Tc || zl("scrollStart"), Tc = Cc());
}, Pl = function() {
	pc = X.innerWidth, fc = X.innerHeight;
}, Fl = function(e) {
	J.cache++, (e === !0 || !ec && !lc && !Gs.fullscreenElement && !Gs.webkitFullscreenElement && (!dc || pc !== X.innerWidth || Math.abs(X.innerHeight - fc) > X.innerHeight * .25)) && Ys.restart(!0);
}, Il = {}, Ll = [], Rl = function e() {
	return Sl(Q, "scrollEnd", e) || Zl(!0);
}, zl = function(e) {
	return Il[e] && Il[e].map(function(e) {
		return e();
	}) || Ll;
}, Bl = [], Vl = function(e) {
	for (var t = 0; t < Bl.length; t += 5) (!e || Bl[t + 4] && Bl[t + 4].query === e) && (Bl[t].style.cssText = Bl[t + 1], Bl[t].getBBox && Bl[t].setAttribute("transform", Bl[t + 2] || ""), Bl[t + 3].uncache = 1);
}, Hl = function() {
	J.cache++, J.forEach(function(e) {
		return Wc(e) && (e.rec = e());
	});
}, Ul = function(e, t) {
	var n;
	for (rc = 0; rc < Z.length; rc++) n = Z[rc], n && (!t || n._ctx === t) && (e ? n.kill(1) : n.revert(!0, !0));
	yc = !0, t && Vl(t), t || zl("revert");
}, Wl = function(e, t) {
	J.cache++, (t || !Gl) && J.forEach(function(e) {
		return Wc(e) && e.cacheID++ && (e.rec = 0);
	}), Uc(e) && (gc = e, X.history.scrollRestoration !== e && (X.history.scrollRestoration = e));
}, Gl, Kl = 0, ql, Jl = function() {
	if (ql !== Kl) {
		var e = ql = Kl;
		requestAnimationFrame(function() {
			return e === Kl && Zl(!0);
		});
	}
}, Yl = function() {
	qs.appendChild(_c), vc = !uc && _c.offsetHeight || X.innerHeight, qs.removeChild(_c);
}, Xl = function(e) {
	return Xs(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t) {
		return t.style.display = e ? "none" : "block";
	});
}, Zl = function(e, t) {
	if (Ks = Gs.documentElement, qs = Gs.body, Js = [
		X,
		Gs,
		Ks,
		qs
	], Tc && !e && !yc) xl(Q, "scrollEnd", Rl);
	else {
		Yl(), Gl = Q.isRefreshing = !0, yc || Hl();
		var n = zl("refreshInit");
		sc && Q.sort(), t || Ul(), J.forEach(function(e) {
			Wc(e) && (e.smooth && (e.target.style.scrollBehavior = "auto"), e(0));
		}), Z.slice(0).forEach(function(e) {
			return e.refresh();
		}), yc = !1, Z.forEach(function(e) {
			if (e._subPinOffset && e.pin) {
				var t = e.vars.horizontal ? "offsetWidth" : "offsetHeight", n = e.pin[t];
				e.revert(!0, 1), e.adjustPinSpacing(e.pin[t] - n), e.refresh();
			}
		}), bc = 1, Xl(!0), Z.forEach(function(e) {
			var t = Vc(e.scroller, e._dir), n = e.vars.end === "max" || e._endClamp && e.end > t, r = e._startClamp && e.start >= t;
			(n || r) && e.setPositions(r ? t - 1 : e.start, n ? Math.max(r ? t : e.start + 1, t) : e.end, !0);
		}), Xl(!1), bc = 0, n.forEach(function(e) {
			return e && e.render && e.render(-1);
		}), J.forEach(function(e) {
			Wc(e) && (e.smooth && requestAnimationFrame(function() {
				return e.target.style.scrollBehavior = "smooth";
			}), e.rec && e(e.rec));
		}), Wl(gc, 1), Ys.pause(), Kl++, Gl = 2, tu(2), Z.forEach(function(e) {
			return Wc(e.vars.onRefresh) && e.vars.onRefresh(e);
		}), Gl = Q.isRefreshing = !1, zl("refresh");
	}
}, Ql = 0, $l = 1, eu, tu = function(e) {
	if (e === 2 || !Gl && !yc) {
		Q.isUpdating = !0, eu && eu.update(0);
		var t = Z.length, n = Cc(), r = n - wc >= 50, i = t && Z[0].scroll();
		if ($l = Ql > i ? -1 : 1, Gl || (Ql = i), r && (Tc && !tc && n - Tc > 200 && (Tc = 0, zl("scrollEnd")), Qs = wc, wc = n), $l < 0) {
			for (rc = t; rc-- > 0;) Z[rc] && Z[rc].update(0, r);
			$l = 1;
		} else for (rc = 0; rc < t; rc++) Z[rc] && Z[rc].update(0, r);
		Q.isUpdating = !1;
	}
	jl = 0;
}, nu = [
	Xc,
	Zc,
	$c,
	Qc,
	sl + al,
	sl + nl,
	sl + il,
	sl + rl,
	"display",
	"flexShrink",
	"float",
	"zIndex",
	"gridColumnStart",
	"gridColumnEnd",
	"gridRowStart",
	"gridRowEnd",
	"gridArea",
	"justifySelf",
	"alignSelf",
	"placeSelf",
	"order"
], ru = nu.concat([
	el,
	tl,
	"boxSizing",
	"max" + cl,
	"max" + ll,
	"position",
	sl,
	ol,
	ol + il,
	ol + nl,
	ol + al,
	ol + rl
]), iu = function(e, t, n) {
	su(n);
	var r = e._gsap;
	if (r.spacerIsNative) su(r.spacerState);
	else if (e._gsap.swappedIn) {
		var i = t.parentNode;
		i && (i.insertBefore(e, t), i.removeChild(t));
	}
	e._gsap.swappedIn = !1;
}, au = function(e, t, n, r) {
	if (!e._gsap.swappedIn) {
		for (var i = nu.length, a = t.style, o = e.style, s; i--;) s = nu[i], a[s] = n[s];
		a.position = n.position === "absolute" ? "absolute" : "relative", n.display === "inline" && (a.display = "inline-block"), o[$c] = o[Qc] = "auto", a.flexBasis = n.flexBasis || "auto", a.overflow = "visible", a.boxSizing = "border-box", a[el] = hl(e, Ns) + ul, a[tl] = hl(e, Ps) + ul, a[ol] = o[sl] = o[Zc] = o[Xc] = "0", su(r), o[el] = o["max" + cl] = n[el], o[tl] = o["max" + ll] = n[tl], o[ol] = n[ol], e.parentNode !== t && (e.parentNode.insertBefore(t, e), t.appendChild(e)), e._gsap.swappedIn = !0;
	}
}, ou = /([A-Z])/g, su = function(e) {
	if (e) {
		var t = e.t.style, n = e.length, r = 0, i, a;
		for ((e.t._gsap || Y.core.getCache(e.t)).uncache = 1; r < n; r += 2) a = e[r + 1], i = e[r], a ? t[i] = a : t[i] && t.removeProperty(i.replace(ou, "-$1").toLowerCase());
	}
}, cu = function(e) {
	for (var t = ru.length, n = e.style, r = [], i = 0; i < t; i++) r.push(ru[i], n[ru[i]]);
	return r.t = e, r;
}, lu = function(e, t, n) {
	for (var r = [], i = e.length, a = n ? 8 : 0, o; a < i; a += 2) o = e[a], r.push(o, o in t ? t[o] : e[a + 1]);
	return r.t = e.t, r;
}, uu = {
	left: 0,
	top: 0
}, du = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
	Wc(e) && (e = e(s)), Uc(e) && e.substr(0, 3) === "max" && (e = d + (e.charAt(4) === "=" ? Dl("0" + e.substr(3), n) : 0));
	var m = f ? f.time() : 0, h, g, _;
	if (f && f.seek(0), isNaN(e) || (e = +e), Gc(e)) f && (e = Y.utils.mapRange(f.scrollTrigger.start, f.scrollTrigger.end, 0, d, e)), o && kl(o, n, r, !0);
	else {
		Wc(t) && (t = t(s));
		var v = (e || "0").split(" "), y, b, x, S;
		_ = Fs(t, s) || qs, y = ml(_) || {}, y && (y.left || y.top) || dl(_).display !== "none" || (S = _.style.display, _.style.display = "block", y = ml(_), S ? _.style.display = S : _.style.removeProperty("display")), b = Dl(v[0], y[r.d]), x = Dl(v[1] || "0", n), e = y[r.p] - c[r.p] - l + b + i - x, o && kl(o, x, r, n - x < 20 || o._isStart && x > 20), n -= n - x;
	}
	if (p && (s[p] = e || -.001, e < 0 && (e = 0)), a) {
		var C = e + n, w = a._isStart;
		h = "scroll" + r.d2, kl(a, C, r, w && C > 20 || !w && (u ? Math.max(qs[h], Ks[h]) : a.parentNode[h]) <= C + 1), u && (c = ml(o), u && (a.style[r.op.p] = c[r.op.p] - r.op.m - a._offset + ul));
	}
	return f && _ && (h = ml(_), f.seek(d), g = ml(_), f._caScrollDist = h[r.p] - g[r.p], e = e / f._caScrollDist * d), f && f.seek(m), f ? e : Math.round(e);
}, fu = /(webkit|moz|length|cssText|inset)/i, pu = function(e, t, n, r) {
	if (e.parentNode !== t) {
		var i = e.style, a, o;
		if (t === qs) {
			for (a in e._stOrig = i.cssText, o = dl(e), o) !+a && !fu.test(a) && o[a] && typeof i[a] == "string" && a !== "0" && (i[a] = o[a]);
			i.top = n, i.left = r;
		} else i.cssText = e._stOrig;
		Y.core.getCache(e).uncache = 1, t.appendChild(e);
	}
}, mu = function(e, t, n) {
	var r = t, i = r;
	return function(t) {
		var a = Math.round(e());
		return a !== r && a !== i && Math.abs(a - r) > 3 && Math.abs(a - i) > 3 && (t = a, n && n()), i = r, r = Math.round(t), r;
	};
}, hu = function(e, t, n) {
	var r = {};
	r[t.p] = "+=" + n, Y.set(e, r);
}, gu = function(e, t) {
	var n = Ls(e, t), r = "_scroll" + t.p2, i = function t(i, a, o, s, c) {
		var l = t.tween, u = a.onComplete, d = {};
		o ||= n();
		var f = mu(n, o, function() {
			l.kill(), t.tween = 0;
		});
		return c = s && c || 0, s ||= i - o, l && l.kill(), a[r] = i, a.inherit = !1, a.modifiers = d, d[r] = function() {
			return f(o + s * l.ratio + c * l.ratio * l.ratio);
		}, a.onUpdate = function() {
			J.cache++, t.tween && tu();
		}, a.onComplete = function() {
			t.tween = 0, u && u.call(l);
		}, l = t.tween = Y.to(e, a), l;
	};
	return e[r] = n, n.wheelHandler = function() {
		return i.tween && i.tween.kill() && (i.tween = 0);
	}, xl(e, "wheel", n.wheelHandler), Q.isTouch && xl(e, "touchmove", n.wheelHandler), i;
}, Q = /*#__PURE__*/ function() {
	function e(t, n) {
		Ws || e.register(Y) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), hc(this), this.init(t, n);
	}
	var t = e.prototype;
	return t.init = function(t, n) {
		if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Ec) this.update = this.refresh = this.kill = Mc;
		else {
			t = pl(Uc(t) || Gc(t) || t.nodeType ? { trigger: t } : t, Tl);
			var r = t, i = r.onUpdate, a = r.toggleClass, o = r.id, s = r.onToggle, c = r.onRefresh, l = r.scrub, u = r.trigger, d = r.pin, f = r.pinSpacing, p = r.invalidateOnRefresh, m = r.anticipatePin, h = r.onScrubComplete, g = r.onSnapComplete, _ = r.once, v = r.snap, y = r.pinReparent, b = r.pinSpacer, x = r.containerAnimation, S = r.fastScrollEnd, C = r.preventOverlaps, w = t.horizontal || t.containerAnimation && t.horizontal !== !1 ? Ns : Ps, T = !l && l !== 0, E = Fs(t.scroller || X), D = Y.core.getCache(E), O = Ic(E), k = ("pinType" in t ? t.pinType : Ts(E, "pinType") || O && "fixed") === "fixed", A = [
				t.onEnter,
				t.onLeave,
				t.onEnterBack,
				t.onLeaveBack
			], j = T && t.toggleActions.split(" "), M = "markers" in t ? t.markers : Tl.markers, ee = O ? 0 : parseFloat(dl(E)["border" + w.p2 + cl]) || 0, N = this, te = t.onRefreshInit && function() {
				return t.onRefreshInit(N);
			}, P = zc(E, O, w), ne = Bc(E, O), re = 0, F = 0, ie = 0, I = Ls(E, w), ae, oe, se, ce, le, L, ue, de, R, z, B, fe, pe, me, he, ge, _e, ve, V, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re;
			if (N._startClamp = N._endClamp = !1, N._dir = w, m *= 45, N.scroller = E, N.scroll = x ? x.time.bind(x) : I, ce = I(), yc && I.rec == null && (I.rec = ce), N.vars = t, n ||= t.animation, "refreshPriority" in t && (sc = 1, t.refreshPriority === -9999 && (eu = N)), D.tweenScroll = D.tweenScroll || {
				top: gu(E, Ps),
				left: gu(E, Ns)
			}, N.tweenTo = ae = D.tweenScroll[w.p], N.scrubDuration = function(e) {
				Me = Gc(e) && e, Me ? je ? je.duration(e) : je = Y.to(n, {
					ease: "expo",
					totalProgress: "+=0",
					inherit: !1,
					duration: Me,
					paused: !0,
					onComplete: function() {
						return h && h(N);
					}
				}) : (je && je.progress(1).kill(), je = 0);
			}, n && (n.vars.lazy = !1, n._initted && !N.isReverted || n.vars.immediateRender !== !1 && t.immediateRender !== !1 && n.duration() && n.render(0, !0, !0), N.animation = n.pause(), n.scrollTrigger = N, N.scrubDuration(l), ke = 0, o ||= n.vars.id), v && ((!Kc(v) || v.push) && (v = { snapTo: v }), "scrollBehavior" in qs.style && Y.set(O ? [qs, Ks] : E, { scrollBehavior: "auto" }), J.forEach(function(e) {
				return Wc(e) && e.target === (O ? Gs.scrollingElement || Ks : E) && (e.smooth = !1);
			}), se = Wc(v.snapTo) ? v.snapTo : v.snapTo === "labels" ? _l(n) : v.snapTo === "labelsDirectional" ? yl(n) : v.directional === !1 ? Y.utils.snap(v.snapTo) : function(e, t) {
				return vl(v.snapTo)(e, Cc() - F < 500 ? 0 : t.direction);
			}, Ne = v.duration || {
				min: .1,
				max: 2
			}, Ne = Kc(Ne) ? Zs(Ne.min, Ne.max) : Zs(Ne, Ne), Pe = Y.delayedCall(v.delay || Me / 2 || .1, function() {
				var e = I(), t = Cc() - F < 500, r = ae.tween;
				if ((t || Math.abs(N.getVelocity()) < 10) && !r && !tc && re !== e) {
					var i = (e - L) / me, a = n && !T ? n.totalProgress() : i, o = t ? 0 : (a - Ae) / (Cc() - Qs) * 1e3 || 0, s = Y.utils.clamp(-i, 1 - i, Yc(o / 2) * o / .185), c = i + (v.inertia === !1 ? 0 : s), l, u, d = v, f = d.onStart, p = d.onInterrupt, m = d.onComplete;
					if (l = se(c, N), Gc(l) || (l = c), u = Math.max(0, Math.round(L + l * me)), e <= ue && e >= L && u !== e) {
						if (r && !r._initted && r.data <= Yc(u - e)) return;
						v.inertia === !1 && (s = l - i), ae(u, {
							duration: Ne(Yc(Math.max(Yc(c - a), Yc(l - a)) * .185 / o / .05 || 0)),
							ease: v.ease || "power3",
							data: Yc(u - e),
							onInterrupt: function() {
								return Pe.restart(!0) && p && Jc(N, p);
							},
							onComplete: function() {
								N.update(), re = I(), n && !T && (je ? je.resetTo("totalProgress", l, n._tTime / n._tDur) : n.progress(l)), ke = Ae = n && !T ? n.totalProgress() : N.progress, g && g(N), m && Jc(N, m);
							}
						}, e, s * me, u - e - s * me), f && Jc(N, f, ae.tween);
					}
				} else N.isActive && re !== e && Pe.restart(!0);
			}).pause()), o && (Al[o] = N), u = N.trigger = Fs(u || d !== !0 && d), Re = u && u._gsap && u._gsap.stRevert, Re &&= Re(N), d = d === !0 ? u : Fs(d), Uc(a) && (a = {
				targets: u,
				className: a
			}), d && (f === !1 || f === sl || (f = !f && d.parentNode && d.parentNode.style && dl(d.parentNode).display === "flex" ? !1 : ol), N.pin = d, oe = Y.core.getCache(d), oe.spacer ? he = oe.pinState : (b && (b = Fs(b), b && !b.nodeType && (b = b.current || b.nativeElement), oe.spacerIsNative = !!b, b && (oe.spacerState = cu(b))), oe.spacer = ve = b || Gs.createElement("div"), ve.classList.add("pin-spacer"), o && ve.classList.add("pin-spacer-" + o), oe.pinState = he = cu(d)), t.force3D !== !1 && Y.set(d, { force3D: !0 }), N.spacer = ve = oe.spacer, Oe = dl(d), Ce = Oe[f + w.os2], ye = Y.getProperty(d), be = Y.quickSetter(d, w.a, ul), au(d, ve, Oe), _e = cu(d)), M) {
				fe = Kc(M) ? pl(M, wl) : wl, z = Ol("scroller-start", o, E, w, fe, 0), B = Ol("scroller-end", o, E, w, fe, 0, z), V = z["offset" + w.op.d2];
				var ze = Fs(Ts(E, "content") || E);
				de = this.markerStart = Ol("start", o, ze, w, fe, V, 0, x), R = this.markerEnd = Ol("end", o, ze, w, fe, V, 0, x), x && (Le = Y.quickSetter([de, R], w.a, ul)), !k && !(xs.length && Ts(E, "fixedMarkers") === !0) && (fl(O ? qs : E), Y.set([z, B], { force3D: !0 }), Te = Y.quickSetter(z, w.a, ul), De = Y.quickSetter(B, w.a, ul));
			}
			if (x) {
				var Be = x.vars.onUpdate, Ve = x.vars.onUpdateParams;
				x.eventCallback("onUpdate", function() {
					N.update(0, 0, 1), Be && Be.apply(x, Ve || []);
				});
			}
			if (N.previous = function() {
				return Z[Z.indexOf(N) - 1];
			}, N.next = function() {
				return Z[Z.indexOf(N) + 1];
			}, N.revert = function(e, t) {
				if (!t) return N.kill(!0);
				var r = e !== !1 || !N.enabled, i = ec;
				r !== N.isReverted && (r && (Fe = Math.max(I(), N.scroll.rec || 0), ie = N.progress, Ie = n && n.progress()), de && [
					de,
					R,
					z,
					B
				].forEach(function(e) {
					return e.style.display = r ? "none" : "block";
				}), r && (ec = N, N.update(r)), !d || y && N.isActive || (r ? iu(d, ve, he) : au(d, ve, dl(d), we)), r || N.update(r), ec = i, N.isReverted = r);
			}, N.refresh = function(r, i, a, o) {
				if (!ec && N.enabled || i) {
					if (d && r && Tc) xl(e, "scrollEnd", Rl);
					else {
						!Gl && te && te(N), ec = N, ae.tween && !a && (ae.tween.kill(), ae.tween = 0), je && je.pause(), p && n && (n.revert({ kill: !1 }).invalidate(), n.getChildren ? n.getChildren(!0, !0, !1).forEach(function(e) {
							return e.vars.immediateRender && e.render(0, !0, !0);
						}) : n.vars.immediateRender && n.render(0, !0, !0)), N.isReverted || N.revert(!0, !0), N._subPinOffset = !1;
						var s = P(), l = ne(), m = x ? x.duration() : Vc(E, w), h = me <= .01 || !me, g = 0, _ = o || 0, v = Kc(a) ? a.end : t.end, b = t.endTrigger || u, S = Kc(a) ? a.start : t.start || (t.start === 0 || !u ? 0 : d ? "0 0" : "0 100%"), C = N.pinnedContainer = t.pinnedContainer && Fs(t.pinnedContainer, N), D = u && Math.max(0, Z.indexOf(N)) || 0, A = D, j, oe, se, fe, V, be, Ce, Te, De, Oe, ke, Ae, Me;
						for (M && Kc(a) && (Ae = Y.getProperty(z, w.p), Me = Y.getProperty(B, w.p)); A-- > 0;) be = Z[A], be.end || be.refresh(0, 1) || (ec = N), Ce = be.pin, Ce && (Ce === u || Ce === d || Ce === C) && !be.isReverted && (Oe ||= [], Oe.unshift(be), be.revert(!0, !0)), be !== Z[A] && (D--, A--);
						for (Wc(S) && (S = S(N)), S = Dc(S, "start", N), L = du(S, u, s, w, I(), de, z, N, l, ee, k, m, x, N._startClamp && "_startClamp") || (d ? -.001 : 0), Wc(v) && (v = v(N)), Uc(v) && !v.indexOf("+=") && (~v.indexOf(" ") ? v = (Uc(S) ? S.split(" ")[0] : "") + v : (g = Dl(v.substr(2), s), v = Uc(S) ? S : (x ? Y.utils.mapRange(0, x.duration(), x.scrollTrigger.start, x.scrollTrigger.end, L) : L) + g, b = u)), v = Dc(v, "end", N), ue = Math.max(L, du(v || (b ? "100% 0" : m), b, s, w, I() + g, R, B, N, l, ee, k, m, x, N._endClamp && "_endClamp")) || -.001, g = 0, A = D; A--;) be = Z[A] || {}, Ce = be.pin, Ce && be.start - be._pinPush <= L && !x && be.end > 0 && (j = be.end - (N._startClamp ? Math.max(0, be.start) : be.start), (Ce === u && be.start - be._pinPush < L || Ce === C) && isNaN(S) && (g += j * (1 - be.progress)), Ce === d && (_ += j));
						if (L += g, ue += g, N._startClamp && (N._startClamp += g), N._endClamp && !Gl && (N._endClamp = ue || -.001, ue = Math.min(ue, Vc(E, w))), me = ue - L || (L -= .01) && .001, h && (ie = Y.utils.clamp(0, 1, Y.utils.normalize(L, ue, Fe))), N._pinPush = _, de && g && (j = {}, j[w.a] = "+=" + g, C && (j[w.p] = "-=" + I()), Y.set([de, R], j)), d && !(bc && N.end >= Vc(E, w))) j = dl(d), fe = w === Ps, se = I(), xe = parseFloat(ye(w.a)) + _, !m && ue > 1 && (ke = (O ? Gs.scrollingElement || Ks : E).style, ke = {
							style: ke,
							value: ke["overflow" + w.a.toUpperCase()]
						}, O && dl(qs)["overflow" + w.a.toUpperCase()] !== "scroll" && (ke.style["overflow" + w.a.toUpperCase()] = "scroll")), au(d, ve, j), _e = cu(d), oe = ml(d, !0), Te = k && Ls(E, fe ? Ns : Ps)(), f ? (we = [f + w.os2, me + _ + ul], we.t = ve, A = f === ol ? hl(d, w) + me + _ : 0, A && (we.push(w.d, A + ul), ve.style.flexBasis !== "auto" && (ve.style.flexBasis = A + ul)), su(we), C && Z.forEach(function(e) {
							e.pin === C && e.vars.pinSpacing !== !1 && (e._subPinOffset = !0);
						}), k && I(Fe)) : (A = hl(d, w), A && ve.style.flexBasis !== "auto" && (ve.style.flexBasis = A + ul)), k && (V = {
							top: oe.top + (fe ? se - L : Te) + ul,
							left: oe.left + (fe ? Te : se - L) + ul,
							boxSizing: "border-box",
							position: "fixed"
						}, V[el] = V["max" + cl] = Math.ceil(oe.width) + ul, V[tl] = V["max" + ll] = Math.ceil(oe.height) + ul, V[sl] = V[sl + il] = V[sl + nl] = V[sl + al] = V[sl + rl] = "0", V[ol] = j[ol], V[ol + il] = j[ol + il], V[ol + nl] = j[ol + nl], V[ol + al] = j[ol + al], V[ol + rl] = j[ol + rl], ge = lu(he, V, y), Gl && I(0)), n ? (De = n._initted, cc(1), n.render(n.duration(), !0, !0), Se = ye(w.a) - xe + me + _, Ee = Math.abs(me - Se) > 1, k && Ee && ge.splice(ge.length - 2, 2), n.render(0, !0, !0), De || n.invalidate(!0), n.parent || n.totalTime(n.totalTime()), cc(0)) : Se = me, ke && (ke.value ? ke.style["overflow" + w.a.toUpperCase()] = ke.value : ke.style.removeProperty("overflow-" + w.a));
						else if (u && I() && !x) for (oe = u.parentNode; oe && oe !== qs;) oe._pinOffset && (L -= oe._pinOffset, ue -= oe._pinOffset), oe = oe.parentNode;
						Oe && Oe.forEach(function(e) {
							return e.revert(!1, !0);
						}), N.start = L, N.end = ue, ce = le = Gl ? Fe : I(), x || Gl || yc || (ce < Fe && I(Fe), N.scroll.rec = 0), N.revert(!1, !0), F = Cc(), Pe && (re = -1, Pe.restart(!0)), ec = 0, n && T && (n._initted || Ie) && n.progress() !== Ie && n.progress(Ie || 0, !0).render(n.time(), !0, !0), (h || ie !== N.progress || x || p || n && !n._initted) && (n && !T && (n._initted || ie || n.vars.immediateRender !== !1) && n.totalProgress(x && L < -.001 && !ie ? Y.utils.normalize(L, ue, 0) : ie, !0), N.progress = h || (ce - L) / me === ie ? 0 : ie), d && f && (ve._pinOffset = Math.round(N.progress * Se)), je && je.invalidate(), isNaN(Ae) || (Ae -= Y.getProperty(z, w.p), Me -= Y.getProperty(B, w.p), hu(z, w, Ae), hu(de, w, Ae - (o || 0)), hu(B, w, Me), hu(R, w, Me - (o || 0))), h && !Gl && N.update(), c && !Gl && !pe && (pe = !0, c(N), pe = !1);
					}
				}
			}, N.getVelocity = function() {
				return (I() - le) / (Cc() - Qs) * 1e3 || 0;
			}, N.endAnimation = function() {
				qc(N.callbackAnimation), n && (je ? je.progress(1) : n.paused() ? T || qc(n, N.direction < 0, 1) : qc(n, n.reversed()));
			}, N.labelToScroll = function(e) {
				return n && n.labels && (L || N.refresh() || L) + n.labels[e] / n.duration() * me || 0;
			}, N.getTrailing = function(e) {
				var t = Z.indexOf(N), n = N.direction > 0 ? Z.slice(0, t).reverse() : Z.slice(t + 1);
				return (Uc(e) ? n.filter(function(t) {
					return t.vars.preventOverlaps === e;
				}) : n).filter(function(e) {
					return N.direction > 0 ? e.end <= L : e.start >= ue;
				});
			}, N.update = function(e, t, r) {
				if (!x || r || e) {
					var o = Gl === !0 ? Fe : N.scroll(), c = e ? 0 : (o - L) / me, u = c < 0 ? 0 : c > 1 ? 1 : c || 0, p = N.progress, h, g, b, D, O, M, ee, te;
					if (t && (le = ce, ce = x ? I() : o, v && (Ae = ke, ke = n && !T ? n.totalProgress() : u)), m && d && !ec && !Sc && Tc && (!u && L < o + (o - le) / (Cc() - Qs) * m ? u = 1e-4 : u === 1 && ue > o + (o - le) / (Cc() - Qs) * m && (u = .9999)), u !== p && N.enabled) {
						if (h = N.isActive = !!u && u < 1, g = !!p && p < 1, M = h !== g, O = M || !!u != !!p, N.direction = u > p ? 1 : -1, N.progress = u, O && !ec && (b = u && !p ? 0 : u === 1 ? 1 : p === 1 ? 2 : 3, T && (D = !M && j[b + 1] !== "none" && j[b + 1] || j[b], te = n && (D === "complete" || D === "reset" || D in n))), C && (M || te) && (te || l || !n) && (Wc(C) ? C(N) : N.getTrailing(C).forEach(function(e) {
							return e.endAnimation();
						})), T || (je && !ec && !Sc ? (je._dp._time - je._start !== je._time && je.render(je._dp._time - je._start), je.resetTo ? je.resetTo("totalProgress", u, n._tTime / n._tDur) : (je.vars.totalProgress = u, je.invalidate().restart())) : n && n.totalProgress(u, !!(ec && (F || e)))), d) {
							if (e && f && (ve.style[f + w.os2] = Ce), !k) be(Nc(xe + Se * u));
							else if (O) {
								if (ee = !e && u > p && ue + 1 > o && o + 1 >= Vc(E, w), y) {
									if (!e && (h || ee)) {
										var P = ml(d, !0), ne = o - L;
										pu(d, qs, P.top + (w === Ps ? ne : 0) + ul, P.left + (w === Ps ? 0 : ne) + ul);
									} else pu(d, ve);
								}
								su(h || ee ? ge : _e), Ee && u < 1 && h || be(xe + (u === 1 && !ee ? Se : 0));
							}
						}
						v && !ae.tween && !ec && !Sc && Pe.restart(!0), a && (M || _ && u && (u < 1 || !xc)) && Xs(a.targets).forEach(function(e) {
							return e.classList[h || _ ? "add" : "remove"](a.className);
						}), i && !T && !e && i(N), O && !ec ? (T && (te && (D === "complete" ? n.pause().totalProgress(1) : D === "reset" ? n.restart(!0).pause() : D === "restart" ? n.restart(!0) : n[D]()), i && i(N)), (M || !xc) && (s && M && Jc(N, s), A[b] && Jc(N, A[b]), _ && (u === 1 ? N.kill(!1, 1) : A[b] = 0), M || (b = u === 1 ? 1 : 3, A[b] && Jc(N, A[b]))), S && !h && Math.abs(N.getVelocity()) > (Gc(S) ? S : 2500) && (qc(N.callbackAnimation), je ? je.progress(1) : qc(n, D === "reverse" ? 1 : !u, 1))) : T && i && !ec && i(N);
					}
					if (De) {
						var re = x ? o / x.duration() * (x._caScrollDist || 0) : o;
						Te(re + +!!z._isFlipped), De(re);
					}
					Le && Le(-o / x.duration() * (x._caScrollDist || 0));
				}
			}, N.enable = function(t, n) {
				N.enabled || (N.enabled = !0, xl(E, "resize", Fl), O || xl(E, "scroll", Nl), te && xl(e, "refreshInit", te), t !== !1 && (N.progress = ie = 0, ce = le = re = I()), n !== !1 && N.refresh());
			}, N.getTween = function(e) {
				return e && ae ? ae.tween : je;
			}, N.setPositions = function(e, t, n, r) {
				if (x) {
					var i = x.scrollTrigger, a = x.duration(), o = i.end - i.start;
					e = i.start + o * e / a, t = i.start + o * t / a;
				}
				N.refresh(!1, !1, {
					start: Oc(e, n && !!N._startClamp),
					end: Oc(t, n && !!N._endClamp)
				}, r), N.update();
			}, N.adjustPinSpacing = function(e) {
				if (we && e) {
					var t = we.indexOf(w.d) + 1;
					we[t] = parseFloat(we[t]) + e + ul, we[1] = parseFloat(we[1]) + e + ul, su(we);
				}
			}, N.disable = function(t, n) {
				if (t !== !1 && N.revert(!0, !0), N.enabled && (N.enabled = N.isActive = !1, n || je && je.pause(), Fe = 0, oe && (oe.uncache = 1), te && Sl(e, "refreshInit", te), Pe && (Pe.pause(), ae.tween && ae.tween.kill() && (ae.tween = 0)), !O)) {
					for (var r = Z.length; r--;) if (Z[r].scroller === E && Z[r] !== N) return;
					Sl(E, "resize", Fl), O || Sl(E, "scroll", Nl);
				}
			}, N.kill = function(e, r) {
				N.disable(e, r), je && !r && je.kill(), o && delete Al[o];
				var i = Z.indexOf(N);
				i >= 0 && Z.splice(i, 1), i === rc && $l > 0 && rc--, i = 0, Z.forEach(function(e) {
					return e.scroller === N.scroller && (i = 1);
				}), i || Gl || yc || (N.scroll.rec = 0), n && (n.scrollTrigger = null, e && n.revert({ kill: !1 }), r || n.kill()), de && [
					de,
					R,
					z,
					B
				].forEach(function(e) {
					return e.parentNode && e.parentNode.removeChild(e);
				}), eu === N && (eu = 0), d && (oe && (oe.uncache = 1), i = 0, Z.forEach(function(e) {
					return e.pin === d && i++;
				}), i || (oe.spacer = 0)), t.onKill && t.onKill(N);
			}, Z.push(N), N.enable(!1, !1), Re && Re(N), n && n.add && !me) {
				var He = N.update;
				N.update = function() {
					N.update = He, J.cache++, L || ue || N.refresh();
				}, Y.delayedCall(.01, N.update), me = .01, L = ue = 0;
			} else N.refresh();
			d && Jl();
		}
	}, e.register = function(t) {
		return Ws ||= (Y = t || Fc(), Pc() && window.document && e.enable(), Ec), Ws;
	}, e.defaults = function(e) {
		if (e) for (var t in e) Tl[t] = e[t];
		return Tl;
	}, e.disable = function(e, t) {
		Ec = 0, Z.forEach(function(n) {
			return n[t ? "kill" : "disable"](e);
		}), Sl(X, "wheel", Nl), Sl(Gs, "scroll", Nl), clearInterval($s), Sl(Gs, "touchcancel", Mc), Sl(qs, "touchstart", Mc), bl(Sl, Gs, "pointerdown,touchstart,mousedown", Ac), bl(Sl, Gs, "pointerup,touchend,mouseup", jc), Ys.kill(), Hc(Sl);
		for (var n = 0; n < J.length; n += 3) Cl(Sl, J[n], J[n + 1]), Cl(Sl, J[n], J[n + 2]);
	}, e.enable = function() {
		if (X = window, Gs = document, Ks = Gs.documentElement, qs = Gs.body, Y) {
			if (Xs = Y.utils.toArray, Zs = Y.utils.clamp, hc = Y.core.context || Mc, cc = Y.core.suppressOverwrites || Mc, gc = X.history.scrollRestoration || "auto", Ql = X.pageYOffset || 0, Y.core.globals("ScrollTrigger", e), qs) {
				Ec = 1, _c = document.createElement("div"), _c.style.height = "100vh", _c.style.position = "absolute", Yl(), kc(), Us.register(Y), e.isTouch = Us.isTouch, mc = Us.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), dc = Us.isTouch === 1, xl(X, "wheel", Nl), Js = [
					X,
					Gs,
					Ks,
					qs
				], Y.matchMedia ? (e.matchMedia = function(e) {
					var t = Y.matchMedia(), n;
					for (n in e) t.add(n, e[n]);
					return t;
				}, Y.addEventListener("matchMediaInit", function() {
					Hl(), Ul();
				}), Y.addEventListener("matchMediaRevert", function() {
					return Vl();
				}), Y.addEventListener("matchMedia", function() {
					Zl(0, 1), zl("matchMedia");
				}), Y.matchMedia().add("(orientation: portrait)", function() {
					return Pl(), Pl;
				})) : console.warn("Requires GSAP 3.11.0 or later"), Pl(), xl(Gs, "scroll", Nl);
				var t = qs.hasAttribute("style"), n = qs.style, r = n.borderTopStyle, i = Y.core.Animation.prototype, a, o;
				for (i.revert || Object.defineProperty(i, "revert", { value: function() {
					return this.time(-.01, !0);
				} }), n.borderTopStyle = "solid", a = ml(qs), Ps.m = Math.round(a.top + Ps.sc()) || 0, Ns.m = Math.round(a.left + Ns.sc()) || 0, r ? n.borderTopStyle = r : n.removeProperty("border-top-style"), t || (qs.setAttribute("style", ""), qs.removeAttribute("style")), $s = setInterval(Ml, 250), Y.delayedCall(.5, function() {
					return Sc = 0;
				}), xl(Gs, "touchcancel", Mc), xl(qs, "touchstart", Mc), bl(xl, Gs, "pointerdown,touchstart,mousedown", Ac), bl(xl, Gs, "pointerup,touchend,mouseup", jc), nc = Y.utils.checkPrefix("transform"), ru.push(nc), Ws = Cc(), Ys = Y.delayedCall(.2, Zl).pause(), oc = [
					Gs,
					"visibilitychange",
					function() {
						var e = X.innerWidth, t = X.innerHeight;
						Gs.hidden ? (ic = e, ac = t) : (ic !== e || ac !== t) && Fl();
					},
					Gs,
					"DOMContentLoaded",
					Zl,
					X,
					"load",
					Zl,
					X,
					"resize",
					Fl
				], Hc(xl), Z.forEach(function(e) {
					return e.enable(0, 1);
				}), o = 0; o < J.length; o += 3) Cl(Sl, J[o], J[o + 1]), Cl(Sl, J[o], J[o + 2]);
			} else Gs && Gs.addEventListener("DOMContentLoaded", function t() {
				e.enable(), Gs.removeEventListener("DOMContentLoaded", t);
			});
		}
	}, e.config = function(t) {
		"limitCallbacks" in t && (xc = !!t.limitCallbacks);
		var n = t.syncInterval;
		n && clearInterval($s) || ($s = n) && setInterval(Ml, n), "ignoreMobileResize" in t && (dc = e.isTouch === 1 && t.ignoreMobileResize), "autoRefreshEvents" in t && (Hc(Sl) || Hc(xl, t.autoRefreshEvents || "none"), lc = (t.autoRefreshEvents + "").indexOf("resize") === -1);
	}, e.scrollerProxy = function(e, t) {
		var n = Fs(e), r = J.indexOf(n), i = Ic(n);
		~r && J.splice(r, i ? 6 : 2), t && (i ? xs.unshift(X, t, qs, t, Ks, t) : xs.unshift(n, t));
	}, e.clearMatchMedia = function(e) {
		Z.forEach(function(t) {
			return t._ctx && t._ctx.query === e && t._ctx.kill(!0, !0);
		});
	}, e.isInViewport = function(e, t, n) {
		var r = (Uc(e) ? Fs(e) : e).getBoundingClientRect(), i = r[n ? el : tl] * t || 0;
		return n ? r.right - i > 0 && r.left + i < X.innerWidth : r.bottom - i > 0 && r.top + i < X.innerHeight;
	}, e.positionInViewport = function(e, t, n) {
		Uc(e) && (e = Fs(e));
		var r = e.getBoundingClientRect(), i = r[n ? el : tl], a = t == null ? i / 2 : t in El ? El[t] * i : ~t.indexOf("%") ? parseFloat(t) * i / 100 : parseFloat(t) || 0;
		return n ? (r.left + a) / X.innerWidth : (r.top + a) / X.innerHeight;
	}, e.killAll = function(e) {
		if (Z.slice(0).forEach(function(e) {
			return e.vars.id !== "ScrollSmoother" && e.kill();
		}), e !== !0) {
			var t = Il.killAll || [];
			Il = {}, t.forEach(function(e) {
				return e();
			});
		}
	}, e;
}();
Q.version = "3.15.1", Q.saveStyles = function(e) {
	return e ? Xs(e).forEach(function(e) {
		if (e && e.style) {
			var t = Bl.indexOf(e);
			t >= 0 && Bl.splice(t, 5), Bl.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), Y.core.getCache(e), hc());
		}
	}) : Bl;
}, Q.revert = function(e, t) {
	return Ul(!e, t);
}, Q.create = function(e, t) {
	return new Q(e, t);
}, Q.refresh = function(e) {
	return e ? Fl(!0) : (Ws || Q.register()) && Zl(!0);
}, Q.update = function(e) {
	return ++J.cache && tu(e === !0 ? 2 : 0);
}, Q.clearScrollMemory = Wl, Q.maxScroll = function(e, t) {
	return Vc(e, t ? Ns : Ps);
}, Q.getScrollFunc = function(e, t) {
	return Ls(Fs(e), t ? Ns : Ps);
}, Q.getById = function(e) {
	return Al[e];
}, Q.getAll = function() {
	return Z.filter(function(e) {
		return e.vars.id !== "ScrollSmoother";
	});
}, Q.isScrolling = function() {
	return !!Tc;
}, Q.snapDirectional = vl, Q.addEventListener = function(e, t) {
	var n = Il[e] || (Il[e] = []);
	~n.indexOf(t) || n.push(t);
}, Q.removeEventListener = function(e, t) {
	var n = Il[e], r = n && n.indexOf(t);
	r >= 0 && n.splice(r, 1);
}, Q.batch = function(e, t) {
	var n = [], r = {}, i = t.interval || .016, a = t.batchMax || 1e9, o = function(e, t) {
		var n = [], r = [], o = Y.delayedCall(i, function() {
			t(n, r), n = [], r = [];
		}).pause();
		return function(e) {
			n.length || o.restart(!0), n.push(e.trigger), r.push(e), a <= n.length && o.progress(1);
		};
	}, s;
	for (s in t) r[s] = s.substr(0, 2) === "on" && Wc(t[s]) && s !== "onRefreshInit" ? o(s, t[s]) : t[s];
	return Wc(a) && (a = a(), xl(Q, "refresh", function() {
		return a = t.batchMax();
	})), Xs(e).forEach(function(e) {
		var t = {};
		for (s in r) t[s] = r[s];
		t.trigger = e, n.push(Q.create(t));
	}), n;
};
var _u = function(e, t, n, r) {
	return t > r ? e(r) : t < 0 && e(0), n > r ? (r - t) / (n - t) : n < 0 ? t / (t - n) : 1;
}, vu = function e(t, n) {
	n === !0 ? t.style.removeProperty("touch-action") : t.style.touchAction = n === !0 ? "auto" : n ? "pan-" + n + (Us.isTouch ? " pinch-zoom" : "") : "none", t === Ks && e(qs, n);
}, yu = {
	auto: 1,
	scroll: 1
}, bu = function(e) {
	var t = e.event, n = e.target, r = e.axis, i = (t.changedTouches ? t.changedTouches[0] : t).target, a = i._gsap || Y.core.getCache(i), o = Cc(), s;
	if (!a._isScrollT || o - a._isScrollT > 2e3) {
		for (; i && i !== qs && (i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth || !(yu[(s = dl(i)).overflowY] || yu[s.overflowX]));) i = i.parentNode;
		a._isScroll = i && i !== n && !Ic(i) && (yu[(s = dl(i)).overflowY] || yu[s.overflowX]), a._isScrollT = o;
	}
	(a._isScroll || r === "x") && (t.stopPropagation(), t._gsapAllow = !0);
}, xu = function(e, t, n, r) {
	return Us.create({
		target: e,
		capture: !0,
		debounce: !1,
		lockAxis: !0,
		type: t,
		onWheel: r &&= bu,
		onPress: r,
		onDrag: r,
		onScroll: r,
		onEnable: function() {
			return n && xl(Gs, Us.eventTypes[0], wu, !1, !0);
		},
		onDisable: function() {
			return Sl(Gs, Us.eventTypes[0], wu, !0);
		}
	});
}, Su = /(input|label|select|textarea)/i, Cu, wu = function(e) {
	var t = Su.test(e.target.tagName);
	(t || Cu) && (e._gsapAllow = !0, Cu = t);
}, Tu = function(e) {
	Kc(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
	var t = e, n = t.normalizeScrollX, r = t.momentum, i = t.allowNestedScroll, a = t.onRelease, o, s, c = Fs(e.target) || Ks, l = Y.core.globals().ScrollSmoother, u = l && l.get(), d = mc && (e.content && Fs(e.content) || u && e.content !== !1 && !u.smooth() && u.content()), f = Ls(c, Ps), p = Ls(c, Ns), m = 1, h = (Us.isTouch && X.visualViewport ? X.visualViewport.scale * X.visualViewport.width : X.outerWidth) / X.innerWidth, g = 0, _ = Wc(r) ? function() {
		return r(o);
	} : function() {
		return r || 2.8;
	}, v, y, b = xu(c, e.type, !0, i), x = function() {
		return y = !1;
	}, S = Mc, C = Mc, w = function() {
		s = Vc(c, Ps), C = Zs(+!!mc, s), n && (S = Zs(0, Vc(c, Ns))), v = Kl;
	}, T = function() {
		d._gsap.y = Nc(parseFloat(d._gsap.y) + f.offset) + "px", d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(d._gsap.y) + ", 0, 1)", f.offset = f.cacheID = 0;
	}, E = function() {
		if (y) {
			requestAnimationFrame(x);
			var e = Nc(o.deltaY / 2), t = C(f.v - e);
			if (d && t !== f.v + f.offset) {
				f.offset = t - f.v;
				var n = Nc((parseFloat(d && d._gsap.y) || 0) - f.offset);
				d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + n + ", 0, 1)", d._gsap.y = n + "px", f.cacheID = J.cache, tu();
			}
			return !0;
		}
		f.offset && T(), y = !0;
	}, D, O, k, A, j = function() {
		w(), D.isActive() && D.vars.scrollY > s && (f() > s ? D.progress(1) && f(s) : D.resetTo("scrollY", s));
	};
	return d && Y.set(d, { y: "+=0" }), e.ignoreCheck = function(e) {
		return mc && e.type === "touchmove" && E(e) || m > 1.05 && e.type !== "touchstart" || o.isGesturing || e.touches && e.touches.length > 1;
	}, e.onPress = function() {
		y = !1;
		var e = m;
		m = Nc((X.visualViewport && X.visualViewport.scale || 1) / h), D.pause(), e !== m && vu(c, m > 1.01 || !n && "x"), O = p(), k = f(), w(), v = Kl;
	}, e.onRelease = e.onGestureStart = function(e, t) {
		if (f.offset && T(), !t) A.restart(!0);
		else {
			J.cache++;
			var r = _(), i, o;
			n && (i = p(), o = i + r * .05 * -e.velocityX / .227, r *= _u(p, i, o, Vc(c, Ns)), D.vars.scrollX = S(o)), i = f(), o = i + r * .05 * -e.velocityY / .227, r *= _u(f, i, o, Vc(c, Ps)), D.vars.scrollY = C(o), D.invalidate().duration(r).play(.01), (mc && D.vars.scrollY >= s || i >= s - 1) && Y.to({}, {
				onUpdate: j,
				duration: r
			});
		}
		a && a(e);
	}, e.onWheel = function() {
		D._ts && D.pause(), Cc() - g > 1e3 && (v = 0, g = Cc());
	}, e.onChange = function(e, t, r, i, a) {
		if (Kl !== v && w(), t && n && p(S(i[2] === t ? O + (e.startX - e.x) : p() + t - i[1])), r) {
			f.offset && T();
			var o = a[2] === r, s = o ? k + e.startY - e.y : f() + r - a[1], c = C(s);
			o && s !== c && (k += c - s), f(c);
		}
		(r || t) && tu();
	}, e.onEnable = function() {
		vu(c, !n && "x"), Q.addEventListener("refresh", j), xl(X, "resize", j), f.smooth &&= (f.target.style.scrollBehavior = "auto", p.smooth = !1), b.enable();
	}, e.onDisable = function() {
		vu(c, !0), Sl(X, "resize", j), Q.removeEventListener("refresh", j), b.kill();
	}, e.lockAxis = e.lockAxis !== !1, o = new Us(e), o.iOS = mc, mc && !f() && f(1), mc && Y.ticker.add(Mc), A = o._dc, D = Y.to(o, {
		ease: "power4",
		paused: !0,
		inherit: !1,
		scrollX: n ? "+=0.1" : "+=0",
		scrollY: "+=0.1",
		modifiers: { scrollY: mu(f, f(), function() {
			return D.pause();
		}) },
		onUpdate: tu,
		onComplete: A.vars.onComplete
	}), o;
};
Q.sort = function(e) {
	if (Wc(e)) return Z.sort(e);
	var t = X.pageYOffset || 0;
	return Q.getAll().forEach(function(e) {
		return e._sortY = e.trigger ? t + e.trigger.getBoundingClientRect().top : e.start + X.innerHeight;
	}), Z.sort(e || function(e, t) {
		return (e.vars.refreshPriority || 0) * -1e6 + (e.vars.containerAnimation ? 1e6 : e._sortY) - ((t.vars.containerAnimation ? 1e6 : t._sortY) + (t.vars.refreshPriority || 0) * -1e6);
	});
}, Q.observe = function(e) {
	return new Us(e);
}, Q.normalizeScroll = function(e) {
	if (e === void 0) return uc;
	if (e === !0 && uc) return uc.enable();
	if (e === !1) uc && uc.kill(), uc = e;
	else {
		var t = e instanceof Us ? e : Tu(e);
		return uc && uc.target === t.target && uc.kill(), Ic(t.target) && (uc = t), t;
	}
}, Q.core = {
	_getVelocityProp: Rs,
	_inputObserver: xu,
	_scrollers: J,
	_proxies: xs,
	bridge: {
		ss: function() {
			Tc || zl("scrollStart"), Tc = Cc();
		},
		ref: function() {
			return ec;
		}
	}
}, Fc() && Y.registerPlugin(Q);
// node_modules/gsap/utils/paths.js
var Eu = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, Du = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, Ou = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi, ku = /(^[#\.][a-z]|[a-y][a-z])/i, Au = Math.PI / 180, ju = 180 / Math.PI, Mu = Math.sin, Nu = Math.cos, Pu = Math.abs, Fu = Math.sqrt, Iu = Math.atan2, Lu = 1e8, Ru = function(e) {
	return typeof e == "string";
}, zu = function(e) {
	return typeof e == "number";
}, Bu = function(e) {
	return e === void 0;
}, Vu = {}, Hu = {}, Uu = 1e5, Wu = function(e) {
	return Math.round((e + Lu) % 1 * Uu) / Uu || (e < 0 ? 0 : 1);
}, Gu = function(e) {
	return Math.round(e * Uu) / Uu || 0;
}, Ku = function(e) {
	return Math.round(e * 1e10) / 1e10 || 0;
}, qu = function(e) {
	return e.closed = Math.abs(e[0] - e[e.length - 2]) < .001 && Math.abs(e[1] - e[e.length - 1]) < .001;
}, Ju = function(e, t, n, r) {
	var i = e[t], a = r === 1 ? 6 : ud(i, n, r);
	if ((a || !r) && a + n + 2 < i.length) return e.splice(t, 0, i.slice(0, n + a + 2)), i.splice(0, n + a), 1;
}, Yu = function(e, t, n) {
	var r = e.length, i = ~~(n * r);
	if (e[i] > t) {
		for (; --i && e[i] > t;);
		i < 0 && (i = 0);
	} else for (; e[++i] < t && i < r;);
	return i < r ? i : r - 1;
}, Xu = function(e, t) {
	var n = e.length;
	for (t || e.reverse(); n--;) e[n].reversed || td(e[n]);
}, Zu = function(e, t) {
	return t.totalLength = e.totalLength, e.samples ? (t.samples = e.samples.slice(0), t.lookup = e.lookup.slice(0), t.minLength = e.minLength, t.resolution = e.resolution) : e.totalPoints && (t.totalPoints = e.totalPoints), t;
}, Qu = function(e, t) {
	var n = e.length, r = e[n - 1] || [], i = r.length;
	n && t[0] === r[i - 2] && t[1] === r[i - 1] && (t = r.concat(t.slice(2)), n--), e[n] = t;
};
function $u(e) {
	e = Ru(e) && ku.test(e) && document.querySelector(e) || e;
	var t = e.getAttribute ? e : 0, n;
	return t && (e = e.getAttribute("d")) ? (t._gsPath ||= {}, n = t._gsPath[e], n && !n._dirty ? n : t._gsPath[e] = hd(e)) : e ? Ru(e) ? hd(e) : zu(e[0]) ? [e] : e : console.warn("Expecting a <path> element or an SVG path data string");
}
function ed(e) {
	for (var t = [], n = 0; n < e.length; n++) t[n] = Zu(e[n], e[n].slice(0));
	return Zu(e, t);
}
function td(e) {
	var t = 0, n;
	for (e.reverse(); t < e.length; t += 2) n = e[t], e[t] = e[t + 1], e[t + 1] = n;
	e.reversed = !e.reversed;
}
var nd = function(e, t) {
	var n = document.createElementNS("http://www.w3.org/2000/svg", "path"), r = [].slice.call(e.attributes), i = r.length, a;
	for (t = "," + t + ","; --i > -1;) a = r[i].nodeName.toLowerCase(), t.indexOf("," + a + ",") < 0 && n.setAttributeNS(null, a, r[i].nodeValue);
	return n;
}, rd = {
	rect: "rx,ry,x,y,width,height",
	circle: "r,cx,cy",
	ellipse: "rx,ry,cx,cy",
	line: "x1,x2,y1,y2"
}, id = function(e, t) {
	for (var n = t ? t.split(",") : [], r = {}, i = n.length; --i > -1;) r[n[i]] = +e.getAttribute(n[i]) || 0;
	return r;
};
function ad(e, t) {
	var n = e.tagName.toLowerCase(), r = .552284749831, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
	return n === "path" || !e.getBBox ? e : (l = nd(e, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"), T = id(e, rd[n]), n === "rect" ? (s = T.rx, c = T.ry || s, a = T.x, o = T.y, p = T.width - s * 2, m = T.height - c * 2, s || c ? (h = a + s * (1 - r), g = a + s, _ = g + p, v = _ + s * r, y = _ + s, b = o + c * (1 - r), x = o + c, S = x + m, C = S + c * r, w = S + c, i = "M" + y + "," + x + " V" + S + " C" + [
		y,
		C,
		v,
		w,
		_,
		w,
		_ - (_ - g) / 3,
		w,
		g + (_ - g) / 3,
		w,
		g,
		w,
		h,
		w,
		a,
		C,
		a,
		S,
		a,
		S - (S - x) / 3,
		a,
		x + (S - x) / 3,
		a,
		x,
		a,
		b,
		h,
		o,
		g,
		o,
		g + (_ - g) / 3,
		o,
		_ - (_ - g) / 3,
		o,
		_,
		o,
		v,
		o,
		y,
		b,
		y,
		x
	].join(",") + "z") : i = "M" + (a + p) + "," + o + " v" + m + " h" + -p + " v" + -m + " h" + p + "z") : n === "circle" || n === "ellipse" ? (n === "circle" ? (s = c = T.r, d = s * r) : (s = T.rx, c = T.ry, d = c * r), a = T.cx, o = T.cy, u = s * r, i = "M" + (a + s) + "," + o + " C" + [
		a + s,
		o + d,
		a + u,
		o + c,
		a,
		o + c,
		a - u,
		o + c,
		a - s,
		o + d,
		a - s,
		o,
		a - s,
		o - d,
		a - u,
		o - c,
		a,
		o - c,
		a + u,
		o - c,
		a + s,
		o - d,
		a + s,
		o
	].join(",") + "z") : n === "line" ? i = "M" + T.x1 + "," + T.y1 + " L" + T.x2 + "," + T.y2 : (n === "polyline" || n === "polygon") && (f = (e.getAttribute("points") + "").match(Du) || [], a = f.shift(), o = f.shift(), i = "M" + a + "," + o + " L" + f.join(","), n === "polygon" && (i += "," + a + "," + o + "z")), l.setAttribute("d", vd(l._gsRawPath = hd(i))), t && e.parentNode && (e.parentNode.insertBefore(l, e), e.parentNode.removeChild(e)), l);
}
function od(e, t, n) {
	var r = e[t], i = e[t + 2], a = e[t + 4], o;
	return r += (i - r) * n, i += (a - i) * n, r += (i - r) * n, o = i + (a + (e[t + 6] - a) * n - i) * n - r, r = e[t + 1], i = e[t + 3], a = e[t + 5], r += (i - r) * n, i += (a - i) * n, r += (i - r) * n, Gu(Iu(i + (a + (e[t + 7] - a) * n - i) * n - r, o) * ju);
}
function sd(e, t, n) {
	n = Bu(n) ? 1 : Ku(n) || 0, t = Ku(t) || 0;
	var r = Math.max(0, ~~(Pu(n - t) - 1e-8)), i = ed(e);
	if (t > n && (t = 1 - t, n = 1 - n, Xu(i), i.totalLength = 0), t < 0 || n < 0) {
		var a = Math.abs(~~Math.min(t, n)) + 1;
		t += a, n += a;
	}
	i.totalLength || ld(i);
	var o = n > 1, s = dd(i, t, Vu, !0), c = dd(i, n, Hu), l = c.segment, u = s.segment, d = c.segIndex, f = s.segIndex, p = c.i, m = s.i, h = f === d, g = p === m && h, _, v, y, b, x, S, C, w;
	if (o || r) {
		for (_ = d < f || h && p < m || g && c.t < s.t, Ju(i, f, m, s.t) && (f++, _ || (d++, g ? (c.t = (c.t - s.t) / (1 - s.t), p = 0) : h && (p -= m))), Math.abs(1 - (n - t)) < 1e-5 ? d = f - 1 : !c.t && d ? d-- : Ju(i, d, p, c.t) && _ && f++, s.t === 1 && (f = (f + 1) % i.length), x = [], S = i.length, C = 1 + S * r, w = f, C += (S - f + d) % S, b = 0; b < C; b++) Qu(x, i[w++ % S]);
		i = x;
	} else if (y = c.t === 1 ? 6 : ud(l, p, c.t), t !== n) for (v = ud(u, m, g ? s.t / c.t : s.t), h && (y += v), l.splice(p + y + 2), (v || m) && u.splice(0, m + v), b = i.length; b--;) (b < f || b > d) && i.splice(b, 1);
	else l.angle = od(l, p + y, 0), p += y, s = l[p], c = l[p + 1], l.length = l.totalLength = 0, l.totalPoints = i.totalPoints = 8, l.push(s, c, s, c, s, c, s, c);
	return i.totalLength = 0, i;
}
function cd(e, t, n) {
	t ||= 0, e.samples || (e.samples = [], e.lookup = []);
	var r = ~~e.resolution || 12, i = 1 / r, a = n ? t + n * 6 + 1 : e.length, o = e[t], s = e[t + 1], c = t ? t / 6 * r : 0, l = e.samples, u = e.lookup, d = (t ? e.minLength : Lu) || Lu, f = l[c + n * r - 1], p = t ? l[c - 1] : 0, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
	for (l.length = u.length = 0, h = t + 2; h < a; h += 6) {
		if (g = e[h + 4] - o, _ = e[h + 2] - o, v = e[h] - o, x = e[h + 5] - s, S = e[h + 3] - s, C = e[h + 1] - s, y = b = w = T = 0, Pu(g) < .01 && Pu(x) < .01 && Pu(v) + Pu(C) < .01) e.length > 8 && (e.splice(h, 6), h -= 6, a -= 6);
		else for (m = 1; m <= r; m++) D = i * m, E = 1 - D, y = b - (b = (D * D * g + 3 * E * (D * _ + E * v)) * D), w = T - (T = (D * D * x + 3 * E * (D * S + E * C)) * D), k = Fu(w * w + y * y), k < d && (d = k), p += k, l[c++] = p;
		o += g, s += x;
	}
	if (f) for (f -= p; c < l.length; c++) l[c] += f;
	if (l.length && d) {
		if (e.totalLength = A = l[l.length - 1] || 0, e.minLength = d, A / d < 9999) for (k = O = 0, m = 0; m < A; m += d) u[k++] = l[O] < m ? ++O : O;
	} else e.totalLength = l[0] = 0;
	return t ? p - l[t / 2 - 1] : p;
}
function ld(e, t) {
	for (var n, r, i = n = r = 0; i < e.length; i++) e[i].resolution = ~~t || 12, n += cd(e[i]), r += e[i].length;
	return e.totalPoints = r, e.totalLength = n, e;
}
function ud(e, t, n) {
	if (n <= 0 || n >= 1) return 0;
	var r = e[t], i = e[t + 1], a = e[t + 2], o = e[t + 3], s = e[t + 4], c = e[t + 5], l = e[t + 6], u = e[t + 7], d = r + (a - r) * n, f = a + (s - a) * n, p = i + (o - i) * n, m = o + (c - o) * n, h = d + (f - d) * n, g = p + (m - p) * n, _ = s + (l - s) * n, v = c + (u - c) * n;
	return f += (_ - f) * n, m += (v - m) * n, e.splice(t + 2, 4, Gu(d), Gu(p), Gu(h), Gu(g), Gu(h + (f - h) * n), Gu(g + (m - g) * n), Gu(f), Gu(m), Gu(_), Gu(v)), e.samples && e.samples.splice(t / 6 * e.resolution | 0, 0, 0, 0, 0, 0, 0, 0), 6;
}
function dd(e, t, n, r) {
	n ||= {}, e.totalLength || ld(e), (t < 0 || t > 1) && (t = Wu(t));
	var i = 0, a = e[0], o, s, c, l, u, d, f;
	if (!t) f = d = i = 0, a = e[0];
	else if (t === 1) f = 1, i = e.length - 1, a = e[i], d = a.length - 8;
	else {
		if (e.length > 1) {
			for (c = e.totalLength * t, u = d = 0; (u += e[d++].totalLength) < c;) i = d;
			a = e[i], l = u - a.totalLength, t = (c - l) / (u - l) || 0;
		}
		o = a.samples, s = a.resolution, c = a.totalLength * t, d = a.lookup.length ? a.lookup[~~(c / a.minLength)] || 0 : Yu(o, c, t), l = d ? o[d - 1] : 0, u = o[d], u < c && (l = u, u = o[++d]), f = 1 / s * ((c - l) / (u - l) + d % s), d = ~~(d / s) * 6, r && f === 1 && (d + 6 < a.length ? (d += 6, f = 0) : i + 1 < e.length && (d = f = 0, a = e[++i]));
	}
	return n.t = f, n.i = d, n.path = e, n.segment = a, n.segIndex = i, n;
}
function fd(e, t, n, r) {
	var i = e[0], a = r || {}, o, s, c, l, u, d, f, p, m;
	if ((t < 0 || t > 1) && (t = Wu(t)), i.lookup || ld(e), e.length > 1) {
		for (c = e.totalLength * t, u = d = 0; (u += e[d++].totalLength) < c;) i = e[d];
		l = u - i.totalLength, t = (c - l) / (u - l) || 0;
	}
	return o = i.samples, s = i.resolution, c = i.totalLength * t, d = i.lookup.length ? i.lookup[t < 1 ? ~~(c / i.minLength) : i.lookup.length - 1] || 0 : Yu(o, c, t), l = d ? o[d - 1] : 0, u = o[d], u < c && (l = u, u = o[++d]), f = 1 / s * ((c - l) / (u - l) + d % s) || 0, m = 1 - f, d = ~~(d / s) * 6, p = i[d], a.x = Gu((f * f * (i[d + 6] - p) + 3 * m * (f * (i[d + 4] - p) + m * (i[d + 2] - p))) * f + p), a.y = Gu((f * f * (i[d + 7] - (p = i[d + 1])) + 3 * m * (f * (i[d + 5] - p) + m * (i[d + 3] - p))) * f + p), n && (a.angle = i.totalLength ? od(i, d, f >= 1 ? 1 - 1e-9 : f || 1e-9) : i.angle || 0), a;
}
function pd(e, t, n, r, i, a, o) {
	for (var s = e.length, c, l, u, d, f; --s > -1;) for (c = e[s], l = c.length, u = 0; u < l; u += 2) d = c[u], f = c[u + 1], c[u] = d * t + f * r + a, c[u + 1] = d * n + f * i + o;
	return e._dirty = 1, e;
}
function md(e, t, n, r, i, a, o, s, c) {
	if (e !== s || t !== c) {
		n = Pu(n), r = Pu(r);
		var l = i % 360 * Au, u = Nu(l), d = Mu(l), f = Math.PI, p = f * 2, m = (e - s) / 2, h = (t - c) / 2, g = u * m + d * h, _ = -d * m + u * h, v = g * g, y = _ * _, b = v / (n * n) + y / (r * r);
		b > 1 && (n = Fu(b) * n, r = Fu(b) * r);
		var x = n * n, S = r * r, C = (x * S - x * y - S * v) / (x * y + S * v);
		C < 0 && (C = 0);
		var w = (a === o ? -1 : 1) * Fu(C), T = w * (n * _ / r), E = w * -(r * g / n), D = (e + s) / 2, O = (t + c) / 2, k = D + (u * T - d * E), A = O + (d * T + u * E), j = (g - T) / n, M = (_ - E) / r, ee = (-g - T) / n, N = (-_ - E) / r, te = j * j + M * M, P = (M < 0 ? -1 : 1) * Math.acos(j / Fu(te)), ne = (j * N - M * ee < 0 ? -1 : 1) * Math.acos((j * ee + M * N) / Fu(te * (ee * ee + N * N)));
		isNaN(ne) && (ne = f), !o && ne > 0 ? ne -= p : o && ne < 0 && (ne += p), P %= p, ne %= p;
		for (var re = Math.ceil(Pu(ne) / (p / 4)), F = [], ie = ne / re, I = 4 / 3 * Mu(ie / 2) / (1 + Nu(ie / 2)), ae = u * n, oe = d * n, se = d * -r, ce = u * r, le = 0; le < re; le++) i = P + le * ie, g = Nu(i), _ = Mu(i), j = Nu(i += ie), M = Mu(i), F.push(g - I * _, _ + I * g, j + I * M, M - I * j, j, M);
		for (le = 0; le < F.length; le += 2) g = F[le], _ = F[le + 1], F[le] = g * ae + _ * se + k, F[le + 1] = g * oe + _ * ce + A;
		return F[le - 2] = s, F[le - 1] = c, F;
	}
}
function hd(e) {
	var t = (e + "").replace(Ou, function(e) {
		var t = +e;
		return t < 1e-4 && t > -1e-4 ? 0 : t;
	}).match(Eu) || [], n = [], r = 0, i = 0, a = 2 / 3, o = t.length, s = 0, c = "ERROR: malformed path: " + e, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w = function(e, t, n, r) {
		v = (n - e) / 3, y = (r - t) / 3, h.push(e + v, t + y, n - v, r - y, n, r);
	};
	if (!e || !isNaN(t[0]) || isNaN(t[1])) return console.log(c), n;
	for (l = 0; l < o; l++) if (x = p, isNaN(t[l]) ? (p = t[l].toUpperCase(), m = p !== t[l]) : l--, d = +t[l + 1], f = +t[l + 2], m && (d += r, f += i), l || (g = d, _ = f), p === "M") h && (h.length < 8 ? --n.length : s += h.length, qu(h)), r = g = d, i = _ = f, h = [d, f], n.push(h), l += 2, p = "L";
	else if (p === "C") h ||= [0, 0], m || (r = i = 0), h.push(d, f, r + t[l + 3] * 1, i + t[l + 4] * 1, r += +t[l + 5], i += +t[l + 6]), l += 6;
	else if (p === "S") v = r, y = i, (x === "C" || x === "S") && (v += r - h[h.length - 4], y += i - h[h.length - 3]), m || (r = i = 0), h.push(v, y, d, f, r += +t[l + 3], i += +t[l + 4]), l += 4;
	else if (p === "Q") v = r + (d - r) * a, y = i + (f - i) * a, m || (r = i = 0), r += +t[l + 3], i += +t[l + 4], h.push(v, y, r + (d - r) * a, i + (f - i) * a, r, i), l += 4;
	else if (p === "T") v = r - h[h.length - 4], y = i - h[h.length - 3], h.push(r + v, i + y, d + (r + v * 1.5 - d) * a, f + (i + y * 1.5 - f) * a, r = d, i = f), l += 2;
	else if (p === "H") w(r, i, r = d, i), l += 1;
	else if (p === "V") w(r, i, r, i = d + (m ? i - r : 0)), l += 1;
	else if (p === "L" || p === "Z") p === "Z" && (d = g, f = _, h.closed = !0), (p === "L" || Pu(r - d) > .5 || Pu(i - f) > .5) && (w(r, i, d, f), p === "L" && (l += 2)), r = d, i = f;
	else if (p === "A") {
		if (S = t[l + 4], C = t[l + 5], v = t[l + 6], y = t[l + 7], u = 7, S.length > 1 && (S.length < 3 ? (y = v, v = C, u--) : (y = C, v = S.substr(2), u -= 2), C = S.charAt(1), S = S.charAt(0)), b = md(r, i, +t[l + 1], +t[l + 2], +t[l + 3], +S, +C, (m ? r : 0) + v * 1, (m ? i : 0) + y * 1), l += u, b) for (u = 0; u < b.length; u++) h.push(b[u]);
		r = h[h.length - 2], i = h[h.length - 1];
	} else console.log(c);
	return l = h.length, l < 6 ? (n.pop(), l = 0) : qu(h), n.totalPoints = s + l, n;
}
function gd(e, t) {
	t === void 0 && (t = 1);
	for (var n = e[0], r = 0, i = [n, r], a = 2; a < e.length; a += 2) i.push(n, r, e[a], r = (e[a] - n) * t / 2, n = e[a], -r);
	return i;
}
function _d(e, t) {
	Pu(e[0] - e[2]) < 1e-4 && Pu(e[1] - e[3]) < 1e-4 && (e = e.slice(2));
	var n = e.length - 2, r = +e[0], i = +e[1], a = +e[2], o = +e[3], s = [
		r,
		i,
		r,
		i
	], c = a - r, l = o - i, u = e.nonSmooth || [], d = Math.abs(e[n] - r) < .001 && Math.abs(e[n + 1] - i) < .001, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
	if (!n) return [
		r,
		i,
		r,
		i,
		r,
		i,
		r,
		i
	];
	for (d && (e.push(a, o), a = r, o = i, r = e[n - 2], i = e[n - 1], e.unshift(r, i), n += 4, u = [0, 0].concat(u)), t = t || t === 0 ? +t : 1, m = 2; m < n; m += 2) f = r, p = i, r = a, i = o, a = +e[m + 2], o = +e[m + 3], (r !== a || i !== o) && (h = c, g = l, c = a - r, l = o - i, u[m] ? s.push(r - (r - f) / 4, i - (i - p) / 4, r, i, r + (a - r) / 4, i + (o - i) / 4) : (_ = Fu(h * h + g * g), v = Fu(c * c + l * l), y = Fu((c / v + h / _) ** 2 + (l / v + g / _) ** 2), b = (_ + v) * t * .25 / y, x = r - (r - f) * (_ ? b / _ : 0), S = r + (a - r) * (v ? b / v : 0), C = r - (x + ((S - x) * (_ * 3 / (_ + v) + .5) / 4 || 0)), w = i - (i - p) * (_ ? b / _ : 0), T = i + (o - i) * (v ? b / v : 0), E = i - (w + ((T - w) * (_ * 3 / (_ + v) + .5) / 4 || 0)), s.push(Gu(x + C), Gu(w + E), Gu(r), Gu(i), Gu(S + C), Gu(T + E))));
	return r !== a || i !== o || s.length < 4 ? s.push(Gu(a), Gu(o), Gu(a), Gu(o)) : s.length -= 2, s.length === 2 ? s.push(r, i, r, i, r, i) : d && (s.splice(0, 6), s.length -= 6), s.closed = d, s;
}
function vd(e) {
	zu(e[0]) && (e = [e]);
	for (var t = "", n = e.length, r, i = 0, a, o; i < n; i++) {
		for (o = e[i], t += "M" + Gu(o[0]) + "," + Gu(o[1]) + " C", r = o.length, a = 2; a < r; a++) t += Gu(o[a++]) + "," + Gu(o[a++]) + " " + Gu(o[a++]) + "," + Gu(o[a++]) + " " + Gu(o[a++]) + "," + Gu(o[a]) + " ";
		o.closed && (t += "z");
	}
	return t;
}
// node_modules/gsap/utils/matrix.js
var yd, bd, xd, Sd, Cd, wd, Td, Ed, Dd = "transform", Od = Dd + "Origin", kd, Ad = function(e) {
	var t = e.ownerDocument || e;
	for (!(Dd in e.style) && ("msTransform" in e.style) && (Dd = "msTransform", Od = Dd + "Origin"); t.parentNode && (t = t.parentNode););
	if (bd = window, Td = new Ud(), t) {
		yd = t, xd = t.documentElement, Sd = t.body, Ed = yd.createElementNS("http://www.w3.org/2000/svg", "g"), Ed.style.transform = "none";
		var n = t.createElement("div"), r = t.createElement("div"), i = t && (t.body || t.firstElementChild);
		i && i.appendChild && (i.appendChild(n), n.appendChild(r), n.style.position = "static", n.style.transform = "translate3d(0,0,1px)", kd = r.offsetParent !== n, i.removeChild(n));
	}
	return t;
}, jd = function(e) {
	for (var t, n; e && e !== Sd;) n = e._gsap, n && n.uncache && n.get(e, "x"), n && !n.scaleX && !n.scaleY && n.renderTransform && (n.scaleX = n.scaleY = 1e-4, n.renderTransform(1, n), t ? t.push(n) : t = [n]), e = e.parentNode;
	return t;
}, Md = [], Nd = [], Pd = function() {
	return bd.pageYOffset || yd.scrollTop || xd.scrollTop || Sd.scrollTop || 0;
}, Fd = function() {
	return bd.pageXOffset || yd.scrollLeft || xd.scrollLeft || Sd.scrollLeft || 0;
}, Id = function(e) {
	return e.ownerSVGElement || ((e.tagName + "").toLowerCase() === "svg" ? e : null);
}, Ld = function e(t) {
	if (bd.getComputedStyle(t).position === "fixed") return !0;
	if (t = t.parentNode, t && t.nodeType === 1) return e(t);
}, Rd = function e(t, n) {
	if (t.parentNode && (yd || Ad(t))) {
		var r = Id(t), i = r ? r.getAttribute("xmlns") || "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", a = r ? n ? "rect" : "g" : "div", o = n === 2 ? 100 : 0, s = n === 3 ? 100 : 0, c = {
			position: "absolute",
			display: "block",
			pointerEvents: "none",
			margin: "0",
			padding: "0"
		}, l = yd.createElementNS ? yd.createElementNS(i.replace(/^https/, "http"), a) : yd.createElement(a);
		return n && (r ? (wd ||= e(t), l.setAttribute("width", .01), l.setAttribute("height", .01), l.setAttribute("transform", "translate(" + o + "," + s + ")"), l.setAttribute("fill", "transparent"), wd.appendChild(l)) : (Cd || (Cd = e(t), Object.assign(Cd.style, c)), Object.assign(l.style, c, {
			width: "0.1px",
			height: "0.1px",
			top: s + "px",
			left: o + "px"
		}), Cd.appendChild(l))), l;
	}
	throw "Need document and parent.";
}, zd = function(e) {
	for (var t = new Ud(), n = 0; n < e.numberOfItems; n++) t.multiply(e.getItem(n).matrix);
	return t;
}, Bd = function(e) {
	var t = e.getCTM(), n;
	return t || (n = e.style[Dd], e.style[Dd] = "none", e.appendChild(Ed), t = Ed.getCTM(), e.removeChild(Ed), n ? e.style[Dd] = n : e.style.removeProperty(Dd.replace(/([A-Z])/g, "-$1").toLowerCase())), t || Td.clone();
}, Vd = function(e, t) {
	var n = Id(e), r = e === n, i = n ? Md : Nd, a = e.parentNode, o = a && !n && a.shadowRoot && a.shadowRoot.appendChild ? a.shadowRoot : a, s, c, l, u, d, f;
	if (e === bd) return e;
	if (i.length || i.push(Rd(e, 1), Rd(e, 2), Rd(e, 3)), s = n ? wd : Cd, n) r ? (l = Bd(e), u = -l.e / l.a, d = -l.f / l.d, c = Td) : e.getBBox ? (l = e.getBBox(), c = e.transform ? e.transform.baseVal : {}, c = c.numberOfItems ? c.numberOfItems > 1 ? zd(c) : c.getItem(0).matrix : Td, u = c.a * l.x + c.c * l.y, d = c.b * l.x + c.d * l.y) : (c = new Ud(), u = d = 0), t && e.tagName.toLowerCase() === "g" && (u = d = 0), (r || !e.getBoundingClientRect().width ? n : a).appendChild(s), s.setAttribute("transform", "matrix(" + c.a + "," + c.b + "," + c.c + "," + c.d + "," + (c.e + u) + "," + (c.f + d) + ")");
	else {
		if (u = d = 0, kd) for (c = e.offsetParent, l = e; (l &&= l.parentNode) && l !== c && l.parentNode;) (bd.getComputedStyle(l)[Dd] + "").length > 4 && (u = l.offsetLeft, d = l.offsetTop, l = 0);
		if (f = bd.getComputedStyle(e), f.position !== "absolute" && f.position !== "fixed") for (c = e.offsetParent; a && a !== c;) u += a.scrollLeft || 0, d += a.scrollTop || 0, a = a.parentNode;
		l = s.style, l.top = e.offsetTop - d + "px", l.left = e.offsetLeft - u + "px", l[Dd] = f[Dd], l[Od] = f[Od], l.position = f.position === "fixed" ? "fixed" : "absolute", o.appendChild(s);
	}
	return s;
}, Hd = function(e, t, n, r, i, a, o) {
	return e.a = t, e.b = n, e.c = r, e.d = i, e.e = a, e.f = o, e;
}, Ud = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a) {
		e === void 0 && (e = 1), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 1), i === void 0 && (i = 0), a === void 0 && (a = 0), Hd(this, e, t, n, r, i, a);
	}
	var t = e.prototype;
	return t.inverse = function() {
		var e = this.a, t = this.b, n = this.c, r = this.d, i = this.e, a = this.f, o = e * r - t * n || 1e-10;
		return Hd(this, r / o, -t / o, -n / o, e / o, (n * a - r * i) / o, -(e * a - t * i) / o);
	}, t.multiply = function(e) {
		var t = this.a, n = this.b, r = this.c, i = this.d, a = this.e, o = this.f, s = e.a, c = e.c, l = e.b, u = e.d, d = e.e, f = e.f;
		return Hd(this, s * t + l * r, s * n + l * i, c * t + u * r, c * n + u * i, a + d * t + f * r, o + d * n + f * i);
	}, t.clone = function() {
		return new e(this.a, this.b, this.c, this.d, this.e, this.f);
	}, t.equals = function(e) {
		var t = this.a, n = this.b, r = this.c, i = this.d, a = this.e, o = this.f;
		return t === e.a && n === e.b && r === e.c && i === e.d && a === e.e && o === e.f;
	}, t.apply = function(e, t) {
		t === void 0 && (t = {});
		var n = e.x, r = e.y, i = this.a, a = this.b, o = this.c, s = this.d, c = this.e, l = this.f;
		return t.x = n * i + r * o + c || 0, t.y = n * a + r * s + l || 0, t;
	}, e;
}();
function Wd(e, t, n, r) {
	if (!e || !e.parentNode || (yd || Ad(e)).documentElement === e) return new Ud();
	var i = jd(e), a = Id(e) ? Md : Nd, o = Vd(e, n), s = a[0].getBoundingClientRect(), c = a[1].getBoundingClientRect(), l = a[2].getBoundingClientRect(), u = o.parentNode, d = !r && Ld(e), f = new Ud((c.left - s.left) / 100, (c.top - s.top) / 100, (l.left - s.left) / 100, (l.top - s.top) / 100, s.left + (d ? 0 : Fd()), s.top + (d ? 0 : Pd()));
	if (u.removeChild(o), i) for (s = i.length; s--;) c = i[s], c.scaleX = c.scaleY = 0, c.renderTransform(1, c);
	return t ? f.inverse() : f;
}
// node_modules/gsap/MotionPathPlugin.js
var Gd = "x,translateX,left,marginLeft,xPercent".split(","), Kd = "y,translateY,top,marginTop,yPercent".split(","), qd = Math.PI / 180, Jd, Yd, Xd, Zd, Qd, $d, ef = function() {
	return Jd || typeof window < "u" && (Jd = window.gsap) && Jd.registerPlugin && Jd;
}, tf = function(e, t, n, r) {
	for (var i = t.length, a = r === 2 ? 0 : r, o = 0; o < i; o++) e[a] = parseFloat(t[o][n]), r === 2 && (e[a + 1] = 0), a += 2;
	return e;
}, nf = function(e, t, n) {
	return parseFloat(e._gsap.get(e, t, n || "px")) || 0;
}, rf = function(e) {
	for (var t = e[0], n = e[1], r = 2; r < e.length; r += 2) t = e[r] += t, n = e[r + 1] += n;
}, af = function(e, t, n, r, i, a, o, s, c) {
	return o.type === "cubic" ? t = [t] : (o.fromCurrent !== !1 && t.unshift(nf(n, r, s), i ? nf(n, i, c) : 0), o.relative && rf(t), t = [(i ? _d : gd)(t, o.curviness)]), t = a(uf(t, n, o)), df(e, n, r, t, "x", s), i && df(e, n, i, t, "y", c), ld(t, o.resolution || (o.curviness === 0 ? 20 : 12));
}, of = function(e) {
	return e;
}, sf = /[-+\.]*\d+\.?(?:e-|e\+)?\d*/g, cf = function(e, t, n) {
	var r = Wd(e), i = 0, a = 0, o;
	return (e.tagName + "").toLowerCase() === "svg" ? (o = e.viewBox.baseVal, o.width || (o = {
		width: +e.getAttribute("width"),
		height: +e.getAttribute("height")
	})) : o = t && e.getBBox && e.getBBox(), t && t !== "auto" && (i = t.push ? t[0] * (o ? o.width : e.offsetWidth || 0) : t.x, a = t.push ? t[1] * (o ? o.height : e.offsetHeight || 0) : t.y), n.apply(i || a ? r.apply({
		x: i,
		y: a
	}) : {
		x: r.e,
		y: r.f
	});
}, lf = function(e, t, n, r) {
	var i = Wd(e.parentNode, !0, !0), a = i.clone().multiply(Wd(t)), o = cf(e, n, i), s = cf(t, r, i), c = s.x, l = s.y, u;
	return a.e = a.f = 0, r === "auto" && t.getTotalLength && t.tagName.toLowerCase() === "path" && (u = t.getAttribute("d").match(sf) || [], u = a.apply({
		x: +u[0],
		y: +u[1]
	}), c += u.x, l += u.y), u && (u = a.apply(t.getBBox()), c -= u.x, l -= u.y), a.e = c - o.x, a.f = l - o.y, a;
}, uf = function(e, t, n) {
	var r = n.align, i = n.matrix, a = n.offsetX, o = n.offsetY, s = n.alignOrigin, c = e[0][0], l = e[0][1], u = nf(t, "x"), d = nf(t, "y"), f, p, m;
	return !e || !e.length ? $u("M0,0L0,0") : (r && (r === "self" || (f = Zd(r)[0] || t) === t ? pd(e, 1, 0, 0, 1, u - c, d - l) : (s && s[2] !== !1 ? Jd.set(t, { transformOrigin: s[0] * 100 + "% " + s[1] * 100 + "%" }) : s = [nf(t, "xPercent") / -100, nf(t, "yPercent") / -100], p = lf(t, f, s, "auto"), m = p.apply({
		x: c,
		y: l
	}), pd(e, p.a, p.b, p.c, p.d, u + p.e - (m.x - p.e), d + p.f - (m.y - p.f)))), i ? pd(e, i.a, i.b, i.c, i.d, i.e, i.f) : (a || o) && pd(e, 1, 0, 0, 1, a || 0, o || 0), e);
}, df = function(e, t, n, r, i, a) {
	var o = t._gsap, s = o.harness, c = s && s.aliases && s.aliases[n], l = c && c.indexOf(",") < 0 ? c : n, u = e._pt = new Yd(e._pt, t, l, 0, 0, of, 0, o.set(t, l, e));
	u.u = Xd(o.get(t, l, a)) || 0, u.path = r, u.pp = i, e._props.push(l);
}, ff = function(e, t) {
	return function(n) {
		return e || t !== 1 ? sd(n, e, t) : n;
	};
}, pf = {
	version: "3.15.1",
	name: "motionPath",
	register: function(e, t, n) {
		Jd = e, Xd = Jd.utils.getUnit, Zd = Jd.utils.toArray, Qd = Jd.core.getStyleSaver, $d = Jd.core.reverting || function() {}, Yd = n;
	},
	init: function(e, t, n) {
		if (!Jd) return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"), !1;
		(typeof t != "object" || t.style || !t.path) && (t = { path: t });
		var r = [], i = t, a = i.path, o = i.autoRotate, s = i.unitX, c = i.unitY, l = i.x, u = i.y, d = a[0], f = ff(t.start, "end" in t ? t.end : 1), p, m;
		if (this.rawPaths = r, this.target = e, this.tween = n, this.styles = Qd && Qd(e, "transform"), (this.rotate = o || o === 0) && (this.rOffset = parseFloat(o) || 0, this.radians = !!t.useRadians, this.rProp = t.rotation || "rotation", this.rSet = e._gsap.set(e, this.rProp, this), this.ru = Xd(e._gsap.get(e, this.rProp)) || 0), Array.isArray(a) && !("closed" in a) && typeof d != "number") {
			for (m in d) !l && ~Gd.indexOf(m) ? l = m : !u && ~Kd.indexOf(m) && (u = m);
			for (m in l && u ? r.push(af(this, tf(tf([], a, l, 0), a, u, 1), e, l, u, f, t, s || Xd(a[0][l]), c || Xd(a[0][u]))) : l = u = 0, d) m !== l && m !== u && r.push(af(this, tf([], a, m, 2), e, m, 0, f, t, Xd(a[0][m])));
		} else p = f(uf($u(t.path), e, t)), ld(p, t.resolution), r.push(p), df(this, e, t.x || "x", p, "x", t.unitX || "px"), df(this, e, t.y || "y", p, "y", t.unitY || "px");
		n.vars.immediateRender && this.render(n.progress(), this);
	},
	render: function(e, t) {
		var n = t.rawPaths, r = n.length, i = t._pt;
		if (t.tween._time || !$d()) {
			for (e > 1 ? e = 1 : e < 0 && (e = 0); r--;) fd(n[r], e, !r && t.rotate, n[r]);
			for (; i;) i.set(i.t, i.p, i.path[i.pp] + i.u, i.d, e), i = i._next;
			t.rotate && t.rSet(t.target, t.rProp, n[0].angle * (t.radians ? qd : 1) + t.rOffset + t.ru, t, e);
		} else t.styles.revert();
	},
	getLength: function(e) {
		return ld($u(e)).totalLength;
	},
	sliceRawPath: sd,
	getRawPath: $u,
	pointsToSegment: _d,
	stringToRawPath: hd,
	rawPathToString: vd,
	transformRawPath: pd,
	getGlobalMatrix: Wd,
	getPositionOnPath: fd,
	cacheRawPathMeasurements: ld,
	convertToPath: function(e, t) {
		return Zd(e).map(function(e) {
			return ad(e, t !== !1);
		});
	},
	convertCoordinates: function(e, t, n) {
		var r = Wd(t, !0, !0).multiply(Wd(e));
		return n ? r.apply(n) : r;
	},
	getAlignMatrix: lf,
	getRelativePosition: function(e, t, n, r) {
		var i = lf(e, t, n, r);
		return {
			x: i.e,
			y: i.f
		};
	},
	arrayToRawPath: function(e, t) {
		t ||= {};
		var n = tf(tf([], e, t.x || "x", 0), e, t.y || "y", 1);
		return t.relative && rf(n), [t.type === "cubic" ? n : _d(n, t.curviness)];
	}
};
ef() && Jd.registerPlugin(pf);
// node_modules/lenis/dist/lenis.mjs
var mf = "1.3.29";
function hf(e, t, n) {
	return Math.max(e, Math.min(t, n));
}
function gf(e, t, n) {
	return (1 - n) * e + n * t;
}
function _f(e, t, n, r) {
	return gf(e, t, 1 - Math.exp(-n * r));
}
function vf(e, t) {
	return (e % t + t) % t;
}
var yf = .5, bf = class {
	isRunning = !1;
	value = 0;
	from = 0;
	to = 0;
	currentTime = 0;
	lerp;
	duration;
	easing;
	onUpdate;
	advance(e) {
		if (!this.isRunning) return;
		let t = !1;
		if (this.duration && this.easing) {
			this.currentTime += e;
			let n = hf(0, this.currentTime / this.duration, 1);
			t = n >= 1;
			let r = t ? 1 : this.easing(n);
			this.value = this.from + (this.to - this.from) * r;
		} else this.lerp ? (this.value = _f(this.value, this.to, this.lerp * 60, e), Math.abs(this.to - this.value) < yf && (this.value = this.to, t = !0)) : (this.value = this.to, t = !0);
		t && this.stop(), this.onUpdate?.(this.value, t);
	}
	stop() {
		this.isRunning = !1;
	}
	fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
		this.from = this.value = e, this.to = t, this.lerp = n, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a?.(), this.onUpdate = o;
	}
};
function xf(e, t) {
	let n;
	return function(...r) {
		clearTimeout(n), n = setTimeout(() => {
			n = void 0, e.apply(this, r);
		}, t);
	};
}
var Sf = class {
	wrapper;
	content;
	width = 0;
	height = 0;
	scrollHeight = 0;
	scrollWidth = 0;
	debouncedResize;
	wrapperResizeObserver;
	contentResizeObserver;
	constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) {
		this.wrapper = e, this.content = t, n && (this.debouncedResize = xf(this.resize, r), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize();
	}
	destroy() {
		this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize);
	}
	resize = () => {
		this.onWrapperResize(), this.onContentResize();
	};
	onWrapperResize = () => {
		this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight);
	};
	onContentResize = () => {
		this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth);
	};
	get limit() {
		return {
			x: this.scrollWidth - this.width,
			y: this.scrollHeight - this.height
		};
	}
}, Cf = class {
	events = {};
	emit(e, ...t) {
		let n = this.events[e] || [];
		for (let e = 0, r = n.length; e < r; e++) n[e]?.(...t);
	}
	on(e, t) {
		return this.events[e] ? this.events[e].push(t) : this.events[e] = [t], () => {
			this.events[e] = this.events[e]?.filter((e) => t !== e);
		};
	}
	off(e, t) {
		this.events[e] = this.events[e]?.filter((e) => t !== e);
	}
	destroy() {
		this.events = {};
	}
}, wf = 100 / 6, Tf = { passive: !1 };
function Ef(e, t) {
	return e === 1 ? wf : e === 2 ? t : 1;
}
var Df = class {
	element;
	options;
	touchStart = {
		x: 0,
		y: 0
	};
	lastDelta = {
		x: 0,
		y: 0
	};
	window = {
		width: 0,
		height: 0
	};
	emitter = new Cf();
	constructor(e, t = {
		wheelMultiplier: 1,
		touchMultiplier: 1
	}) {
		this.element = e, this.options = t, window.addEventListener("resize", this.onWindowResize), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, Tf), this.element.addEventListener("touchstart", this.onTouchStart, Tf), this.element.addEventListener("touchmove", this.onTouchMove, Tf), this.element.addEventListener("touchend", this.onTouchEnd, Tf);
	}
	on(e, t) {
		return this.emitter.on(e, t);
	}
	destroy() {
		this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize), this.element.removeEventListener("wheel", this.onWheel, Tf), this.element.removeEventListener("touchstart", this.onTouchStart, Tf), this.element.removeEventListener("touchmove", this.onTouchMove, Tf), this.element.removeEventListener("touchend", this.onTouchEnd, Tf);
	}
	onTouchStart = (e) => {
		let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
		this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = {
			x: 0,
			y: 0
		}, this.emitter.emit("scroll", {
			deltaX: 0,
			deltaY: 0,
			event: e
		});
	};
	onTouchMove = (e) => {
		let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e, r = -(t - this.touchStart.x) * this.options.touchMultiplier, i = -(n - this.touchStart.y) * this.options.touchMultiplier;
		this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = {
			x: r,
			y: i
		}, this.emitter.emit("scroll", {
			deltaX: r,
			deltaY: i,
			event: e
		});
	};
	onTouchEnd = (e) => {
		this.emitter.emit("scroll", {
			deltaX: this.lastDelta.x,
			deltaY: this.lastDelta.y,
			event: e
		});
	};
	onWheel = (e) => {
		let { deltaX: t, deltaY: n, deltaMode: r } = e, i = Ef(r, this.window.width), a = Ef(r, this.window.height);
		t *= i, n *= a, t *= this.options.wheelMultiplier, n *= this.options.wheelMultiplier, this.emitter.emit("scroll", {
			deltaX: t,
			deltaY: n,
			event: e
		});
	};
	onWindowResize = () => {
		this.window = {
			width: window.innerWidth,
			height: window.innerHeight
		};
	};
}, Of = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)), kf = /* @__PURE__ */ new WeakMap(), Af = class e {
	_isScrolling = !1;
	_isStopped = !1;
	_isLocked = !1;
	_preventNextNativeScrollEvent = !1;
	_resetVelocityTimeout = null;
	_rafId = null;
	_isDraggingSelection = !1;
	nestedInstances = /* @__PURE__ */ new Set();
	_nestedSweepFrame = 0;
	_isAdopted = !1;
	reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
	isTouching;
	isIos;
	time = 0;
	userData = {};
	lastVelocity = 0;
	velocity = 0;
	direction = 0;
	options;
	targetScroll;
	animatedScroll;
	animate = new bf();
	emitter = new Cf();
	dimensions;
	virtualScroll;
	static get(e) {
		return kf.get(e);
	}
	constructor({ wrapper: e = window, content: t = document.documentElement, eventsTarget: n = e, smoothWheel: r = !0, syncTouch: i = !1, syncTouchLerp: a = .075, touchInertiaExponent: o = 1.7, duration: s, easing: c, lerp: l = .1, infinite: u = !1, orientation: d = "vertical", gestureOrientation: f = d === "horizontal" ? "both" : "vertical", touchMultiplier: p = 1, wheelMultiplier: m = 1, autoResize: h = !0, prevent: g, virtualScroll: _, overscroll: v = !0, autoRaf: y = !1, anchors: b = !1, autoToggle: x = !1, allowNestedScroll: S = !1, __experimental__naiveDimensions: C = !1, naiveDimensions: w = C, stopInertiaOnNavigate: T = !1, respectReducedMotion: E = !0 } = {}) {
		window.lenisVersion = mf, window.lenis || (window.lenis = {}), window.lenis.version = mf, d === "horizontal" && (window.lenis.horizontal = !0), i === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), e && e !== document.documentElement || (e = window), typeof s == "number" && typeof c != "function" ? c = Of : typeof c == "function" && typeof s != "number" && (s = 1), this.options = {
			wrapper: e,
			content: t,
			eventsTarget: n,
			smoothWheel: r,
			syncTouch: i,
			syncTouchLerp: a,
			touchInertiaExponent: o,
			duration: s,
			easing: c,
			lerp: l,
			infinite: u,
			gestureOrientation: f,
			orientation: d,
			touchMultiplier: p,
			wheelMultiplier: m,
			autoResize: h,
			prevent: g,
			virtualScroll: _,
			overscroll: v,
			autoRaf: y,
			anchors: b,
			autoToggle: x,
			allowNestedScroll: S,
			naiveDimensions: w,
			stopInertiaOnNavigate: T,
			respectReducedMotion: E
		}, this.dimensions = new Sf(e, t, { autoResize: h }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: !0 }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown), this.virtualScroll = new Df(n, {
			touchMultiplier: p,
			wheelMultiplier: m
		}), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener("transitionend", this.onTransitionEnd)), kf.set(this.rootElement, this), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
	}
	destroy() {
		for (let e of this.nestedInstances) e.destroy();
		this.nestedInstances.clear(), kf.get(this.rootElement) === this && kf.delete(this.rootElement), this.emitter.destroy(), this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, { capture: !0 }), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick), this.options.autoToggle && this.rootElement.removeEventListener("transitionend", this.onTransitionEnd), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId);
	}
	on(e, t) {
		return this.emitter.on(e, t);
	}
	off(e, t) {
		return this.emitter.off(e, t);
	}
	onScrollEnd = (e) => {
		e instanceof CustomEvent || (this.isScrolling === "smooth" || this.isScrolling === !1) && e.stopPropagation();
	};
	dispatchScrollendEvent = () => {
		this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", {
			bubbles: this.options.wrapper === window,
			detail: { lenisScrollEnd: !0 }
		}));
	};
	get overflow() {
		let e = this.isHorizontal ? "overflow-x" : "overflow-y";
		return getComputedStyle(this.rootElement)[e];
	}
	checkOverflow() {
		["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart();
	}
	onTransitionEnd = (e) => {
		e.propertyName?.includes("overflow") && e.target === this.rootElement && this.checkOverflow();
	};
	setScroll(e) {
		this.isHorizontal ? this.options.wrapper.scrollTo({
			left: e,
			behavior: "instant"
		}) : this.options.wrapper.scrollTo({
			top: e,
			behavior: "instant"
		});
	}
	onClick = (e) => {
		let t = e.composedPath().filter((e) => e instanceof HTMLAnchorElement && e.href).map((e) => new URL(e.href)), n = new URL(window.location.href);
		if (this.options.anchors) {
			let e = t.find((e) => n.host === e.host && n.pathname === e.pathname && e.hash);
			if (e) {
				let t = typeof this.options.anchors == "object" && this.options.anchors ? this.options.anchors : void 0, n = decodeURIComponent(e.hash);
				this.scrollTo(n, t);
				return;
			}
		}
		this.options.stopInertiaOnNavigate && t.some((e) => n.host === e.host && n.pathname !== e.pathname) && this.reset();
	};
	onPointerDown = (e) => {
		e.button === 1 && this.reset();
	};
	isTouchOnSelectionHandle(e) {
		let t = window.getSelection();
		if (!t || t.isCollapsed || t.rangeCount === 0) return !1;
		let n = e.targetTouches[0] ?? e.changedTouches[0];
		if (!n) return !1;
		let r = t.getRangeAt(0).getClientRects();
		if (r.length === 0) return !1;
		let i = r[0], a = r[r.length - 1], o = Math.hypot(n.clientX - i.left, n.clientY - i.top) <= 40, s = Math.hypot(n.clientX - a.right, n.clientY - a.bottom) <= 40;
		return o || s;
	}
	onVirtualScroll = (e) => {
		if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(e) === !1) return;
		let { deltaX: t, deltaY: n, event: r } = e;
		if (this.emitter.emit("virtual-scroll", {
			deltaX: t,
			deltaY: n,
			event: r
		}), r.ctrlKey || r.lenisStopPropagation) return;
		let i = r.type.includes("touch"), a = r.type.includes("wheel");
		if (i && this.isIos && (r.type === "touchstart" && (this._isDraggingSelection = this.isTouchOnSelectionHandle(r)), this._isDraggingSelection)) {
			r.type === "touchend" && (this._isDraggingSelection = !1);
			return;
		}
		this.isTouching = r.type === "touchstart" || r.type === "touchmove";
		let o = t === 0 && n === 0;
		if (this.options.syncTouch && i && r.type === "touchstart" && o && !this.isStopped && !this.isLocked) {
			this.reset();
			return;
		}
		let s = this.options.gestureOrientation === "vertical" && n === 0 || this.options.gestureOrientation === "horizontal" && t === 0, c = this.options.allowNestedScroll === "smooth";
		if (o || s && !c) return;
		let l = Math.abs(t) >= Math.abs(n) ? "horizontal" : "vertical";
		if (this._isAdopted && l !== (this.isHorizontal ? "horizontal" : "vertical")) return;
		let u = r.composedPath();
		u = u.slice(0, u.indexOf(this.rootElement));
		let d = this.options.prevent, f = (e) => typeof d == "function" && d?.(e) || e.hasAttribute?.("data-lenis-prevent") || l === "vertical" && e.hasAttribute?.("data-lenis-prevent-vertical") || l === "horizontal" && e.hasAttribute?.("data-lenis-prevent-horizontal") || i && e.hasAttribute?.("data-lenis-prevent-touch") || a && e.hasAttribute?.("data-lenis-prevent-wheel"), p = u.find((e) => e instanceof HTMLElement && (f(e) || this.options.allowNestedScroll && this.hasNestedScroll(e, {
			deltaX: t,
			deltaY: n
		})));
		if (p) {
			c && (a && this.options.smoothWheel || i && this.options.syncTouch) && !u.slice(u.indexOf(p)).some((e) => e instanceof HTMLElement && f(e)) && this.isNestedAdoptable(p) && this.adoptNestedScroller(p, e);
			return;
		}
		if (s) return;
		if (this.isStopped || this.isLocked) {
			r.cancelable && r.preventDefault();
			return;
		}
		if (!(this.options.syncTouch && i || this.options.smoothWheel && a)) {
			this.isScrolling = "native", this.animate.stop(), this.settleNativeScrollLater(), r.lenisStopPropagation = !0;
			return;
		}
		let m = n;
		this.options.gestureOrientation === "both" ? m = Math.abs(n) > Math.abs(t) ? n : t : this.options.gestureOrientation === "horizontal" && (m = t), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && (this._isAdopted ? m : n) > 0 || this.animatedScroll === this.limit && (this._isAdopted ? m : n) < 0)) && (r.lenisStopPropagation = !0), r.cancelable && r.preventDefault();
		let h = i && this.options.syncTouch, g = i && r.type === "touchend";
		g && (m = Math.sign(m) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + m, {
			programmatic: !1,
			...h ? { lerp: g ? this.options.syncTouchLerp : 1 } : {
				lerp: this.options.lerp,
				duration: this.options.duration,
				easing: this.options.easing
			}
		});
	};
	resize() {
		this.sweepNestedInstances(), this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit();
	}
	emit() {
		this.emitter.emit("scroll", this);
	}
	onNativeScroll = () => {
		if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) this._preventNextNativeScrollEvent = !1;
		else if (this.isScrolling === !1 || this.isScrolling === "native") {
			let e = this.animatedScroll;
			this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - e, this.direction = Math.sign(this.animatedScroll - e), this.isStopped || (this.isScrolling = "native"), this.emit(), this.settleNativeScrollLater();
		}
	};
	settleNativeScrollLater() {
		this._resetVelocityTimeout !== null && clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = setTimeout(() => {
			this._resetVelocityTimeout = null, this.isScrolling !== "smooth" && (this.isScrolling !== !1 || this.velocity !== 0) && (this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit());
		}, 400);
	}
	reset() {
		this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop();
	}
	start() {
		this.isStopped && (this.options.autoToggle ? this.rootElement.style.removeProperty("overflow") : this.internalStart());
	}
	internalStart() {
		this.isStopped && (this.reset(), this.isStopped = !1, this.emit());
	}
	stop() {
		this.isStopped || (this.options.autoToggle ? this.rootElement.style.setProperty("overflow", "clip") : this.internalStop());
	}
	internalStop() {
		this.isStopped || (this.reset(), this.isStopped = !0, this.emit());
	}
	raf = (e) => {
		let t = e - (this.time || e);
		if (this.time = e, this.animate.advance(t * .001), this.nestedInstances.size > 0) {
			for (let t of this.nestedInstances) t.raf(e);
			++this._nestedSweepFrame >= 60 && (this._nestedSweepFrame = 0, this.sweepNestedInstances());
		}
		this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
	};
	scrollTo(e, { offset: t = 0, immediate: n = !1, lock: r = !1, programmatic: i = !0, lerp: a = i ? this.options.lerp : void 0, duration: o = i ? this.options.duration : void 0, easing: s = i ? this.options.easing : void 0, onStart: c, onComplete: l, force: u = !1, userData: d } = {}) {
		if (this.prefersReducedMotion && (i ? n = !0 : (a = 1, o = void 0, s = void 0)), (this.isStopped || this.isLocked) && !u) return;
		let f = e, p = t;
		if (typeof f == "string" && [
			"top",
			"left",
			"start",
			"#"
		].includes(f)) f = 0;
		else if (typeof f == "string" && [
			"bottom",
			"right",
			"end"
		].includes(f)) f = this.limit;
		else {
			let e = null;
			if (typeof f == "string" ? (e = f.startsWith("#") ? document.getElementById(f.slice(1)) : document.querySelector(f), e || (f === "#top" ? f = 0 : console.warn("Lenis: Target not found", f))) : f instanceof Element && (e = f), e) {
				if (this.options.wrapper !== window) {
					let e = this.rootElement.getBoundingClientRect();
					p -= this.isHorizontal ? e.left : e.top;
				}
				let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = this.isHorizontal ? Number.parseFloat(n.scrollMarginLeft) : Number.parseFloat(n.scrollMarginTop), i = getComputedStyle(this.rootElement), a = this.isHorizontal ? Number.parseFloat(i.scrollPaddingLeft) : Number.parseFloat(i.scrollPaddingTop);
				f = (this.isHorizontal ? t.left : t.top) + this.animatedScroll - (Number.isNaN(r) ? 0 : r) - (Number.isNaN(a) ? 0 : a);
			}
		}
		if (typeof f == "number") {
			if (f += p, this.options.infinite) {
				if (i) {
					this.targetScroll = this.animatedScroll = this.scroll;
					let e = f - this.animatedScroll;
					e > this.limit / 2 ? f -= this.limit : e < -this.limit / 2 && (f += this.limit);
				}
			} else f = hf(0, f, this.limit);
			f === this.targetScroll ? (c?.(this), l?.(this)) : (this.userData = d ?? {}, n ? (this.animatedScroll = this.targetScroll = f, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), l?.(this), this.userData = {}, requestAnimationFrame(() => {
				this.dispatchScrollendEvent();
			})) : (i || (this.targetScroll = f), typeof o == "number" && typeof s != "function" ? s = Of : typeof s == "function" && typeof o != "number" && (o = 1), this.animate.fromTo(this.animatedScroll, f, {
				duration: o,
				easing: s,
				lerp: a,
				onStart: () => {
					r && (this.isLocked = !0), this.isScrolling = "smooth", c?.(this);
				},
				onUpdate: (e, t) => {
					this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = e - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = e, this.setScroll(this.scroll), i && (this.targetScroll = e), t || this.emit(), t && (this.reset(), this.emit(), l?.(this), this.userData = {}, requestAnimationFrame(() => {
						this.dispatchScrollendEvent();
					}), this.preventNextNativeScrollEvent());
				}
			})));
		}
	}
	preventNextNativeScrollEvent() {
		this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
			this._preventNextNativeScrollEvent = !1;
		});
	}
	sweepNestedInstances() {
		for (let e of this.nestedInstances) e.rootElement.isConnected || (this.nestedInstances.delete(e), e.destroy());
	}
	isNestedAdoptable(e) {
		return !(kf.has(e) || e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement || e.isContentEditable);
	}
	adoptNestedScroller(t, n) {
		let r = getComputedStyle(t), i = [
			"auto",
			"overlay",
			"scroll"
		].includes(r.overflowX) && t.scrollWidth > t.clientWidth, a = [
			"auto",
			"overlay",
			"scroll"
		].includes(r.overflowY) && t.scrollHeight > t.clientHeight, o = i && !a ? "horizontal" : "vertical", s = window.lenis?.horizontal, c = new e({
			wrapper: t,
			content: t.firstElementChild ?? t,
			eventsTarget: t,
			orientation: o,
			gestureOrientation: o,
			smoothWheel: this.options.smoothWheel,
			syncTouch: this.options.syncTouch,
			syncTouchLerp: this.options.syncTouchLerp,
			touchInertiaExponent: this.options.touchInertiaExponent,
			duration: this.options.duration,
			easing: this.options.easing,
			lerp: this.options.lerp,
			touchMultiplier: this.options.touchMultiplier,
			wheelMultiplier: this.options.wheelMultiplier,
			autoResize: this.options.autoResize,
			prevent: this.options.prevent,
			overscroll: this.options.overscroll,
			allowNestedScroll: this.options.allowNestedScroll,
			naiveDimensions: this.options.naiveDimensions,
			respectReducedMotion: this.options.respectReducedMotion,
			infinite: !1,
			anchors: !1,
			autoToggle: !1,
			stopInertiaOnNavigate: !1,
			autoRaf: !1
		});
		c._isAdopted = !0, window.lenis && (window.lenis.horizontal = s), this.nestedInstances.add(c), n.event.type.includes("touch") && (c.virtualScroll.touchStart.x = this.virtualScroll.touchStart.x, c.virtualScroll.touchStart.y = this.virtualScroll.touchStart.y, c.virtualScroll.lastDelta.x = this.virtualScroll.lastDelta.x, c.virtualScroll.lastDelta.y = this.virtualScroll.lastDelta.y), c.onVirtualScroll(n);
	}
	hasNestedScroll(e, { deltaX: t, deltaY: n }) {
		let r = Date.now();
		e._lenis ||= {};
		let i = e._lenis, a, o, s, c, l, u, d, f, p, m;
		if (r - (i.time ?? 0) > 2e3) {
			i.time = Date.now();
			let t = window.getComputedStyle(e);
			if (i.computedStyle = t, a = [
				"auto",
				"overlay",
				"scroll"
			].includes(t.overflowX), o = [
				"auto",
				"overlay",
				"scroll"
			].includes(t.overflowY), l = ["auto"].includes(t.overscrollBehaviorX), u = ["auto"].includes(t.overscrollBehaviorY), i.hasOverflowX = a, i.hasOverflowY = o, !(a || o)) return !1;
			d = e.scrollWidth, f = e.scrollHeight, p = e.clientWidth, m = e.clientHeight, s = d > p, c = f > m, i.isScrollableX = s, i.isScrollableY = c, i.scrollWidth = d, i.scrollHeight = f, i.clientWidth = p, i.clientHeight = m, i.hasOverscrollBehaviorX = l, i.hasOverscrollBehaviorY = u;
		} else s = i.isScrollableX, c = i.isScrollableY, a = i.hasOverflowX, o = i.hasOverflowY, d = i.scrollWidth, f = i.scrollHeight, p = i.clientWidth, m = i.clientHeight, l = i.hasOverscrollBehaviorX, u = i.hasOverscrollBehaviorY;
		if (!(a && s || o && c)) return !1;
		let h = Math.abs(t) >= Math.abs(n) ? "horizontal" : "vertical", g, _, v, y, b, x;
		if (h === "horizontal") g = Math.round(e.scrollLeft), _ = d - p, v = t, y = a, b = s, x = l;
		else if (h === "vertical") g = Math.round(e.scrollTop), _ = f - m, v = n, y = o, b = c, x = u;
		else return !1;
		return !x && (g >= _ || g <= 0) || (v > 0 ? g < _ : g > 0) && y && b;
	}
	get rootElement() {
		return this.options.wrapper === window ? document.documentElement : this.options.wrapper;
	}
	get limit() {
		return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
	}
	get isHorizontal() {
		return this.options.orientation === "horizontal";
	}
	get actualScroll() {
		let e = this.options.wrapper;
		return this.isHorizontal ? e.scrollX ?? e.scrollLeft : e.scrollY ?? e.scrollTop;
	}
	get scroll() {
		return this.options.infinite ? vf(this.animatedScroll, this.limit) : this.animatedScroll;
	}
	get progress() {
		return this.limit === 0 ? 1 : this.scroll / this.limit;
	}
	get isScrolling() {
		return this._isScrolling;
	}
	set isScrolling(e) {
		this._isScrolling !== e && (this._isScrolling = e, this.updateClassName());
	}
	get isStopped() {
		return this._isStopped;
	}
	set isStopped(e) {
		this._isStopped !== e && (this._isStopped = e, this.updateClassName());
	}
	get isLocked() {
		return this._isLocked;
	}
	set isLocked(e) {
		this._isLocked !== e && (this._isLocked = e, this.updateClassName());
	}
	get isSmooth() {
		return this.isScrolling === "smooth";
	}
	get prefersReducedMotion() {
		return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches;
	}
	get className() {
		let e = "lenis";
		return this.options.autoToggle && (e += " lenis-autoToggle"), this.isStopped && (e += " lenis-stopped"), this.isLocked && (e += " lenis-locked"), this.isScrolling && (e += " lenis-scrolling"), this.isScrolling === "smooth" && (e += " lenis-smooth"), e;
	}
	updateClassName() {
		this.cleanUpClassName(), this.className.split(" ").forEach((e) => {
			this.rootElement.classList.add(e);
		});
	}
	cleanUpClassName() {
		for (let e of Array.from(this.rootElement.classList)) (e === "lenis" || e.startsWith("lenis-")) && this.rootElement.classList.remove(e);
	}
};
q.registerPlugin(Q, pf), q.defaults({
	ease: "power3.out",
	duration: .85
});
var jf = "bakebyte-arc-splash-v1";
function Mf(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function Nf(e) {
	if (e.dataset.maskedRevealReady === "true") return;
	let t = (e.textContent || "").trim().replace(/\s+/g, " ");
	t && (e.setAttribute("aria-label", t), e.innerHTML = t.split(/(\s+)/).map((e) => e.trim() ? `<span class="word-mask" aria-hidden="true"><span class="word">${Mf(e)}</span></span>` : e).join(""), e.dataset.maskedRevealReady = "true", e.classList.add("is-split"));
}
function Pf(e, t, n = !1) {
	let r = window.matchMedia("(prefers-reduced-motion: reduce)"), i = r.matches, a = document.querySelector(".brand-logo"), o = document.querySelector(".brand"), s = !1;
	try {
		s = !!sessionStorage.getItem(jf);
	} catch {
		s = !1;
	}
	if (i || s && !n) return document.documentElement.classList.remove("is-splash-pending"), e.hidden = !0, t(), () => {};
	let c = e.querySelector(".splash-logo"), l = e.querySelector(".splash-ring circle.arc"), u = e.querySelectorAll(".splash-word"), d = e.querySelector(".splash-tagline"), f = e.querySelector(".splash-progress > span"), p = e.querySelector(".splash-backdrop"), m = e.querySelector(".splash-skip");
	if (!c || !a) return document.documentElement.classList.remove("is-splash-pending"), e.hidden = !0, t(), () => {};
	let h = !1, g = null, _ = 0, v = (e) => {
		e.matches && y();
	}, y = () => {
		if (!h) {
			h = !0, window.clearTimeout(_), r.removeEventListener("change", v), g?.kill(), e.hidden = !0, o && q.set(o, { clearProps: "opacity" }), a && q.set(a, { clearProps: "opacity" }), q.set(c, { clearProps: "transform,opacity" }), p && q.set(p, { clearProps: "opacity" });
			try {
				sessionStorage.setItem(jf, "1");
			} catch {}
			document.body.style.overflow = "", t();
		}
	};
	r.addEventListener("change", v), e.hidden = !1, document.documentElement.classList.remove("is-splash-pending"), document.body.style.overflow = "hidden", a && q.set(a, { opacity: 0 }), p && q.set(p, { opacity: 1 }), q.set(c, {
		x: 0,
		y: 0,
		scale: .84,
		opacity: 0,
		rotation: -3
	}), q.set(u, {
		yPercent: 110,
		opacity: 0
	}), d && q.set(d, {
		y: 12,
		opacity: 0
	}), f && q.set(f, { scaleX: 0 }), m && q.set(m, { opacity: 1 });
	let b = 465;
	if (l) {
		let e = Number(l.getAttribute("r") || 74);
		b = 2 * Math.PI * e, q.set(l, {
			strokeDasharray: b,
			strokeDashoffset: b,
			opacity: 1
		});
	}
	let x = () => y();
	m?.addEventListener("click", x), _ = window.setTimeout(y, 4800);
	let S = q.timeline({ onComplete: () => {
		if (h) return;
		let e = c.getBoundingClientRect(), t = a.getBoundingClientRect(), n = e.left + e.width / 2, r = e.top + e.height / 2, i = t.left + t.width / 2, o = t.top + t.height / 2, s = i - n, _ = o - r, v = t.width / Math.max(e.width, 1), b = s * .12 + 120, x = _ * .55, S = q.timeline({ onComplete: y });
		g = S, S.to([
			u,
			d,
			f?.parentElement,
			l?.parentElement,
			m
		].filter(Boolean), {
			opacity: 0,
			duration: .28,
			ease: "power2.out"
		}, 0), p && S.to(p, {
			opacity: 0,
			duration: .72,
			ease: "power2.inOut"
		}, .18), S.to(c, {
			duration: .92,
			ease: "power3.inOut",
			scale: v,
			rotation: 0,
			motionPath: {
				path: [
					{
						x: 0,
						y: 0
					},
					{
						x: b,
						y: x
					},
					{
						x: s,
						y: _
					}
				],
				curviness: 1.35,
				autoRotate: !1
			}
		}, .04), S.to(a, {
			opacity: 1,
			duration: .16,
			ease: "none"
		}, .84);
	} });
	return g = S, S.to(c, {
		opacity: 1,
		scale: 1,
		rotation: 0,
		duration: .68,
		ease: "power4.out"
	}), l && S.to(l, {
		strokeDashoffset: 0,
		duration: .92,
		ease: "power3.inOut"
	}, .08), S.to(u, {
		yPercent: 0,
		opacity: 1,
		duration: .66,
		stagger: .1,
		ease: "power4.out"
	}, .26), d && S.to(d, {
		y: 0,
		opacity: 1,
		duration: .55,
		ease: "power3.out"
	}, .45), f && S.to(f, {
		scaleX: 1,
		duration: .95,
		ease: "power2.inOut"
	}, .18), S.to({}, { duration: .24 }), () => {
		window.clearTimeout(_), r.removeEventListener("change", v), m?.removeEventListener("click", x), g?.kill(), document.body.style.overflow = "";
	};
}
function Ff() {
	document.documentElement.classList.add("js");
	let e = [], t = window.matchMedia("(prefers-reduced-motion: reduce)"), n = document.querySelector(".menu-toggle"), r = document.querySelector(".nav");
	if (n && r) {
		let t = () => {
			n.setAttribute("aria-expanded", "false"), r.classList.remove("is-open"), n.textContent = "Menu";
		}, i = () => {
			let e = n.getAttribute("aria-expanded") !== "true";
			n.setAttribute("aria-expanded", String(e)), r.classList.toggle("is-open", e), n.textContent = e ? "Close" : "Menu";
		}, a = (e) => {
			e.key === "Escape" && n.getAttribute("aria-expanded") === "true" && (t(), n.focus());
		}, o = (e) => {
			e.target?.closest("a") && window.innerWidth <= 720 && t();
		};
		n.addEventListener("click", i), document.addEventListener("keydown", a), r.addEventListener("click", o), e.push(() => {
			n.removeEventListener("click", i), document.removeEventListener("keydown", a), r.removeEventListener("click", o);
		});
	}
	let i = null, a = null, o = () => {
		t.matches ? q.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
			autoAlpha: 1,
			clearProps: "all"
		}) : (document.querySelectorAll("[data-masked-reveal]").forEach((e) => {
			Nf(e);
			let t = e.querySelectorAll(".word"), n = !!e.closest(".hero, .family-hero");
			q.set(e, { autoAlpha: 1 }), n ? q.fromTo(t, {
				yPercent: 110,
				opacity: 0
			}, {
				yPercent: 0,
				opacity: 1,
				y: 0,
				duration: .85,
				ease: "power4.out",
				stagger: .04,
				onComplete: () => e.classList.add("is-revealed")
			}) : q.fromTo(t, {
				yPercent: 110,
				opacity: 0
			}, {
				yPercent: 0,
				opacity: 1,
				y: 0,
				duration: .8,
				ease: "power3.out",
				stagger: .035,
				onComplete: () => e.classList.add("is-revealed"),
				scrollTrigger: {
					trigger: e,
					start: "top 92%",
					once: !0
				}
			});
		}), q.utils.toArray("[data-reveal-group]").forEach((e) => {
			let t = e.querySelectorAll("[data-reveal-item]");
			t.length && q.fromTo(t, {
				y: 28,
				autoAlpha: 0
			}, {
				y: 0,
				autoAlpha: 1,
				duration: .82,
				ease: "power3.out",
				stagger: .065,
				onComplete: () => t.forEach((e) => e.classList.add("is-revealed")),
				scrollTrigger: {
					trigger: e,
					start: "top 88%",
					once: !0
				}
			});
		}), q.utils.toArray("[data-reveal]").forEach((e) => {
			let t = !!e.closest(".hero, .family-hero"), n = Number(e.dataset.revealDelay || 0);
			t ? q.fromTo(e, {
				y: 20,
				autoAlpha: 0
			}, {
				y: 0,
				autoAlpha: 1,
				duration: .78,
				delay: n,
				ease: "power3.out",
				onComplete: () => e.classList.add("is-revealed")
			}) : q.fromTo(e, {
				y: 24,
				autoAlpha: 0
			}, {
				y: 0,
				autoAlpha: 1,
				duration: .8,
				delay: n,
				ease: "power3.out",
				onComplete: () => e.classList.add("is-revealed"),
				scrollTrigger: {
					trigger: e,
					start: "top 90%",
					once: !0
				}
			});
		}), q.utils.toArray("[data-image-reveal]").forEach((e) => {
			let t = e.querySelector("img"), n = !!e.closest(".hero"), r = q.timeline(n ? { delay: .1 } : { scrollTrigger: {
				trigger: e,
				start: "top 84%",
				once: !0
			} });
			r.fromTo(e, { clipPath: "inset(0 0 12% 0)" }, {
				clipPath: "inset(0 0 0% 0)",
				duration: 1,
				ease: "power4.out",
				clearProps: "clipPath"
			}), t && r.fromTo(t, { scale: 1.07 }, {
				scale: 1,
				duration: 1.15,
				ease: "power4.out",
				clearProps: "transform"
			}, 0);
		}), q.utils.toArray("[data-parallax-image]").forEach((e) => {
			let t = e.closest("[data-parallax-section]") || e.parentElement || e;
			q.to(e, {
				yPercent: -8,
				ease: "none",
				scrollTrigger: {
					trigger: t,
					start: "top bottom",
					end: "bottom top",
					scrub: 1.1,
					invalidateOnRefresh: !0
				}
			});
		}), window.matchMedia("(pointer: coarse)").matches || document.querySelectorAll("[data-magnetic]").forEach((t) => {
			let n = Number(t.dataset.magnetic || .15), r = q.quickTo(t, "x", {
				duration: .4,
				ease: "power3.out"
			}), i = q.quickTo(t, "y", {
				duration: .4,
				ease: "power3.out"
			}), a = (e) => {
				let a = t.getBoundingClientRect();
				r((e.clientX - a.left - a.width / 2) * n), i((e.clientY - a.top - a.height / 2) * n);
			}, o = () => {
				r(0), i(0);
			};
			t.addEventListener("pointermove", a), t.addEventListener("pointerleave", o), e.push(() => {
				t.removeEventListener("pointermove", a), t.removeEventListener("pointerleave", o);
			});
		}), Q.refresh());
	}, s = () => {
		a && q.ticker.remove(a), a = null, i?.destroy(), i = null;
	}, c = () => {
		if (!i) return;
		let e = document.documentElement.style.overflow === "hidden" || document.body.style.overflow === "hidden";
		e && !i.isStopped ? i.stop() : !e && i.isStopped && i.start();
	}, l = () => {
		t.matches || i || (i = new Af({
			lerp: .085,
			smoothWheel: !0,
			wheelMultiplier: 1,
			syncTouch: !1,
			anchors: !0
		}), i.on("scroll", Q.update), a = (e) => i?.raf(e * 1e3), q.ticker.add(a), q.ticker.lagSmoothing(0), c());
	};
	l();
	let u = new MutationObserver(c);
	u.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["style"]
	}), u.observe(document.body, {
		attributes: !0,
		attributeFilter: ["style"]
	});
	let d = document.querySelector(".splash-screen"), f = !1, p = () => {
		f || (f = !0, o(), window.dispatchEvent(new Event("bakebyte:motion-ready")));
	};
	d ? e.push(Pf(d, p, !1)) : p();
	let m = document.querySelector("[data-replay-splash]");
	if (m && d) {
		let t = () => {
			window.scrollTo({
				top: 0,
				behavior: "auto"
			}), Pf(d, () => Q.refresh(), !0);
		};
		m.addEventListener("click", t), e.push(() => m.removeEventListener("click", t));
	}
	document.fonts && document.fonts.ready && document.fonts.ready.then(() => Q.refresh());
	let h = (e) => {
		e.matches ? (s(), Q.getAll().forEach((e) => e.kill(!0)), q.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
			autoAlpha: 1,
			clearProps: "all"
		}), document.querySelectorAll("[data-masked-reveal], [data-reveal], [data-reveal-item]").forEach((e) => e.classList.add("is-revealed")), d && (d.hidden = !0)) : l();
	};
	t.addEventListener("change", h);
	let g = (e) => {
		e.persisted || (s(), Q.getAll().forEach((e) => e.kill()));
	};
	return window.addEventListener("pagehide", g), e.push(() => {
		t.removeEventListener("change", h), window.removeEventListener("pagehide", g), u.disconnect(), s(), Q.getAll().forEach((e) => e.kill());
	}), () => {
		e.forEach((e) => e());
	};
}
// src/scroll-scenes.ts
var If = ".bakery-menu-group,.menu-order-note > *,.chef-placeholder,.chef-copy > *,.chef-teaser > *,.cake-studio--direct,.collection-heading,.cake-collection [data-thumb],.footer-grid > div,.page-intro > :not([data-reveal]):not([data-masked-reveal])", Lf = {
	duration: .8,
	distance: 24,
	touchDistance: 12,
	stagger: .055
};
function Rf() {
	let e = q.matchMedia();
	return e.add({
		all: "all",
		reduce: "(prefers-reduced-motion: reduce)",
		desktop: "(min-width: 821px) and (pointer: fine)"
	}, (e) => {
		if (e.conditions?.reduce) return;
		let t = !!e.conditions?.desktop, n = q.context(() => {}), r = /* @__PURE__ */ new WeakSet(), i = 0, a = () => {
			i ||= requestAnimationFrame(() => {
				i = 0, Q.refresh();
			});
		}, o = (e) => {
			let r = e.hasAttribute("data-thumb"), i = r && e.parentElement ? Array.from(e.parentElement.children).indexOf(e) % (t ? 4 : 2) : 0;
			n.add(() => {
				q.fromTo(e, {
					opacity: r ? .35 : 0,
					y: r ? 0 : t ? Lf.distance : Lf.touchDistance
				}, {
					opacity: 1,
					y: 0,
					duration: Lf.duration,
					delay: i * Lf.stagger,
					ease: "power3.out",
					clearProps: "opacity,transform"
				});
			});
		}, s = new IntersectionObserver((e) => {
			e.forEach((e) => {
				e.isIntersecting && (s.unobserve(e.target), o(e.target));
			});
		}, {
			rootMargin: "0px 0px -24px 0px",
			threshold: 0
		}), c = (e) => {
			(e.matches(If) ? [e, ...e.querySelectorAll(If)] : e.querySelectorAll(If)).forEach((e) => {
				r.has(e) || (r.add(e), s.observe(e));
			});
		};
		c(document.body);
		let l = new MutationObserver((e) => {
			let t = !1;
			e.forEach((e) => e.addedNodes.forEach((e) => {
				e instanceof Element && (c(e), t = !0);
			})), t && a();
		});
		l.observe(document.querySelector("main") ?? document.body, {
			childList: !0,
			subtree: !0
		}), t && n.add(() => {
			document.querySelectorAll(".family-float img").forEach((e, t) => {
				q.fromTo(e, {
					scale: 1.18,
					y: 8
				}, {
					y: t % 2 ? -12 : -8,
					ease: "none",
					scrollTrigger: {
						trigger: ".family-hero",
						start: "top top",
						end: "bottom top",
						scrub: .9,
						invalidateOnRefresh: !0
					}
				});
			});
		});
		let u = new ResizeObserver(a);
		return u.observe(document.body), window.addEventListener("load", a), a(), () => {
			s.disconnect(), l.disconnect(), u.disconnect(), window.removeEventListener("load", a), cancelAnimationFrame(i), n.revert();
		};
	}), () => e.revert();
}
// src/section-navigation.ts
function zf(e, t) {
	let n = e.length ? 0 : -1;
	return e.forEach((e, r) => {
		e <= t && (n = r);
	}), n;
}
function Bf() {
	let e = Array.from(document.querySelectorAll("[data-page-section]"));
	if (!e.length) return () => {};
	let t = Array.from(document.querySelectorAll("#site-nav a")), n = document.querySelector(".site-header"), r = 0, i = !1, a = () => {
		r = 0;
		let i = zf(e.map((e) => e.getBoundingClientRect().top), (n?.getBoundingClientRect().bottom ?? 0) + 48);
		t.forEach((t) => {
			t.hash === `#${e[i]?.id}` ? t.setAttribute("aria-current", "location") : t.removeAttribute("aria-current");
		});
	}, o = () => {
		r ||= requestAnimationFrame(a);
	}, s = () => {
		i = !0;
	}, c = () => {
		!i && location.hash && document.body.style.overflow !== "hidden" && (document.getElementById(location.hash.slice(1))?.scrollIntoView({
			behavior: "instant",
			block: "start"
		}), o());
	}, l = () => requestAnimationFrame(c), u = document.querySelector("#collections-root"), d = new MutationObserver(() => {
		c(), d.disconnect();
	});
	return u && !u.childElementCount && d.observe(u, { childList: !0 }), window.addEventListener("scroll", o, { passive: !0 }), window.addEventListener("resize", o), window.addEventListener("load", c, { once: !0 }), window.addEventListener("bakebyte:motion-ready", l), window.addEventListener("wheel", s, { passive: !0 }), window.addEventListener("touchstart", s, { passive: !0 }), window.addEventListener("keydown", s), document.fonts?.ready.then(c), c(), a(), () => {
		cancelAnimationFrame(r), d.disconnect(), window.removeEventListener("scroll", o), window.removeEventListener("resize", o), window.removeEventListener("load", c), window.removeEventListener("bakebyte:motion-ready", l), window.removeEventListener("wheel", s), window.removeEventListener("touchstart", s), window.removeEventListener("keydown", s);
	};
}
// src/main.tsx
var $ = document.querySelector("#tile-transition-root");
$ || ($ = document.createElement("div"), $.id = "tile-transition-root", document.body.appendChild($)), (0, v.createRoot)($).render(/* @__PURE__ */ (0, x.jsx)(Yt, {}));
var Vf = document.querySelector("#best-designs-stream-root");
Vf && (0, v.createRoot)(Vf).render(/* @__PURE__ */ (0, x.jsx)(Pt, {}));
var Hf = document.querySelector("#step-stack-root");
Hf && (0, v.createRoot)(Hf).render(/* @__PURE__ */ (0, x.jsx)(Ut, {}));
var Uf = document.querySelector("#gallery-root");
Uf && (0, v.createRoot)(Uf).render(/* @__PURE__ */ (0, x.jsx)(C, {}));
var Wf = document.querySelector("#collections-root");
Wf && (0, v.createRoot)(Wf).render(/* @__PURE__ */ (0, x.jsx)(re, {}));
var Gf = document.querySelector("#inquiry-root");
Gf && (0, v.createRoot)(Gf).render(/* @__PURE__ */ (0, x.jsx)(w, {}));
var Kf = document.querySelector(".order-announcement"), qf = document.querySelector(".announcement-toggle"), Jf = () => {
	let e = Kf?.classList.toggle("is-paused") ?? !1;
	qf?.setAttribute("aria-pressed", String(e)), qf?.setAttribute("aria-label", `${e ? "Resume" : "Pause"} scrolling announcement`), qf && (qf.textContent = e ? "Play" : "Pause");
};
qf?.addEventListener("click", Jf);
var Yf = Ff(), Xf = Rf(), Zf = Bf();
window.addEventListener("pagehide", (e) => {
	e.persisted || (Yf(), Xf(), Zf(), qf?.removeEventListener("click", Jf));
});
