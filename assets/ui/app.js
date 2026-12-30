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
	function N(e) {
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
	function P(e, r, i, a, o) {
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
				case d: return c = e._init, P(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + M(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), P(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + M(a, u), c += P(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + M(a, u++), c += P(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return P(N(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ee(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return P(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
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
	var te = typeof reportError == "function" ? reportError : function(e) {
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
	function ne(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, te);
		} catch (e) {
			te(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function re(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ne(re.bind(null, e));
	}
	var ie = {
		map: ee,
		forEach: function(e, t, n) {
			ee(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ee(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ee(e, function(e) {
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
	}, e.addTransitionType = re, e.cache = function(e) {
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
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ne, e.unstable_useCacheRefresh = function() {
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
	var D = Object.assign, O = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), P = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), oe = Symbol.for("react.memo_cache_sentinel"), se = Symbol.for("react.view_transition"), ce = Symbol.for("react.recoverable"), le = Symbol.iterator;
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
			case N: return "Profiler";
			case M: return "StrictMode";
			case te: return "Suspense";
			case ne: return "SuspenseList";
			case I: return "Activity";
			case se: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case ee: return e.displayName || "Context";
			case P: return (e._context.displayName || "Context") + ".Consumer";
			case F:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case re: return t = e.displayName || null, t === null ? de(e.type) || "Memo" : t;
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
	var Me = Object.prototype.hasOwnProperty, Ne = t.unstable_scheduleCallback, Pe = t.unstable_cancelCallback, Fe = t.unstable_shouldYield, Ie = t.unstable_requestPaint, Le = t.unstable_now, Re = t.unstable_getCurrentPriorityLevel, ze = t.unstable_ImmediatePriority, Be = t.unstable_UserBlockingPriority, Ve = t.unstable_NormalPriority, He = t.unstable_LowPriority, Ue = t.unstable_IdlePriority, We = t.log, Ge = t.unstable_setDisableYieldValue, Ke = null, qe = null;
	function Je(e) {
		if (typeof We == "function" && Ge(e), qe && typeof qe.setStrictMode == "function") try {
			qe.setStrictMode(Ke, e);
		} catch {}
	}
	var Ye = Math.clz32 ? Math.clz32 : Qe, Xe = Math.log, Ze = Math.LN2;
	function Qe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Xe(e) / Ze | 0) | 0;
	}
	var $e = 256, H = 262144, et = 4194304;
	function tt(e) {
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
	function nt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = tt(n))) : i = tt(o) : i = tt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = tt(n))) : i = tt(o)) : i = tt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function rt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function it(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Ye(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function at(e, t) {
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
	function ot() {
		var e = et;
		return et <<= 1, !(et & 62914560) && (et = 4194304), e;
	}
	function st(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ct(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function lt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ye(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ut(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ut(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ye(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function dt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ye(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function U(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ft(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ft(e) {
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
	function pt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function mt() {
		var e = B.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function ht(e, t) {
		var n = B.p;
		try {
			return B.p = e, t();
		} finally {
			B.p = n;
		}
	}
	var gt = Math.random().toString(36).slice(2), _t = "__reactFiber$" + gt, vt = "__reactProps$" + gt, yt = "__reactContainer$" + gt, W = "__reactEvents$" + gt, bt = "__reactListeners$" + gt, xt = "__reactHandles$" + gt, St = "__reactResources$" + gt, Ct = "__reactMarker$" + gt, wt = "__reactLoad$" + gt;
	function Tt(e) {
		delete e[_t], delete e[vt], delete e[bt], delete e[xt];
	}
	function Et(e) {
		var t;
		if (t = e[_t]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[yt] || n[_t]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[_t]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Dt(e) {
		if (e = e[_t] || e[yt]) {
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
			var n = e[vt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (Qt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Zt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[vt] || null;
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
			if (yn = !1, (gn !== null || _n !== null) && (Id(), gn && (t = gn, e = _n, _n = gn = null, vn(t), e))) for (t = 0; t < e.length; t++) vn(e[t]);
		}
	}
	function xn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[vt] || null;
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
	function G(e) {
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
	var Mn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Nn = G(Mn), Pn = D({}, Mn, {
		view: 0,
		detail: 0
	}), Fn = G(Pn), In, Ln, Rn, zn = D({}, Pn, {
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
		getModifierState: Xn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Rn && (Rn && e.type === "mousemove" ? (In = e.screenX - Rn.screenX, Ln = e.screenY - Rn.screenY) : Ln = In = 0, Rn = e), In);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Ln;
		}
	}), Bn = G(zn), Vn = G(D({}, zn, { dataTransfer: 0 })), Hn = G(D({}, Pn, { relatedTarget: 0 })), Un = G(D({}, Mn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Wn = G(D({}, Mn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Gn = G(D({}, Mn, { data: 0 })), Kn = {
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
	}, qn = {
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
	}, Jn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Yn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Jn[e]) ? !!t[e] : !1;
	}
	function Xn() {
		return Yn;
	}
	var Zn = G(D({}, Pn, {
		key: function(e) {
			if (e.key) {
				var t = Kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = kn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? qn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Xn,
		charCode: function(e) {
			return e.type === "keypress" ? kn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? kn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Qn = G(D({}, zn, {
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
	})), $n = G(D({}, Mn, { submitter: 0 })), er = G(D({}, Pn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Xn
	})), tr = G(D({}, Mn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), nr = G(D({}, zn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), rr = G(D({}, Mn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ir = [
		9,
		13,
		27,
		32
	], ar = Sn && "CompositionEvent" in window, or = null;
	Sn && "documentMode" in document && (or = document.documentMode);
	var sr = Sn && "TextEvent" in window && !or, cr = Sn && (!ar || or && 8 < or && 11 >= or), lr = " ", ur = !1;
	function dr(e, t) {
		switch (e) {
			case "keyup": return ir.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function fr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var pr = !1;
	function mr(e, t) {
		switch (e) {
			case "compositionend": return fr(t);
			case "keypress": return t.which === 32 ? (ur = !0, lr) : null;
			case "textInput": return e = t.data, e === lr && ur ? null : e;
			default: return null;
		}
	}
	function hr(e, t) {
		if (pr) return e === "compositionend" || !ar && dr(e, t) ? (e = On(), Dn = En = Tn = null, pr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return cr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var gr = {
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
	function _r(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!gr[e.type] : t === "textarea";
	}
	function vr(e, t, n, r) {
		gn ? _n ? _n.push(r) : _n = [r] : gn = r, t = qf(t, "onChange"), 0 < t.length && (n = new Nn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var yr = null, br = null;
	function xr(e) {
		zf(e, 0);
	}
	function Sr(e) {
		if (Yt(Ot(e))) return e;
	}
	function Cr(e, t) {
		if (e === "change") return t;
	}
	var wr = !1;
	if (Sn) {
		var Tr;
		if (Sn) {
			var Er = "oninput" in document;
			if (!Er) {
				var Dr = document.createElement("div");
				Dr.setAttribute("oninput", "return;"), Er = typeof Dr.oninput == "function";
			}
			Tr = Er;
		} else Tr = !1;
		wr = Tr && (!document.documentMode || 9 < document.documentMode);
	}
	function Or() {
		yr && (yr.detachEvent("onpropertychange", kr), br = yr = null);
	}
	function kr(e) {
		if (e.propertyName === "value" && Sr(br)) {
			var t = [];
			vr(t, br, e, hn(e)), bn(xr, t);
		}
	}
	function Ar(e, t, n) {
		e === "focusin" ? (Or(), yr = t, br = n, yr.attachEvent("onpropertychange", kr)) : e === "focusout" && Or();
	}
	function jr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Sr(br);
	}
	function Mr(e, t) {
		if (e === "click") return Sr(t);
	}
	function Nr(e, t) {
		if (e === "input" || e === "change") return Sr(t);
	}
	function Pr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Fr = typeof Object.is == "function" ? Object.is : Pr;
	function Ir(e, t) {
		if (Fr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Me.call(t, i) || !Fr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Lr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Rr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function zr(e, t) {
		var n = Rr(e);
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
			n = Rr(n);
		}
	}
	function Br(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Br(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Vr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Lr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Lr(e.document);
		}
		return t;
	}
	function Hr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Ur = Sn && "documentMode" in document && 11 >= document.documentMode, Wr = null, Gr = null, Kr = null, qr = !1;
	function Jr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		qr || Wr == null || Wr !== Lr(r) || (r = Wr, "selectionStart" in r && Hr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Kr && Ir(Kr, r) || (Kr = r, r = qf(Gr, "onSelect"), 0 < r.length && (t = new Nn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Wr)));
	}
	function Yr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Xr = {
		animationend: Yr("Animation", "AnimationEnd"),
		animationiteration: Yr("Animation", "AnimationIteration"),
		animationstart: Yr("Animation", "AnimationStart"),
		transitionrun: Yr("Transition", "TransitionRun"),
		transitionstart: Yr("Transition", "TransitionStart"),
		transitioncancel: Yr("Transition", "TransitionCancel"),
		transitionend: Yr("Transition", "TransitionEnd")
	}, Zr = {}, Qr = {};
	Sn && (Qr = document.createElement("div").style, "AnimationEvent" in window || (delete Xr.animationend.animation, delete Xr.animationiteration.animation, delete Xr.animationstart.animation), "TransitionEvent" in window || delete Xr.transitionend.transition);
	function $r(e) {
		if (Zr[e]) return Zr[e];
		if (!Xr[e]) return e;
		var t = Xr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Qr) return Zr[e] = t[n];
		return e;
	}
	var ei = $r("animationend"), ti = $r("animationiteration"), ni = $r("animationstart"), ri = $r("transitionrun"), ii = $r("transitionstart"), ai = $r("transitioncancel"), oi = $r("transitionend"), si = /* @__PURE__ */ new Map(), ci = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ci.push("scrollEnd");
	function li(e, t) {
		si.set(e, t), Pt(t, [e]);
	}
	var ui = 0;
	function di(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = _d.identifierPrefix;
		var n = ui++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function fi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Td;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function pi(e, t) {
		return e = fi(e), t = fi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var mi = typeof reportError == "function" ? reportError : function(e) {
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
	}, hi = [], gi = 0, _i = 0;
	function vi() {
		for (var e = gi, t = _i = gi = 0; t < e;) {
			var n = hi[t];
			hi[t++] = null;
			var r = hi[t];
			hi[t++] = null;
			var i = hi[t];
			hi[t++] = null;
			var a = hi[t];
			if (hi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Si(n, i, a);
		}
	}
	function yi(e, t, n, r) {
		hi[gi++] = e, hi[gi++] = t, hi[gi++] = n, hi[gi++] = r, _i |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function bi(e, t, n, r) {
		return yi(e, t, n, r), Ci(e);
	}
	function xi(e, t) {
		return yi(e, null, null, t), Ci(e);
	}
	function Si(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ye(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Ci(e) {
		if (50 < Ed) throw Ed = 0, Dd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var wi = {};
	function Ti(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ei(e, t, n, r) {
		return new Ti(e, t, n, r);
	}
	function Di(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Oi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ei(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ki(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ai(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Di(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, ve.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case I: return e = Ei(31, n, t, a), e.elementType = I, e.lanes = o, e;
			case j: return ji(n.children, a, o, t);
			case M:
				s = 8, a |= 24;
				break;
			case N: return e = Ei(12, n, t, a | 2), e.elementType = N, e.lanes = o, e;
			case te: return e = Ei(13, n, t, a), e.elementType = te, e.lanes = o, e;
			case ne: return e = Ei(19, n, t, a), e.elementType = ne, e.lanes = o, e;
			case ae:
			case se: return e = a | 32, e = Ei(30, n, t, e), e.elementType = se, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ee:
						s = 10;
						break e;
					case P:
						s = 9;
						break e;
					case F:
						s = 11;
						break e;
					case re:
						s = 14;
						break e;
					case ie:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ei(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ji(e, t, n, r) {
		return e = Ei(7, e, r, t), e.lanes = n, e;
	}
	function Mi(e, t, n) {
		return e = Ei(6, e, null, t), e.lanes = n, e;
	}
	function Ni(e) {
		var t = Ei(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Pi(e, t, n) {
		return t = Ei(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Fi = /* @__PURE__ */ new WeakMap();
	function Ii(e, t) {
		if (typeof e == "object" && e) {
			var n = Fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: je(t)
			}, Fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: je(t)
		};
	}
	var Li = [], Ri = 0, zi = null, Bi = 0, Vi = [], Hi = 0, Ui = null, Wi = 1, Gi = "";
	function Ki(e, t) {
		Li[Ri++] = Bi, Li[Ri++] = zi, zi = e, Bi = t;
	}
	function qi(e, t, n) {
		Vi[Hi++] = Wi, Vi[Hi++] = Gi, Vi[Hi++] = Ui, Ui = e;
		var r = Wi;
		e = Gi;
		var i = 32 - Ye(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ye(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Wi = 1 << 32 - Ye(t) + i | n << i | r, Gi = a + e;
		} else Wi = 1 << a | n << i | r, Gi = e;
	}
	function Ji(e) {
		e.return !== null && (Ki(e, 1), qi(e, 1, 0));
	}
	function Yi(e) {
		for (; e === zi;) zi = Li[--Ri], Li[Ri] = null, Bi = Li[--Ri], Li[Ri] = null;
		for (; e === Ui;) Ui = Vi[--Hi], Vi[Hi] = null, Gi = Vi[--Hi], Vi[Hi] = null, Wi = Vi[--Hi], Vi[Hi] = null;
	}
	function Xi(e, t) {
		Vi[Hi++] = Wi, Vi[Hi++] = Gi, Vi[Hi++] = Ui, Wi = t.id, Gi = t.overflow, Ui = e;
	}
	var Zi = null, Qi = null, K = !1, $i = null, ea = !1, ta = Error(i(519));
	function na(e) {
		throw ca(Ii(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ta;
	}
	function ra(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[_t] = e, t[vt] = r, n) {
			case "dialog":
				Bf("cancel", t), Bf("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Bf("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Lf.length; n++) Bf(Lf[n], t);
				break;
			case "source":
				Bf("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Bf("error", t), Bf("load", t);
				break;
			case "details":
				Bf("toggle", t);
				break;
			case "input":
				Bf("invalid", t), $t(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Bf("invalid", t);
				break;
			case "textarea": Bf("invalid", t), rn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && (Bf("beforetoggle", t), Bf("toggle", t)), r.onScroll != null && Bf("scroll", t), r.onScrollEnd != null && Bf("scrollend", t), r.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || na(e, !0);
	}
	function ia(e) {
		for (Zi = e.return; Zi;) switch (Zi.tag) {
			case 5:
			case 31:
			case 13:
				ea = !1;
				return;
			case 27:
			case 3:
				ea = !0;
				return;
			default: Zi = Zi.return;
		}
	}
	function aa(e) {
		if (e !== Zi) return !1;
		if (!K) return ia(e), K = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && Qi && na(e), ia(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Qi = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Qi = dm(e);
		} else t === 27 ? (t = Qi, Sp(e.type) ? (e = um, um = null, Qi = e) : Qi = t) : Qi = Zi ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function oa() {
		Qi = Zi = null, K = !1;
	}
	function sa() {
		var e = $i;
		return e !== null && (ld === null ? ld = e : ld.push.apply(ld, e), $i = null), e;
	}
	function ca(e) {
		$i === null ? $i = [e] : $i.push(e);
	}
	var la = he(null), ua = null, da = null;
	function fa(e, t, n) {
		_e(la, t._currentValue), t._currentValue = n;
	}
	function pa(e) {
		e._currentValue = la.current, ge(la);
	}
	function ma(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ha(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ma(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ma(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ma(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function ga(e, t, n, r) {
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
					Fr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === be.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && ha(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function _a(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Fr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function va(e) {
		ua = e, da = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ya(e) {
		return xa(ua, e);
	}
	function ba(e, t) {
		return ua === null && va(e), xa(e, t);
	}
	function xa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, da === null) {
			if (e === null) throw Error(i(308));
			da = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else da = da.next = t;
		return n;
	}
	var Sa = typeof AbortController < "u" ? AbortController : function() {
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
	}, Ca = t.unstable_scheduleCallback, wa = t.unstable_NormalPriority, Ta = {
		$$typeof: ee,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ea() {
		return {
			controller: new Sa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Da(e) {
		e.refCount--, e.refCount === 0 && Ca(wa, function() {
			e.controller.abort();
		});
	}
	function Oa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var ka = null;
	function Aa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var ja = null, Ma = 0, Na = 0, Pa = null;
	function Fa(e, t) {
		if (ja === null) {
			var n = ja = [];
			Ma = 0, Na = Mf(), Pa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ma++, t.then(Ia, Ia), t;
	}
	function Ia() {
		if (--Ma === 0 && (ka = null, ja !== null)) {
			Pa !== null && (Pa.status = "fulfilled");
			var e = ja;
			ja = null, Na = 0, Pa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function La(e, t) {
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
	var Ra = z.S;
	z.S = function(e, t) {
		if (fd = Le(), typeof t == "object" && t && typeof t.then == "function" && Fa(e, t), ka !== null) for (var n = vf; n !== null;) Oa(n, ka), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = vf; r !== null;) Oa(r, n), r = r.next;
			if (Na !== 0) {
				r = ka, r === null && (r = ka = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ra !== null && Ra(e, t);
	};
	var za = he(null);
	function Ba() {
		var e = za.current;
		return e === null ? qu.pooledCache : e;
	}
	function Va(e, t) {
		t === null ? _e(za, za.current) : _e(za, t.pool);
	}
	function Ha() {
		var e = Ba();
		return e === null ? null : {
			parent: Ta._currentValue,
			pool: e
		};
	}
	var Ua = Error(i(460)), Wa = Error(i(474)), Ga = Error(i(542)), Ka = { then: function() {} };
	function qa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ja(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Qa(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(pn, pn);
				else {
					if (e = qu, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Qa(e), e;
				}
				throw Xa = t, Ua;
		}
	}
	function Ya(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Xa = e, Ua) : e;
		}
	}
	var Xa = null;
	function Za() {
		if (Xa === null) throw Error(i(459));
		var e = Xa;
		return Xa = null, e;
	}
	function Qa(e) {
		if (e === Ua || e === Ga) throw Error(i(483));
	}
	var $a = null, eo = 0;
	function to(e) {
		var t = eo;
		return eo += 1, $a === null && ($a = []), Ja($a, e, t);
	}
	function no(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ro(e, t) {
		throw t.$$typeof === O ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function io(e) {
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
			return e = Oi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Mi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), no(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ie && Ya(i) === t.type) ? (t = a(t, n.props), no(t, n), t.return = e, t) : (t = Ai(n.type, n.key, n.props, null, e.mode, r), no(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Pi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ji(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Mi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = Ai(t.type, t.key, t.props, null, e.mode, n), no(n, t), n.return = e, n;
					case A: return t = Pi(t, e.mode, n), t.return = e, t;
					case ie: return t = Ya(t), f(e, t, n);
				}
				if (R(t) || L(t)) return t = ji(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, to(t), n);
				if (t.$$typeof === ee) return f(e, ba(e, t), n);
				ro(e, t);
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
					case ie: return n = Ya(n), p(e, t, n, r);
				}
				if (R(n) || L(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, to(n), r);
				if (n.$$typeof === ee) return p(e, t, ba(e, n), r);
				ro(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ie: return r = Ya(r), m(e, t, n, r, i);
				}
				if (R(r) || L(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, to(r), i);
				if (r.$$typeof === ee) return m(e, t, n, ba(t, r), i);
				ro(t, r);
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
			if (h === s.length) return n(i, d), K && Ki(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return K && Ki(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), K && Ki(i, h), l;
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
			if (v.done) return n(a, h), K && Ki(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return K && Ki(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), K && Ki(a, g), u;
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
											n(e, r.sibling), c = a(r, o.props.children), no(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === ie && Ya(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), no(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = ji(o.props.children, e.mode, c, o.key), no(c, o), c.return = e, e = c) : (c = Ai(o.type, o.key, o.props, null, e.mode, c), no(c, o), c.return = e, e = c);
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
							c = Pi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case ie: return o = Ya(o), _(e, r, o, c);
				}
				if (R(o)) return h(e, r, o, c);
				if (L(o)) {
					if (l = L(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, to(o), c);
				if (o.$$typeof === ee) return _(e, r, ba(e, o), c);
				ro(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Mi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				eo = 0;
				var i = _(e, t, n, r);
				return $a = null, i;
			} catch (t) {
				if (t === Ua || t === Ga) throw t;
				var a = Ei(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var ao = io(!0), oo = io(!1), so = !1;
	function co(e) {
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
	function lo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function uo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function fo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Ku & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Ci(e), Si(e, null, n), t;
		}
		return yi(e, r, t, n), Ci(e);
	}
	function po(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, dt(e, n);
		}
	}
	function mo(e, t) {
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
	var ho = !1;
	function go() {
		if (ho) {
			var e = Pa;
			if (e !== null) throw e;
		}
	}
	function _o(e, t, n, r) {
		ho = !1;
		var i = e.updateQueue;
		so = !1;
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
				if (p ? (Yu & f) === f : (r & f) === f) {
					f !== 0 && f === Na && (ho = !0), u !== null && (u = u.next = {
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
							case 2: so = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), rd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function vo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function yo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) vo(n[e], t);
	}
	var bo = he(null), xo = he(0);
	function So(e, t) {
		e = td, _e(xo, e), _e(bo, t), td = e | t.baseLanes;
	}
	function Co() {
		_e(xo, td), _e(bo, bo.current);
	}
	function wo() {
		td = xo.current, ge(bo), ge(xo);
	}
	var To = he(null), Eo = null;
	function Do(e) {
		var t = e.alternate;
		_e(Mo, Mo.current & 1), _e(To, e), Eo === null && (t === null || bo.current !== null || t.memoizedState !== null) && (Eo = e);
	}
	function Oo(e) {
		_e(Mo, Mo.current), _e(To, e), Eo === null && (Eo = e);
	}
	function ko(e) {
		e.tag === 22 ? (_e(Mo, Mo.current), _e(To, e), Eo === null && (Eo = e)) : Ao();
	}
	function Ao() {
		_e(Mo, Mo.current), _e(To, To.current);
	}
	function jo(e) {
		ge(To), Eo === e && (Eo = null), ge(Mo);
	}
	var Mo = he(0);
	function No(e, t) {
		_e(To, To.current), _e(Mo, t);
	}
	function Po(e) {
		ge(Mo), ge(To), Eo === e && (Eo = null);
	}
	function Fo(e) {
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
	var Io = 0, q = null, J = null, Lo = null, Ro = !1, zo = !1, Bo = !1, Vo = 0, Ho = 0, Uo = null, Wo = 0;
	function Go() {
		throw Error(i(321));
	}
	function Ko(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Fr(e[n], t[n])) return !1;
		return !0;
	}
	function qo(e, t, n, r, i, a) {
		return Io = a, q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = e === null || e.memoizedState === null ? cc : lc, Bo = !1, a = n(r, i), Bo = !1, zo && (a = Yo(t, n, r, i)), Jo(e), a;
	}
	function Jo(e) {
		z.H = sc;
		var t = J !== null && J.next !== null;
		if (Io = 0, Lo = J = q = null, Ro = !1, Ho = 0, Uo = null, t) throw Error(i(300));
		e === null || Tc || (e = e.dependencies, e !== null && _a(e) && (Tc = !0));
	}
	function Yo(e, t, n, r) {
		q = e;
		var a = 0;
		do {
			if (zo && (Uo = null), Ho = 0, zo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Lo = J = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			z.H = uc, o = t(n, r);
		} while (zo);
		return o;
	}
	function Xo() {
		var e = z.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? rs(t) : t, e = e.useState()[0], (J === null ? null : J.memoizedState) !== e && (q.flags |= 1024), t;
	}
	function Zo() {
		var e = Vo !== 0;
		return Vo = 0, e;
	}
	function Qo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function $o(e) {
		if (Ro) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Ro = !1;
		}
		Io = 0, Lo = J = q = null, zo = !1, Ho = Vo = 0, Uo = null;
	}
	function es() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Lo === null ? q.memoizedState = Lo = e : Lo = Lo.next = e, Lo;
	}
	function ts() {
		if (J === null) {
			var e = q.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = J.next;
		var t = Lo === null ? q.memoizedState : Lo.next;
		if (t !== null) Lo = t, J = e;
		else {
			if (e === null) throw q.alternate === null ? Error(i(467)) : Error(i(310));
			J = e, e = {
				memoizedState: J.memoizedState,
				baseState: J.baseState,
				baseQueue: J.baseQueue,
				queue: J.queue,
				next: null
			}, Lo === null ? q.memoizedState = Lo = e : Lo = Lo.next = e;
		}
		return Lo;
	}
	function ns() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function rs(e) {
		var t = Ho;
		return Ho += 1, Uo === null && (Uo = []), e = Ja(Uo, e, t), t = q, (Lo === null ? t.memoizedState : Lo.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? cc : lc), e;
	}
	function is(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return rs(e);
			if (e.$$typeof === ce) return;
			if (e.$$typeof === ee) return ya(e);
		}
		throw Error(i(438, String(e)));
	}
	function as(e) {
		var t = null, n = q.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = q.alternate;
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
		}, n === null && (n = ns(), q.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = oe;
		return t.index++, n;
	}
	function os(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ss(e) {
		return cs(ts(), J, e);
	}
	function cs(e, t, n) {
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
				if (f === u.lane ? (Io & f) === f : (Yu & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Na && (d = !0);
					else if ((Io & p) === p) {
						u = u.next, p === Na && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, q.lanes |= p, rd |= p;
					f = u.action, Bo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, q.lanes |= f, rd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Fr(o, e.memoizedState) && (Tc = !0, d && (n = Pa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ls(e) {
		var t = ts(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Fr(o, t.memoizedState) || (Tc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function us(e, t, n) {
		var r = q, a = ts(), o = K;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Fr((J || a).memoizedState, n);
		if (s && (a.memoizedState = n, Tc = !0), a = a.queue, Ps(ps.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Lo !== null && !!(Lo.memoizedState.tag & 1), ks(e ? 9 : 8, { destroy: void 0 }, fs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, qu === null) throw Error(i(349));
			o || Io & 127 || ds(r, t, n);
		}
		return n;
	}
	function ds(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = q.updateQueue, t === null ? (t = ns(), q.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function fs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ms(t) && hs(e);
	}
	function ps(e, t, n) {
		return n(function() {
			ms(t) && hs(e);
		});
	}
	function ms(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Fr(e, n);
		} catch {
			return !0;
		}
	}
	function hs(e) {
		var t = xi(e, 2);
		t !== null && jd(t, e, 2);
	}
	function gs(e) {
		var t = es();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Bo) {
				Je(!0);
				try {
					n();
				} finally {
					Je(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: os,
			lastRenderedState: e
		}, t;
	}
	function _s(e, t, n, r) {
		return e.baseState = n, cs(e, J, typeof r == "function" ? r : os);
	}
	function vs(e, t, n, r, a) {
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
			z.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ys(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ys(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = z.T, o = {};
			o.types = a === null ? null : a.types, z.T = o;
			try {
				var s = n(i, r), c = z.S;
				c !== null && c(o, s), bs(e, t, s);
			} catch (n) {
				Ss(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), z.T = a;
			}
		} else try {
			a = n(i, r), bs(e, t, a);
		} catch (n) {
			Ss(e, t, n);
		}
	}
	function bs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			xs(e, t, n);
		}, function(n) {
			return Ss(e, t, n);
		}) : xs(e, t, n);
	}
	function xs(e, t, n) {
		t.status = "fulfilled", t.value = n, Cs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ys(e, n)));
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
		if (K) {
			var n = qu.formState;
			if (n !== null) {
				e: {
					var r = q;
					if (K) {
						if (Qi) {
							t: {
								for (var i = Qi, a = ea; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Qi = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						na(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = es(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ws,
			lastRenderedState: t
		}, n.queue = r, n = tc.bind(null, q, r), r.dispatch = n, r = gs(!1), a = rc.bind(null, q, !1, r.queue), r = es(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = vs.bind(null, q, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Es(e) {
		return Ds(ts(), J, e);
	}
	function Ds(e, t, n) {
		if (t = cs(e, t, ws)[0], e = ss(os)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = rs(t);
		} catch (e) {
			throw e === Ua ? Ga : e;
		}
		else r = t;
		t = ts();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (q.flags |= 2048, ks(9, { destroy: void 0 }, Y.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Y(e, t) {
		e.action = t;
	}
	function Os(e) {
		var t = ts(), n = J;
		if (n !== null) return Ds(t, n, e);
		ts(), t = t.memoizedState, n = ts();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ks(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = q.updateQueue, t === null && (t = ns(), q.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function As() {
		return ts().memoizedState;
	}
	function js(e, t, n, r) {
		var i = es();
		q.flags |= e, i.memoizedState = ks(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ms(e, t, n, r) {
		var i = ts();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		J !== null && r !== null && Ko(r, J.memoizedState.deps) ? i.memoizedState = ks(t, a, n, r) : (q.flags |= e, i.memoizedState = ks(1 | t, a, n, r));
	}
	function Ns(e, t) {
		js(8390656, 8, e, t);
	}
	function Ps(e, t) {
		Ms(2048, 8, e, t);
	}
	function Fs(e) {
		q.flags |= 4;
		var t = q.updateQueue;
		if (t === null) t = ns(), q.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Is(e) {
		var t = ts().memoizedState;
		return Fs({
			ref: t,
			nextImpl: e
		}), function() {
			if (Ku & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ls(e, t) {
		return Ms(4, 2, e, t);
	}
	function Rs(e, t) {
		return Ms(4, 4, e, t);
	}
	function zs(e, t) {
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
	function Bs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ms(4, 4, zs.bind(null, t, e), n);
	}
	function Vs() {}
	function Hs(e, t) {
		var n = ts();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Ko(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Us(e, t) {
		var n = ts();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Ko(t, r[1])) return r[0];
		if (r = e(), Bo) {
			Je(!0);
			try {
				e();
			} finally {
				Je(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ws(e, t, n) {
		return n === void 0 || Io & 0x40000000 && !(Yu & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = kd(), q.lanes |= e, rd |= e, n);
	}
	function Gs(e, t, n, r) {
		return Fr(n, t) ? n : bo.current === null ? !(Io & 106) || Io & 0x40000000 && !(Yu & 261930) ? (Tc = !0, e.memoizedState = n) : (e = kd(), q.lanes |= e, rd |= e, t) : (e = Ws(e, n, r), Fr(e, t) || (Tc = !0), e);
	}
	function X(e, t, n, r, i) {
		var a = B.p;
		B.p = a !== 0 && 8 > a ? a : 8;
		var o = z.T, s = {};
		s.types = o === null ? null : o.types, z.T = s, rc(e, !1, t, n);
		try {
			var c = i(), l = z.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? nc(e, t, La(c, r), Od(e)) : nc(e, t, r, Od(e));
		} catch (n) {
			nc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Od());
		} finally {
			B.p = a, o !== null && s.types !== null && (o.types = s.types), z.T = o;
		}
	}
	function Ks() {}
	function qs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		X(e, Js(e).queue, t, fe, n === null ? Ks : function() {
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
				lastRenderedReducer: os,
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
				lastRenderedReducer: os,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ys(e) {
		var t = Js(e);
		t.next === null && (t = e.alternate.memoizedState), nc(e, t.next.queue, {}, Od());
	}
	function Xs() {
		return ya(sh);
	}
	function Zs() {
		return ts().memoizedState;
	}
	function Qs() {
		return ts().memoizedState;
	}
	function $s(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Od();
					e = uo(n);
					var r = fo(t, e, n);
					r !== null && (jd(r, t, n), po(r, t, n)), t = { cache: Ea() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ec(e, t, n) {
		var r = Od();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e) ? ac(t, n) : (n = bi(e, t, n, r), n !== null && (jd(n, e, r), oc(n, t, r)));
	}
	function tc(e, t, n) {
		nc(e, t, n, Od());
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
				if (i.hasEagerState = !0, i.eagerState = s, Fr(s, o)) return yi(e, t, i, 0), qu === null && vi(), !1;
			} catch {}
			if (n = bi(e, t, i, r), n !== null) return jd(n, e, r), oc(n, t, r), !0;
		}
		return !1;
	}
	function rc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Mf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e)) {
			if (t) throw Error(i(479));
		} else t = bi(e, n, r, 2), t !== null && jd(t, e, 2);
	}
	function ic(e) {
		var t = e.alternate;
		return e === q || t !== null && t === q;
	}
	function ac(e, t) {
		zo = Ro = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function oc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, dt(e, n);
		}
	}
	var sc = {
		readContext: ya,
		use: is,
		useCallback: Go,
		useContext: Go,
		useEffect: Go,
		useImperativeHandle: Go,
		useLayoutEffect: Go,
		useInsertionEffect: Go,
		useMemo: Go,
		useReducer: Go,
		useRef: Go,
		useState: Go,
		useDebugValue: Go,
		useDeferredValue: Go,
		useTransition: Go,
		useSyncExternalStore: Go,
		useId: Go,
		useHostTransitionStatus: Go,
		useFormState: Go,
		useActionState: Go,
		useOptimistic: Go,
		useMemoCache: Go,
		useCacheRefresh: Go,
		useEffectEvent: Go
	}, cc = {
		readContext: ya,
		use: is,
		useCallback: function(e, t) {
			return es().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ya,
		useEffect: Ns,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), js(4194308, 4, zs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return js(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			js(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = es();
			t = t === void 0 ? null : t;
			var r = e();
			if (Bo) {
				Je(!0);
				try {
					e();
				} finally {
					Je(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = es();
			if (n !== void 0) {
				var i = n(t);
				if (Bo) {
					Je(!0);
					try {
						n(t);
					} finally {
						Je(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ec.bind(null, q, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = es();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = gs(e);
			var t = e.queue, n = tc.bind(null, q, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			return Ws(es(), e, t);
		},
		useTransition: function() {
			var e = gs(!1);
			return e = X.bind(null, q, e.queue, !0, !1), es().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = q, a = es();
			if (K) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), qu === null) throw Error(i(349));
				Yu & 127 || ds(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ns(ps.bind(null, r, o, e), [e]), r.flags |= 2048, ks(9, { destroy: void 0 }, fs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = es(), t = qu.identifierPrefix;
			if (K) {
				var n = Gi, r = Wi;
				n = (r & ~(1 << 32 - Ye(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Vo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Wo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Xs,
		useFormState: Ts,
		useActionState: Ts,
		useOptimistic: function(e) {
			var t = es();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = rc.bind(null, q, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: as,
		useCacheRefresh: function() {
			return es().memoizedState = $s.bind(null, q);
		},
		useEffectEvent: function(e) {
			var t = es(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Ku & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, lc = {
		readContext: ya,
		use: is,
		useCallback: Hs,
		useContext: ya,
		useEffect: Ps,
		useImperativeHandle: Bs,
		useInsertionEffect: Ls,
		useLayoutEffect: Rs,
		useMemo: Us,
		useReducer: ss,
		useRef: As,
		useState: function() {
			return ss(os);
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			return Gs(ts(), J.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ss(os)[0], t = ts().memoizedState;
			return [typeof e == "boolean" ? e : rs(e), t];
		},
		useSyncExternalStore: us,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: Es,
		useActionState: Es,
		useOptimistic: function(e, t) {
			return _s(ts(), J, e, t);
		},
		useMemoCache: as,
		useCacheRefresh: Qs,
		useEffectEvent: Is
	}, uc = {
		readContext: ya,
		use: is,
		useCallback: Hs,
		useContext: ya,
		useEffect: Ps,
		useImperativeHandle: Bs,
		useInsertionEffect: Ls,
		useLayoutEffect: Rs,
		useMemo: Us,
		useReducer: ls,
		useRef: As,
		useState: function() {
			return ls(os);
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			var n = ts();
			return J === null ? Ws(n, e, t) : Gs(n, J.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ls(os)[0], t = ts().memoizedState;
			return [typeof e == "boolean" ? e : rs(e), t];
		},
		useSyncExternalStore: us,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: Os,
		useActionState: Os,
		useOptimistic: function(e, t) {
			var n = ts();
			return J === null ? (n.baseState = e, [e, n.queue.dispatch]) : _s(n, J, e, t);
		},
		useMemoCache: as,
		useCacheRefresh: Qs,
		useEffectEvent: Is
	};
	function dc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var fc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Od(), i = uo(r);
			i.payload = t, n != null && (i.callback = n), t = fo(e, i, r), t !== null && (jd(t, e, r), po(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Od(), i = uo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = fo(e, i, r), t !== null && (jd(t, e, r), po(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Od(), r = uo(n);
			r.tag = 2, t != null && (r.callback = t), t = fo(e, r, n), t !== null && (jd(t, e, n), po(t, e, n));
		}
	};
	function pc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Ir(n, r) || !Ir(i, a) : !0;
	}
	function mc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
	}
	function Z(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function hc(e) {
		mi(e);
	}
	function gc(e) {
		console.error(e);
	}
	function _c(e) {
		mi(e);
	}
	function vc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function yc(e, t, n) {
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
	function bc(e, t, n) {
		return n = uo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			vc(e, t);
		}, n;
	}
	function xc(e) {
		return e = uo(e), e.tag = 3, e;
	}
	function Sc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				yc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			yc(t, n, r), typeof i != "function" && (hd === null ? hd = /* @__PURE__ */ new Set([this]) : hd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Cc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ga(t, n, a, !0), n = To.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Eo === null ? Ud() : n.alternate === null && nd === 0 && (nd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ka ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), ff(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ka ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), ff(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return ff(e, r, a), Ud(), !1;
		}
		if (K) return t = To.current, t === null ? (r !== ta && (t = Error(i(423), { cause: r }), ca(Ii(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Ii(r, n), a = bc(e.stateNode, r, a), mo(e, a), nd !== 4 && (nd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ta && (e = Error(i(422), { cause: r }), ca(Ii(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Ii(o, n), cd === null ? cd = [o] : cd.push(o), nd !== 4 && (nd = 2), t === null) return !0;
		r = Ii(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = bc(n.stateNode, r, e), mo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (hd === null || !hd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = xc(a), Sc(a, e, n, r), mo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var wc = Error(i(461)), Tc = !1;
	function Ec(e, t, n, r) {
		t.child = e === null ? oo(t, null, n, r) : ao(t, e.child, n, r);
	}
	function Dc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return va(t), r = qo(e, t, n, o, a, i), s = Zo(), e !== null && !Tc ? (Qo(e, t, i), tl(e, t, i)) : (K && s && Ji(t), t.flags |= 1, Ec(e, t, r, i), t.child);
	}
	function Oc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Di(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, kc(e, t, a, r, i)) : (e = Ai(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !nl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Ir : n, n(o, r) && e.ref === t.ref) return tl(e, t, i);
		}
		return t.flags |= 1, e = Oi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function kc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Ir(a, r) && e.ref === t.ref) {
				if (Tc = !1, t.pendingProps = r = a, nl(e, i)) e.flags & 131072 && (Tc = !0);
				else return t.lanes = e.lanes, tl(e, t, i);
			}
		}
		return Lc(e, t, n, r, i);
	}
	function Ac(e, t, n, r) {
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
				return Mc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Va(t, a === null ? null : a.cachePool), a === null ? Co() : So(t, a), ko(t);
			else return r = t.lanes = 536870912, Mc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Va(t, null), Co(), Ao()) : (Va(t, a.cachePool), So(t, a), Ao(), t.memoizedState = null);
		return Ec(e, t, i, n), t.child;
	}
	function jc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Mc(e, t, n, r, i) {
		var a = Ba();
		return a = a === null ? null : {
			parent: Ta._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Va(t, null), Co(), ko(t), e !== null && ga(e, t, r, !0), t.childLanes = i, null;
	}
	function Nc(e, t) {
		return t = Kc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Pc(e, t, n) {
		return ao(t, e.child, null, n), e = Nc(t, t.pendingProps), e.flags |= 2, jo(t), t.memoizedState = null, e;
	}
	function Fc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (K) {
				if (r.mode === "hidden") return e = Nc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, jc(null, e);
				if (Oo(t), (e = Qi) ? (e = am(e, ea), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ui === null ? null : {
						id: Wi,
						overflow: Gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ni(e), n.return = t, t.child = n, Zi = t, Qi = null)) : e = null, e === null) throw na(t);
				return t.lanes = 536870912, null;
			}
			return Nc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Oo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Pc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Tc || ga(e, t, n, !1), a = (n & e.childLanes) !== 0, Tc || a) {
				if (bo.current === null) {
					if (r = qu, r !== null && (s = U(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, xi(e, s), jd(r, e, s), wc;
					Ud();
				}
				t = Pc(e, t, n);
			} else e = o.treeContext, Qi = lm(s.nextSibling), Zi = t, K = !0, $i = null, ea = !1, e !== null && Xi(t, e), t = Nc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Oi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Ic(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Lc(e, t, n, r, i) {
		return va(t), n = qo(e, t, n, r, void 0, i), r = Zo(), e !== null && !Tc ? (Qo(e, t, i), tl(e, t, i)) : (K && r && Ji(t), t.flags |= 1, Ec(e, t, n, i), t.child);
	}
	function Rc(e, t, n, r, i, a) {
		return va(t), t.updateQueue = null, n = Yo(t, r, n, i), Jo(e), r = Zo(), e !== null && !Tc ? (Qo(e, t, a), tl(e, t, a)) : (K && r && Ji(t), t.flags |= 1, Ec(e, t, n, a), t.child);
	}
	function zc(e, t, n, r, i) {
		if (va(t), t.stateNode === null) {
			var a = wi, o = n.contextType;
			typeof o == "object" && o && (a = ya(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = fc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, co(t), o = n.contextType, a.context = typeof o == "object" && o ? ya(o) : wi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (dc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && fc.enqueueReplaceState(a, a.state, null), _o(t, r, a, i), go(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Z(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = wi, typeof u == "object" && u && (o = ya(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && mc(t, a, r, o), so = !1;
			var f = t.memoizedState;
			a.state = f, _o(t, r, a, i), go(), l = t.memoizedState, s || f !== l || so ? (typeof d == "function" && (dc(t, n, d, r), l = t.memoizedState), (c = so || pc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, lo(e, t), o = t.memoizedProps, u = Z(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = wi, typeof l == "object" && l && (c = ya(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && mc(t, a, r, c), so = !1, f = t.memoizedState, a.state = f, _o(t, r, a, i), go();
			var p = t.memoizedState;
			o !== d || f !== p || so || e !== null && e.dependencies !== null && _a(e.dependencies) ? (typeof s == "function" && (dc(t, n, s, r), p = t.memoizedState), (u = so || pc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && _a(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Ic(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = ao(t, e.child, null, i), t.child = ao(t, null, n, i)) : Ec(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = tl(e, t, i), e;
	}
	function Bc(e, t, n, r) {
		return oa(), t.flags |= 256, Ec(e, t, n, r), t.child;
	}
	var Vc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Hc(e) {
		return {
			baseLanes: e,
			cachePool: Ha()
		};
	}
	function Uc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= od), e;
	}
	function Wc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Mo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (K) {
				if (i ? Do(t) : Ao(), (e = Qi) ? (e = am(e, ea), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ui === null ? null : {
						id: Wi,
						overflow: Gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ni(e), n.return = t, t.child = n, Zi = t, Qi = null)) : e = null, e === null) throw na(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Ao(), i = t.mode, a = Kc({
				mode: "hidden",
				children: a
			}, i), r = ji(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Hc(n), r.childLanes = Uc(e, o, n), t.memoizedState = Vc, jc(null, r)) : (Do(t), Gc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Jc(e, t, a, o, r, c, s, n);
		}
		return i ? (Ao(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Oi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = ji(i, a, n, null), i.flags |= 2) : i = Oi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, jc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Hc(n) : (a = i.cachePool, a === null ? a = Ha() : (s = Ta._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Uc(e, o, n), t.memoizedState = Vc, jc(e.child, r)) : (Do(t), n = e.child, e = n.sibling, n = Oi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Gc(e, t) {
		return t = Kc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Kc(e, t) {
		return e = Ei(22, e, null, t), e.lanes = 0, e;
	}
	function qc(e, t, n) {
		return ao(t, e.child, null, n), e = Gc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Jc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Do(t), t.flags &= -257, qc(e, t, c)) : t.memoizedState === null ? (Ao(), o = a.fallback, s = t.mode, a = Kc({
			mode: "visible",
			children: a.children
		}, s), o = ji(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, ao(t, e.child, null, c), a = t.child, a.memoizedState = Hc(c), a.childLanes = Uc(e, r, c), t.memoizedState = Vc, jc(null, a)) : (Ao(), t.child = e.child, t.flags |= 128, null);
		if (Do(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, ca({
				value: a,
				source: null,
				stack: null
			})), qc(e, t, c);
		}
		if (Tc || ga(e, t, c, !1), r = (c & e.childLanes) !== 0, Tc || r) {
			if (bo.current !== null) return qc(e, t, c);
			if (r = qu, r !== null && (a = U(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, xi(e, a), jd(r, e, a), wc;
			return om(o) || Ud(), qc(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Qi = lm(o.nextSibling), Zi = t, K = !0, $i = null, ea = !1, e !== null && Xi(t, e), t = Gc(t, a.children), t.flags |= 0x8001000, t);
	}
	function Yc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ma(e.return, t, n);
	}
	function Xc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Fo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Zc(e, t, n, r, i, a) {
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
	function Qc(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function $c(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Mo.current;
		if (t.flags & 128) return No(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, No(t, o), i === "backwards" && e !== null ? (Qc(e), Ec(e, t, r, n), Qc(e)) : Ec(e, t, r, n), r = K ? Bi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Yc(e, n, t);
			else if (e.tag === 19) Yc(e, n, t);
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
				n = Xc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Qc(t)), Zc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Fo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Zc(t, !0, n, null, a, r);
				break;
			case "together":
				Zc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Xc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Zc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function el(e, t, n) {
		var r = t.pendingProps;
		return fa(t, t.type, r.value), Ec(e, t, r.children, n), t.child;
	}
	function tl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), rd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ga(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Oi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Oi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function nl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && _a(e)));
	}
	function rl(e, t, n) {
		switch (t.tag) {
			case 3:
				xe(t, t.stateNode.containerInfo), fa(t, Ta, e.memoizedState.cache), oa();
				break;
			case 27:
			case 5:
				Ce(t);
				break;
			case 4:
				xe(t, t.stateNode.containerInfo);
				break;
			case 10:
				fa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Oo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Do(t), t.flags |= 128, null;
					r = ga(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Wc(e, t, n) : (Do(t), e = tl(e, t, n), e === null ? null : e.sibling);
				}
				Do(t);
				break;
			case 19:
				if (t.flags & 128) return $c(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ga(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return $c(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), No(t, Mo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Ac(e, t, n, t.pendingProps);
			case 24: fa(t, Ta, e.memoizedState.cache);
		}
		return tl(e, t, n);
	}
	function il(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Tc = !0;
			else {
				if (!nl(e, n) && !(t.flags & 128)) return Tc = !1, rl(e, t, n);
				Tc = !!(e.flags & 131072);
			}
		} else Tc = !1, K && t.flags & 1048576 && qi(t, Bi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Ya(t.elementType), t.type = e, typeof e == "function") Di(e) ? (r = Z(e, r), t.tag = 1, t = zc(null, t, e, r, n)) : (t.tag = 0, t = Lc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === F) {
								t.tag = 11, t = Dc(null, t, e, r, n);
								break e;
							}
							if (a === re) {
								t.tag = 14, t = Oc(null, t, e, r, n);
								break e;
							}
							if (a === ee) {
								t.tag = 10, t.type = e, t = el(null, t, n);
								break e;
							}
						}
						throw t = de(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Lc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Z(r, t.pendingProps), zc(e, t, r, a, n);
			case 3:
				e: {
					if (xe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, lo(e, t), _o(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, fa(t, Ta, r), r !== o.cache && ha(t, [Ta], n, !0), go(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Bc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Ii(Error(i(424)), t), ca(a), t = Bc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, Qi = lm(e.firstChild), Zi = t, K = !0, $i = null, ea = !0, n = oo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (oa(), r === a) {
							t = tl(e, t, n);
							break e;
						}
						Ec(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Ic(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : K || (t.stateNode = fp(t.type, t.pendingProps, ye.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ce(t), e === null && K && (r = t.stateNode = hm(t.type, t.pendingProps, ye.current), Zi = t, ea = !0, a = Qi, Sp(t.type) ? (um = a, Qi = lm(r.firstChild)) : Qi = a), Ec(e, t, t.pendingProps.children, n), Ic(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && K && ((a = r = Qi) && (r = rm(r, t.type, t.pendingProps, ea), r === null ? a = !1 : (t.stateNode = r, Zi = t, Qi = lm(r.firstChild), ea = !1, a = !0)), a || na(t)), Ce(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = qo(e, t, Xo, null, null, n), sh._currentValue = a), Ic(e, t), Ec(e, t, r, n), t.child;
			case 6: return e === null && K && ((e = n = Qi) && (n = im(n, t.pendingProps, ea), n === null ? e = !1 : (t.stateNode = n, Zi = t, Qi = null, e = !0)), e || na(t)), null;
			case 13: return Wc(e, t, n);
			case 4: return xe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ao(t, null, r, n) : Ec(e, t, r, n), t.child;
			case 11: return Dc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Ic(e, t), Ec(e, t, r, n), t.child;
			case 8:
			case 12: return Ec(e, t, t.pendingProps.children, n), t.child;
			case 10: return el(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, va(t), a = ya(a), r = r(a), t.flags |= 1, Ec(e, t, r, n), t.child;
			case 14: return Oc(e, t, t.type, t.pendingProps, n);
			case 15: return kc(e, t, t.type, t.pendingProps, n);
			case 19: return $c(e, t, n);
			case 31: return Fc(e, t, n);
			case 22: return Ac(e, t, n, t.pendingProps);
			case 24: return va(t), r = ya(Ta), e === null ? (a = Ba(), a === null && (a = qu, o = Ea(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, co(t), fa(t, Ta, a)) : ((e.lanes & n) !== 0 && (lo(e, t), _o(t, null, null, n), go()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, fa(t, Ta, r), r !== a.cache && ha(t, [Ta], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), fa(t, Ta, r))), Ec(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : K && Ji(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Ic(e, t), Ec(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function al(e) {
		e.flags |= 4;
	}
	function ol(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Bd()) e.flags |= 8192;
				else throw Xa = Ka, Wa;
			}
		} else e.flags &= -16777217;
	}
	function sl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Bd()) e.flags |= 8192;
			else throw Xa = Ka, Wa;
		}
	}
	function cl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ot(), e.lanes |= t, sd |= t);
	}
	function ll(e, t) {
		if (!K) switch (e.tailMode) {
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
	function ul(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function dl(e, t, n) {
		var r = t.pendingProps;
		switch (Yi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return ul(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), pa(Ta), Se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (aa(t) ? al(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, sa())), ul(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (al(t), o === null ? (ul(t), ol(t, a, null, r, n)) : (ul(t), sl(t, o))) : o ? o === e.memoizedState ? (ul(t), t.flags &= -16777217) : (al(t), ul(t), sl(t, o)) : (e = e.memoizedProps, e !== r && al(t), ul(t), ol(t, a, e, r, n)), null;
			case 27:
				if (we(t), n = ye.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ul(t), t.subtreeFlags &= -33554433, null;
					}
					e = ve.current, aa(t) ? ra(t, e) : (e = hm(a, r, n), t.stateNode = e, al(t));
				}
				return ul(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (we(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return ul(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = ve.current, aa(t)) ra(t, o);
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
						o[_t] = t, o[vt] = r;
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
						r && al(t);
					}
				}
				return ul(t), t.subtreeFlags &= -33554433, ol(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && al(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ye.current, aa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Zi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[_t] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || na(t, !0);
					} else e = lp(e).createTextNode(r), e[_t] = t, t.stateNode = e;
				}
				return ul(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = aa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[_t] = t;
						} else oa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ul(t), e = !1;
					} else n = sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (jo(t), t) : (jo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return ul(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = aa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[_t] = t;
						} else oa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						ul(t), a = !1;
					} else a = sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (jo(t), t) : (jo(t), null);
				}
				return jo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), cl(t, t.updateQueue), ul(t), null);
			case 4: return Se(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, ul(t), null;
			case 10: return pa(t.type), ul(t), null;
			case 19:
				if (Po(t), r = t.memoizedState, r === null) return ul(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) ll(r, !1);
					else {
						if (nd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Fo(e), o !== null) {
								for (t.flags |= 128, ll(r, !1), e = o.updateQueue, t.updateQueue = e, cl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ki(n, e), n = n.sibling;
								return No(t, Mo.current & 1 | 2), K && Ki(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Le() > pd && (t.flags |= 128, a = !0, ll(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Fo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, cl(t, e), ll(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !K) return ul(t), null;
						} else 2 * Le() - r.renderingStartTime > pd && n !== 536870912 && (t.flags |= 128, a = !0, ll(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Le(), e.sibling = null, o = Mo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || K ? No(t, o) : (n = o, _e(To, t), _e(Mo, n), Eo === null && (Eo = t)), K && Ki(t, r.treeForkCount), e;
				}
				return ul(t), null;
			case 22:
			case 23: return jo(t), wo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (ul(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ul(t), n = t.updateQueue, n !== null && cl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ge(za), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), pa(Ta), ul(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, ul(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function fl(e, t) {
		switch (Yi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return pa(Ta), Se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return we(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (jo(t), t.alternate === null) throw Error(i(340));
					oa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (jo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					oa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Po(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Se(), null;
			case 10: return pa(t.type), null;
			case 22:
			case 23: return jo(t), wo(), e !== null && ge(za), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return pa(Ta), null;
			default: return null;
		}
	}
	function pl(e, t) {
		switch (Yi(t), t.tag) {
			case 3:
				pa(Ta), Se();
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
				t.memoizedState !== null && jo(t);
				break;
			case 13:
				jo(t);
				break;
			case 19:
				Po(t);
				break;
			case 10:
				pa(t.type);
				break;
			case 22:
			case 23:
				jo(t), wo(), e !== null && ge(za);
				break;
			case 24: pa(Ta);
		}
	}
	function ml(e, t) {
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
			df(t, t.return, e);
		}
	}
	function hl(e, t, n) {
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
								df(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			df(t, t.return, e);
		}
	}
	function gl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				yo(t, n);
			} catch (t) {
				df(e, e.return, t);
			}
		}
	}
	function _l(e, t, n) {
		n.props = Z(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			df(e, t, n);
		}
	}
	function vl(e, t) {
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
						var i = e.stateNode, a = di(e.memoizedProps, i);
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
			df(e, t, n);
		}
	}
	function yl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				df(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				df(e, t, n);
			}
			else n.current = null;
		}
	}
	function bl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function xl(e) {
		for (var t = e.return; t !== null && (wl(t) && em(e.stateNode, t.stateNode), !Cl(t));) t = t.return;
	}
	function Sl(e) {
		for (var t = e.return; t !== null && (wl(t) && tm(e.stateNode, t.stateNode), !Cl(t));) t = t.return;
	}
	function Cl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function wl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Tl(e) {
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
			df(e, e.return, t);
		}
	}
	function El(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[vt] = t;
		} catch (t) {
			df(e, e.return, t);
		}
	}
	function Dl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Ol(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Dl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function kl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), bl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (bl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (kl(e, t, n, r), e = e.sibling; e !== null;) kl(e, t, n, r), e = e.sibling;
	}
	function Al(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), bl(e, r), Bt = !0;
		else if (i !== 4 && (i === 27 && (bl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Al(e, t, n, r), e = e.sibling; e !== null;) Al(e, t, n, r), e = e.sibling;
	}
	function jl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[_t] = e, t[vt] = n;
		} catch (t) {
			df(e, e.return, t);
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
				t = pi(t.default, t.share), t !== "none" && (Rl(e, n, t, null, !1) || Bl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Hl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = di(r, n), a = pi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Vl(e) : Rl(e, i, a, null, !1) ? (Vl(e), n.paired || t || Ad(e, r.onEnter)) : Bl(e.child, !1);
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
								var a = pi(n.default, n.share);
								if (a !== "none" && (Rl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Ad(e, n.onShare)) : Bl(e.child, !1)), t.delete(r), t.size === 0) break;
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
			var t = e.memoizedProps, n = di(t, e.stateNode), r = Nl === null ? void 0 : Nl.get(n), i = pi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Rl(e, n, i, null, !1) ? r === void 0 ? Ad(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Nl.delete(n), Ad(e, t.onShare)) : Bl(e.child, !1)), Nl !== null && Ul(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Wl(e), e = e.sibling;
		else Nl !== null && Ul(e);
	}
	function Gl(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = di(t, e.stateNode);
				t = pi(t.default, t.update), e.flags &= -5, t !== "none" && Rl(e, n, t, e.memoizedState = [], !1);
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
				var n = e.memoizedProps, r = e.stateNode, i = di(n, r), a = pi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Ll = 0, i = Yl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Ad(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Xl(e, t);
			e = e.sibling;
		}
	}
	var Zl = !1, Ql = !1, $l = !1, eu = !1, tu = typeof WeakSet == "function" ? WeakSet : Set, Q = null, nu = !1, ru = !1, iu = !1, au = !1;
	function ou(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Vr(e), Hr(e)) {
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
		}, gh = !1, n = (n & 335544064) === n, Q = t, t = n ? 9270 : 1024; Q !== null;) {
			if (e = Q, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Wl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Pl(e), su(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Wl(r), su(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Pl(e), su(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, Q = r) : (n && Gl(e), su(n));
			}
		}
		Nl = null;
	}
	function su(e) {
		for (; Q !== null;) {
			var t = Q, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Z(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							df(t, t.return, e);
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
					n && r !== null && (n = di(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = pi(a.default, a.update), a !== "none" && Rl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, Q = r;
				break;
			}
			Q = t.return;
		}
	}
	function cu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ou(e, n), r & 4 && ml(5, n);
				break;
			case 1:
				if (Ou(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						df(n, n.return, e);
					}
					else {
						var i = Z(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							df(n, n.return, e);
						}
					}
				}
				r & 64 && gl(n), r & 512 && vl(n, n.return);
				break;
			case 3:
				if (Ou(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						yo(e, t);
					} catch (e) {
						df(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && jl(n);
			case 26:
			case 5:
				Ou(e, n), t === null && r & 4 && Tl(n), r & 512 && vl(n, n.return);
				break;
			case 12:
				Ou(e, n);
				break;
			case 31:
				Ou(e, n), r & 4 && _u(e, n);
				break;
			case 13:
				Ou(e, n), r & 4 && vu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = hf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Zl, !r) {
					var a = t !== null && t.memoizedState !== null || Ql;
					t = Zl, i = Ql, Zl = r, (Ql = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Au(e, n, r)) : Ou(e, n), Zl = t, Ql = i;
				}
				break;
			case 30:
				Ou(e, n), r & 512 && vl(n, n.return);
				break;
			case 7: r & 512 && vl(n, n.return);
			default: Ou(e, n);
		}
	}
	function lu(e, t) {
		for (e = e.child; e !== null;) uu(e, t), e = e.sibling;
	}
	function uu(e, t) {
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
					df(e, e.return, t);
				}
				du(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, Bt = !0;
				} catch (t) {
					df(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					df(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && lu(e, t);
				break;
			default: lu(e, t);
		}
	}
	function du(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						uu(n, r);
						break e;
					case 22:
						n.memoizedState === null && du(n, r);
						break e;
					default: du(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function fu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, fu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var pu = null, mu = !1;
	function hu(e, t, n) {
		for (n = n.child; n !== null;) gu(e, t, n), n = n.sibling;
	}
	function gu(e, t, n) {
		if (qe && typeof qe.onCommitFiberUnmount == "function") try {
			qe.onCommitFiberUnmount(Ke, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Ql || yl(n, t), hu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ql && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Ql || yl(n, t), Sl(n);
				var r = pu, i = mu;
				Sp(n.type) && (pu = n.stateNode, mu = !1), hu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), pu = r, mu = i;
				break;
			case 5: Ql || yl(n, t), Sl(n);
			case 6:
				if (n.tag === 6 && Sl(n), r = pu, i = mu, pu = null, hu(e, t, n), pu = r, mu = i, pu !== null) {
					if (mu) try {
						(pu.nodeType === 9 ? pu.body : pu.nodeName === "HTML" ? pu.ownerDocument.body : pu).removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						df(n, t, e);
					}
					else try {
						pu.removeChild(n.stateNode), Bt = !0;
					} catch (e) {
						df(n, t, e);
					}
				}
				break;
			case 18:
				pu !== null && (mu ? (e = pu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(pu, n.stateNode));
				break;
			case 4:
				r = pu, i = mu, pu = n.stateNode.containerInfo, mu = !0, hu(e, t, n), pu = r, mu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				hl(2, n, t), Ql || hl(4, n, t), hu(e, t, n);
				break;
			case 1:
				Ql || (yl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && _l(n, t, r)), hu(e, t, n);
				break;
			case 21:
				hu(e, t, n);
				break;
			case 22:
				Ql = (r = Ql) || n.memoizedState !== null, hu(e, t, n), Ql = r;
				break;
			case 30:
				yl(n, t), hu(e, t, n);
				break;
			case 7:
				Ql || yl(n, t), hu(e, t, n);
				break;
			default: hu(e, t, n);
		}
	}
	function _u(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				df(t, t.return, e);
			}
		}
	}
	function vu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			df(t, t.return, e);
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
				var r = gf.bind(null, e, t);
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
							pu = l.stateNode, mu = !1;
							break e;
						}
						break;
					case 5:
						pu = l.stateNode, mu = !1;
						break e;
					case 3:
					case 4:
						pu = l.stateNode.containerInfo, mu = !0;
						break e;
				}
				l = l.return;
			}
			if (pu === null) throw Error(i(160));
			gu(s, c, o), pu = null, mu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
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
				xu(t, e, n), wu(e), a & 4 && (hl(3, e, e.return), ml(3, e), hl(5, e, e.return));
				break;
			case 1:
				xu(t, e, n), wu(e), a & 512 && (Ql || r === null || yl(r, r.return)), a & 64 && Zl && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Su, xu(t, e, n), wu(e), a & 512 && (Ql || r === null || yl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Zl) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Ct] || r[_t] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[_t] = e, At(r), t = r;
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
										r[_t] = e, At(r), t = r;
									}
									e.stateNode = t;
								}
							} else Zl || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && El(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || Ql || t.parentNode.removeChild(t)) : a.count--, n === null ? Zl || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				xu(t, e, n), wu(e), a & 512 && (Ql || r === null || yl(r, r.return)), r !== null && a & 4 && El(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = $l, $l = !1, xu(t, e, n), $l = o, wu(e), a & 512 && (Ql || r === null || yl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						an(t, ""), Bt = !0;
					} catch (t) {
						df(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, El(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (eu = !0);
				break;
			case 6:
				if (xu(t, e, n), wu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, Bt = !0;
					} catch (t) {
						df(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bt = !1, Wm = null, o = Su, Su = bm(t.containerInfo), xu(t, e, n), Su = o, wu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					df(e, e.return, t);
				}
				eu && (eu = !1, Tu(e)), Bt = !1;
				break;
			case 4:
				a = $l, $l = Zl, r = Vt(), o = Su, Su = bm(e.stateNode.containerInfo), xu(t, e, n), wu(e), Su = o, Bt && ru && (iu = !0), Bt = r, $l = a;
				break;
			case 12:
				xu(t, e, n), wu(e);
				break;
			case 31:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 13:
				xu(t, e, n), wu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (dd = Le()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Zl, l = Ql, u = $l;
				Zl = c || o, $l = u || o, Ql = l || s, xu(t, e, n), Ql = l, $l = u, Zl = c, wu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Zl || Ql || (t = s || Ql, n = Zl, r = Ql, Zl = o || Zl, Ql = t, ku(e, 2), Zl = n, Ql = r), !o && $l || lu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, bu(e, n))));
				break;
			case 19:
				xu(t, e, n), wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, bu(e, t)));
				break;
			case 30:
				a & 512 && (Ql || r === null || yl(r, r.return)), a = Vt(), o = ru, s = (n & 335544064) === n, c = e.memoizedProps, ru = s && pi(c.default, c.update) !== "none", xu(t, e, n), wu(e), s && r !== null && Bt && (e.flags |= 4), ru = o, Bt = a;
				break;
			case 21: break;
			case 7: a & 512 && (Ql || r === null || yl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: xu(t, e, n), wu(e);
		}
	}
	function wu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Dl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (wl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Cl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Al(e, Ol(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (an(l, ""), n.flags &= -33), Al(e, Ol(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						kl(e, Ol(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				df(e, e.return, t);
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
				if (au = nu = !1, Il(), Eu(t, e), !nu && !iu) {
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
					})), au = !0;
				}
				Fl = null;
				break;
			case 5:
				Eu(t, e);
				break;
			case 4:
				r = nu, nu = !1, Eu(t, e), nu && (iu = !0), nu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Eu(t, e) : Hl(e, !1));
				break;
			case 30:
				r = nu, i = Il(), nu = !1, Eu(t, e), nu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = di(a, o), o = di(n.memoizedProps, o);
				var s = pi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Ll = 0, t = Yl(e, n, t, o, s, a, !0), Ll !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Ad(e, e.memoizedProps.onUpdate), Fl = i) : i !== null && (i.push.apply(i, Fl), Fl = i), nu = e.flags & 32 ? !0 : r;
				break;
			default: Eu(t, e);
		}
	}
	function Ou(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) cu(e, t.alternate, t), t = t.sibling;
	}
	function ku(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					hl(4, n, n.return), ku(n, r);
					break;
				case 1:
					yl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && _l(n, n.return, i), ku(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					yl(n, n.return), n.tag !== 5 && n.tag !== 27 || Sl(n), ku(n, r);
					break;
				case 6:
					Sl(n);
					break;
				case 26:
					yl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Ql || i.parentNode.removeChild(i), ku(n, r);
					break;
				case 22:
					n.memoizedState === null && ku(n, r);
					break;
				case 30:
					yl(n, n.return), ku(n, r);
					break;
				case 7: yl(n, n.return);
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
					Au(i, a, n), ml(4, a);
					break;
				case 1:
					if (Au(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						df(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) vo(l[i], c);
						} catch (e) {
							df(r, r.return, e);
						}
					}
					s && o & 64 && gl(a), vl(a, a.return);
					break;
				case 27: n & 2 && jl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || xl(a), Au(i, a, n), s && r === null && o & 4 && Tl(a), vl(a, a.return);
					break;
				case 6:
					xl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Zl || Km(bm(c.ownerDocument), a.type, c), Au(i, a, n), s && r === null && o & 4 && Tl(a), vl(a, a.return);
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
					a.memoizedState === null && Au(i, a, n), vl(a, a.return);
					break;
				case 30:
					Au(i, a, n), vl(a, a.return);
					break;
				case 7: vl(a, a.return);
				default: Au(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ju(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Da(n));
	}
	function Mu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Da(e));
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
				Nu(e, t, n, r), a & 2048 && ml(9, t);
				break;
			case 1:
				Nu(e, t, n, r);
				break;
			case 3:
				Nu(e, t, n, r), i && au && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Da(a)));
				break;
			case 12:
				if (a & 2048) {
					Nu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						df(t, t.return, e);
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
					Fu(a, o, s, c, i), ml(8, o);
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
				Q = r, Uu(r, e);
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
				Vu(e), e.flags & 2048 && hl(9, e, e.return);
				break;
			case 3:
			case 12:
				Vu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, $(e)) : Vu(e);
				break;
			default: Vu(e);
		}
	}
	function $(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Q = r, Uu(r, e);
			}
			Bu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					hl(8, t, t.return), $(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, $(t));
					break;
				default: $(t);
			}
			e = e.sibling;
		}
	}
	function Uu(e, t) {
		for (; Q !== null;) {
			var n = Q;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					hl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Da(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, Q = r;
			else for (n = e; Q !== null;) {
				r = Q;
				var i = r.sibling, a = r.return;
				if (fu(r), r === n) {
					Q = null;
					break;
				}
				if (i !== null) {
					i.return = a, Q = i;
					break;
				}
				Q = a;
			}
		}
	}
	var Wu = {
		getCacheForType: function(e) {
			var t = ya(Ta), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ya(Ta).controller.signal;
		}
	}, Gu = typeof WeakMap == "function" ? WeakMap : Map, Ku = 0, qu = null, Ju = null, Yu = 0, Xu = 0, Zu = null, Qu = !1, $u = !1, ed = !1, td = 0, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = null, ld = null, ud = !1, dd = 0, fd = 0, pd = 1e400, md = null, hd = null, gd = 0, _d = null, vd = null, yd = 0, bd = 0, xd = null, Sd = null, Cd = null, wd = null, Td = null, Ed = 0, Dd = null;
	function Od() {
		return Ku & 2 && Yu !== 0 ? Yu & -Yu : z.T === null ? mt() : Mf();
	}
	function kd() {
		if (od === 0) {
			if (!(Yu & 536870912) || K) {
				var e = H;
				H <<= 1, !(H & 3932160) && (H = 262144), od = e;
			} else od = 536870912;
		}
		return e = To.current, e !== null && (e.flags |= 32), od;
	}
	function Ad(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(di(e.memoizedProps, n))), wd === null && (wd = []), wd.push(t.bind(null, r));
		}
	}
	function jd(e, t, n) {
		(e === qu && (Xu === 2 || Xu === 9) || e.cancelPendingCommit !== null) && (Rd(e, 0), Fd(e, Yu, od, !1)), ct(e, n), Ku & 2 && e === qu || (e === qu && (!(Ku & 2) && (id |= n), nd === 4 && Fd(e, Yu, od, !1)), wf(e));
	}
	function Md(e, t, n) {
		if (Ku & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || rt(e, t), a = r ? Kd(e, t) : Wd(e, t, !0), o = r;
		do {
			if (a === 0) {
				$u && !r && Fd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Pd(n)) a = Wd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = cd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Rd(c, s).flags |= 256), s = Wd(c, s, !1), s !== 2 && s !== 6) {
								if (ed && !l) {
									c.errorRecoveryDisabledLanes |= o, id |= o, a = 4;
									break e;
								}
								o = ld, ld = a, o !== null && (ld === null ? ld = o : ld.push.apply(ld, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Rd(e, 0), Fd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Fd(r, t, od, !Qu);
							break e;
						case 2:
							ld = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = dd + 300 - Le(), 10 < a)) {
						if (Fd(r, t, od, !Qu), nt(r, 0, !0) !== 0) break e;
						yd = t, r.timeoutHandle = gp(Nd.bind(null, r, n, ld, md, ud, t, od, id, sd, Qu, o, "Throttled", -0, 0), a);
						break e;
					}
					Nd(r, n, ld, md, ud, t, od, id, sd, Qu, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		wf(e);
	}
	function Nd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
		}, Nl = null, zu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? dd - Le() : (a & 4194048) === a ? fd - Le() : 0, m = eh(d, m), m !== null) ? (yd = a, e.cancelPendingCommit = m($d.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Fd(e, a, o, !l)) : $d(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Pd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Fr(a(), i)) return !1;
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
	function Fd(e, t, n, r) {
		t = it(e, t), t &= ~ad, t &= ~id, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ye(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ut(e, n, t);
	}
	function Id() {
		return Ku & 6 ? !0 : (Tf(0, !1), !1);
	}
	function Ld() {
		if (Ju !== null) {
			if (Xu === 0) var e = Ju.return;
			else e = Ju, da = ua = null, $o(e), $a = null, eo = 0, e = Ju;
			for (; e !== null;) pl(e.alternate, e), e = e.return;
			Ju = null;
		}
	}
	function Rd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), yd = 0, Ld(), qu = e, Ju = n = Oi(e.current, null), Yu = t, Xu = 0, Zu = null, Qu = !1, $u = rt(e, t), ed = !1, sd = od = ad = id = rd = nd = 0, ld = cd = null, ud = !1, td = it(e, t), vi(), n;
	}
	function zd(e, t) {
		q = null, z.H = sc, t === Ua || t === Ga ? (t = Za(), Xu = 3) : t === Wa ? (t = Za(), Xu = 4) : Xu = t === wc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Zu = t, Ju === null && (nd = 1, vc(e, Ii(t, e.current)));
	}
	function Bd() {
		var e = To.current;
		return e === null ? !0 : (Yu & 4194048) === Yu ? Eo === null : (Yu & 62914560) === Yu || Yu & 536870912 ? e === Eo : !1;
	}
	function Vd() {
		var e = z.H;
		return z.H = sc, e === null ? sc : e;
	}
	function Hd() {
		var e = z.A;
		return z.A = Wu, e;
	}
	function Ud() {
		nd = 4, Qu || (Yu & 4194048) !== Yu && To.current !== null || ($u = !0), !(rd & 0x7ffffff) && !(id & 0x7ffffff) || qu === null || Fd(qu, Yu, od, !1);
	}
	function Wd(e, t, n) {
		var r = Ku;
		Ku |= 2;
		var i = Vd(), a = Hd();
		(qu !== e || Yu !== t) && (md = null, Rd(e, t)), t = !1;
		var o = nd;
		e: do
			try {
				if (Xu !== 0 && Ju !== null) {
					var s = Ju, c = Zu;
					switch (Xu) {
						case 8:
							Ld(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							To.current === null && (t = !0);
							var l = Xu;
							if (Xu = 0, Zu = null, Xd(e, s, c, l), n && $u) {
								o = 0;
								break e;
							}
							break;
						default: l = Xu, Xu = 0, Zu = null, Xd(e, s, c, l);
					}
				}
				Gd(), o = nd;
				break;
			} catch (t) {
				zd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, da = ua = null, Ku = r, z.H = i, z.A = a, Ju === null && (qu = null, Yu = 0, vi()), o;
	}
	function Gd() {
		for (; Ju !== null;) Jd(Ju);
	}
	function Kd(e, t) {
		var n = Ku;
		Ku |= 2;
		var r = Vd(), a = Hd();
		qu !== e || Yu !== t ? (md = null, pd = Le() + 500, Rd(e, t)) : $u = rt(e, t);
		e: do
			try {
				if (Xu !== 0 && Ju !== null) {
					t = Ju;
					var o = Zu;
					t: switch (Xu) {
						case 1:
							Xu = 0, Zu = null, Xd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (qa(o)) {
								Xu = 0, Zu = null, Yd(t);
								break;
							}
							t = function() {
								Xu !== 2 && Xu !== 9 || qu !== e || (Xu = 7), wf(e);
							}, o.then(t, t);
							break e;
						case 3:
							Xu = 7;
							break e;
						case 4:
							Xu = 5;
							break e;
						case 7:
							qa(o) ? (Xu = 0, Zu = null, Yd(t)) : (Xu = 0, Zu = null, Xd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Ju.tag) {
								case 26: s = Ju.memoizedState;
								case 5:
								case 27:
									var c = Ju;
									if (s ? Ym(s) : c.stateNode.complete) {
										Xu = 0, Zu = null;
										var l = c.sibling;
										if (l !== null) Ju = l;
										else {
											var u = c.return;
											u === null ? Ju = null : (Ju = u, Zd(u));
										}
										break t;
									}
							}
							Xu = 0, Zu = null, Xd(e, t, o, 5);
							break;
						case 6:
							Xu = 0, Zu = null, Xd(e, t, o, 6);
							break;
						case 8:
							Ld(), nd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				qd();
				break;
			} catch (t) {
				zd(e, t);
			}
		while (1);
		return da = ua = null, z.H = r, z.A = a, Ku = n, Ju === null ? (qu = null, Yu = 0, vi(), nd) : 0;
	}
	function qd() {
		for (; Ju !== null && !Fe();) Jd(Ju);
	}
	function Jd(e) {
		var t = il(e.alternate, e, td);
		e.memoizedProps = e.pendingProps, t === null ? Zd(e) : Ju = t;
	}
	function Yd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Rc(n, t, t.pendingProps, t.type, void 0, Yu);
				break;
			case 11:
				t = Rc(n, t, t.pendingProps, t.type.render, t.ref, Yu);
				break;
			case 5:
				$o(t);
				var r = t;
				r === Zi && (K ? (ia(r), r.tag === 5 && r.stateNode != null && (Qi = r.stateNode)) : (ia(r), K = !0));
			default: pl(n, t), t = Ju = ki(t, td), t = il(n, t, td);
		}
		e.memoizedProps = e.pendingProps, t === null ? Zd(e) : Ju = t;
	}
	function Xd(e, t, n, r) {
		da = ua = null, $o(t), $a = null, eo = 0;
		var i = t.return;
		try {
			if (Cc(e, i, t, n, Yu)) {
				nd = 1, vc(e, Ii(n, e.current)), Ju = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Ju = i, t;
			nd = 1, vc(e, Ii(n, e.current)), Ju = null;
			return;
		}
		t.flags & 32768 ? (K || r === 1 ? e = !0 : $u || Yu & 536870912 ? e = !1 : (Qu = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = To.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Qd(t, e)) : Zd(t);
	}
	function Zd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Qd(t, Qu);
				return;
			}
			e = t.return;
			var n = dl(t.alternate, t, td);
			if (n !== null) {
				Ju = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Ju = t;
				return;
			}
			Ju = t = e;
		} while (t !== null);
		nd === 0 && (nd = 5);
	}
	function Qd(e, t) {
		do {
			var n = fl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Ju = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Ju = e;
				return;
			}
			Ju = e = n;
		} while (e !== null);
		nd = 6, Ju = null;
	}
	function $d(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			cf();
		while (gd !== 0);
		if (Ku & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === qu && (Ju = qu = null, Yu = 0), vd = t, _d = e, yd = n, xd = a, Sd = r, ef(e, t, n, s, c, l, f);
		}
	}
	function ef(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (bd = s, s |= _i, lt(e, n, s, r, i, a), wd = null, (n & 335544064) === n ? (Td = Aa(e), r = 10262) : (Td = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, _f(Ve, function() {
			return lf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Ml = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = z.T, z.T = null, i = B.p, B.p = 2, a = Ku, Ku |= 4;
			try {
				ou(e, t, n);
			} finally {
				Ku = a, B.p = i, z.T = r;
			}
		}
		gd = 1, Ml ? Cd = Mp(o, e.containerInfo, Td, rf, af, nf, of, lf, tf, null, null) : (rf(), af(), of());
	}
	function tf(e) {
		gd !== 0 && (0, _d.onRecoverableError)(e, { componentStack: null });
	}
	function nf() {
		gd === 3 && (gd = 0, Du(vd, _d), gd = 4);
	}
	function rf() {
		if (gd === 1) {
			gd = 0;
			var e = _d, t = vd, n = yd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = z.T, z.T = null;
				var i = B.p;
				B.p = 2;
				var a = Ku;
				Ku |= 4;
				try {
					ru = iu = !1, Cu(t, e, n), n = cp;
					var o = Vr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Br(s.ownerDocument.documentElement, s)) {
						if (c !== null && Hr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = zr(s, h), v = zr(s, g);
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
					Ku = a, B.p = i, z.T = r;
				}
			}
			e.current = t, gd = 2;
		}
	}
	function af() {
		if (gd === 2) {
			gd = 0;
			var e = _d, t = vd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = z.T, z.T = null;
				var r = B.p;
				B.p = 2;
				var i = Ku;
				Ku |= 4;
				try {
					cu(e, t.alternate, t);
				} finally {
					Ku = i, B.p = r, z.T = n;
				}
			}
			gd = 3;
		}
	}
	function of() {
		if (gd === 4 || gd === 3) {
			gd = 0;
			var e = Cd;
			Cd = null, Ie();
			var t = _d, n = vd, r = yd, i = Sd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? gd = 5 : (gd = 0, vd = _d = null, sf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (hd = null), pt(r), n = n.stateNode, qe && typeof qe.onCommitFiberRoot == "function") try {
				qe.onCommitFiberRoot(Ke, n, void 0, (n.current.flags & 128) == 128);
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
			if (i = wd, o = Td, Td = null, i !== null && (wd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			yd & 3 && cf(), wf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Dd ? Ed++ : (Ed = 0, Dd = t) : (Ed = 0, Dd = null), Tf(0, !1);
		}
	}
	function sf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Da(t)));
	}
	function cf() {
		return Cd !== null && (Cd.skipTransition(), Cd = null), rf(), af(), of(), lf();
	}
	function lf() {
		if (gd !== 5) return !1;
		var e = _d, t = bd;
		bd = 0;
		var n = pt(yd), r = z.T, a = B.p;
		try {
			B.p = 32 > n ? 32 : n, z.T = null, n = xd, xd = null;
			var o = _d, s = yd;
			if (gd = 0, vd = _d = null, yd = 0, Ku & 6) throw Error(i(331));
			var c = Ku;
			if (Ku |= 4, Hu(o.current), Pu(o, o.current, s, n), Ku = c, Tf(0, !1), qe && typeof qe.onPostCommitFiberRoot == "function") try {
				qe.onPostCommitFiberRoot(Ke, o);
			} catch {}
			return !0;
		} finally {
			B.p = a, z.T = r, sf(e, t);
		}
	}
	function uf(e, t, n) {
		t = Ii(n, t), t = bc(e.stateNode, t, 2), e = fo(e, t, 2), e !== null && (ct(e, 2), wf(e));
	}
	function df(e, t, n) {
		if (e.tag === 3) uf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				uf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (hd === null || !hd.has(r))) {
					e = Ii(n, e), n = xc(2), r = fo(t, n, 2), r !== null && (Sc(n, r, t, e), ct(r, 2), wf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function ff(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Gu();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (ed = !0, i.add(n), e = pf.bind(null, e, t, n), t.then(e, e));
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, qu === e && (Yu & n) === n && (nd === 4 || nd === 3 && (Yu & 62914560) === Yu && 300 > Le() - dd ? Ku & 2 ? ad |= n : Rd(e, 0) : ad |= n, sd === Yu && (sd = 0)), wf(e);
	}
	function mf(e, t) {
		t === 0 && (t = ot()), e = xi(e, t), e !== null && (ct(e, t), wf(e));
	}
	function hf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), mf(e, n);
	}
	function gf(e, t) {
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
		r !== null && r.delete(t), mf(e, n);
	}
	function _f(e, t) {
		return Ne(e, t);
	}
	var vf = null, yf = null, bf = !1, xf = !1, Sf = !1, Cf = 0;
	function wf(e) {
		e !== yf && e.next === null && (yf === null ? vf = yf = e : yf = yf.next = e), xf = !0, bf || (bf = !0, jf());
	}
	function Tf(e, t) {
		if (!Sf && xf) {
			Sf = !0;
			do
				for (var n = !1, r = vf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ye(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Af(r, a));
						} else a = Yu, a = nt(r, r === qu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || rt(r, a) || (n = !0, Af(r, a));
					}
					r = r.next;
				}
			while (n);
			Sf = !1;
		}
	}
	function Ef() {
		Df();
	}
	function Df() {
		xf = bf = !1;
		var e = 0;
		Cf !== 0 && hp() && (e = Cf);
		for (var t = Le(), n = null, r = vf; r !== null;) {
			var i = r.next, a = Of(r, t);
			a === 0 ? (r.next = null, n === null ? vf = i : n.next = i, i === null && (yf = n)) : (n = r, (e !== 0 || a & 3) && (xf = !0)), r = i;
		}
		gd !== 0 && gd !== 5 || Tf(e, !1), Cf !== 0 && (Cf = 0);
	}
	function Of(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ye(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = at(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = qu, n = Yu, n = nt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Xu === 2 || Xu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Pe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || rt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Pe(r), pt(n)) {
				case 2:
				case 8:
					n = Be;
					break;
				case 32:
					n = Ve;
					break;
				case 268435456:
					n = Ue;
					break;
				default: n = Ve;
			}
			return r = kf.bind(null, e), n = Ne(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Pe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function kf(e, t) {
		if (gd !== 0 && gd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (cf() && e.callbackNode !== n) return null;
		var r = Yu;
		return r = nt(e, e === qu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Md(e, r, t), Of(e, Le()), e.callbackNode != null && e.callbackNode === n ? kf.bind(null, e) : null);
	}
	function Af(e, t) {
		if (cf()) return null;
		Md(e, t, !0);
	}
	function jf() {
		bp(function() {
			Ku & 6 ? Ne(ze, Ef) : Df();
		});
	}
	function Mf() {
		if (Cf === 0) {
			var e = Na;
			e === 0 && (e = $e, $e <<= 1, !($e & 261888) && ($e = 256)), Cf = e;
		}
		return Cf;
	}
	function Nf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fn(e);
	}
	function Pf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Nf((i[vt] || null).action), o = r.submitter;
			o && (t = (t = o[vt] || null) ? Nf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Nn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Cf !== 0) {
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
	for (var Ff = 0; Ff < ci.length; Ff++) {
		var If = ci[Ff];
		li(If.toLowerCase(), "on" + (If[0].toUpperCase() + If.slice(1)));
	}
	li(ei, "onAnimationEnd"), li(ti, "onAnimationIteration"), li(ni, "onAnimationStart"), li("dblclick", "onDoubleClick"), li("focusin", "onFocus"), li("focusout", "onBlur"), li(ri, "onTransitionRun"), li(ii, "onTransitionStart"), li(ai, "onTransitionCancel"), li(oi, "onTransitionEnd"), Ft("onMouseEnter", ["mouseout", "mouseover"]), Ft("onMouseLeave", ["mouseout", "mouseover"]), Ft("onPointerEnter", ["pointerout", "pointerover"]), Ft("onPointerLeave", ["pointerout", "pointerover"]), Pt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Pt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Pt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Pt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Pt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lf));
	function zf(e, t) {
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
						mi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						mi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Bf(e, t) {
		var n = t[W];
		n === void 0 && (n = t[W] = /* @__PURE__ */ new Set());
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
				t !== "selectionchange" && (Rf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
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
				var c = si.get(e);
				if (c !== void 0) {
					var l = Nn, u = e;
					switch (e) {
						case "keypress": if (kn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Zn;
							break;
						case "focusin":
							u = "focus", l = Hn;
							break;
						case "focusout":
							u = "blur", l = Hn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Hn;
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
							l = Bn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Vn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = er;
							break;
						case ei:
						case ti:
						case ni:
							l = Un;
							break;
						case oi:
							l = tr;
							break;
						case "scroll":
						case "scrollend":
							l = Fn;
							break;
						case "wheel":
							l = nr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Wn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Qn;
							break;
						case "submit":
							l = $n;
							break;
						case "toggle":
						case "beforetoggle": l = rr;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== mn && (u = n.relatedTarget || n.fromElement) && (Et(u) || u[yt])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Et(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Bn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Qn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Ot(c), h = l == null ? u : Ot(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Et(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? E(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Ot(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Cr;
					else if (_r(c)) {
						if (wr) _ = Nr;
						else {
							_ = jr;
							var v = Ar;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ln(r.elementType) && (_ = Cr) : _ = Mr;
					if (_ &&= _(e, r)) {
						vr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Ot(r) : window, e) {
					case "focusin":
						(_r(v) || v.contentEditable === "true") && (Wr = v, Gr = r, Kr = null);
						break;
					case "focusout":
						Kr = Gr = Wr = null;
						break;
					case "mousedown":
						qr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						qr = !1, Jr(s, n, i);
						break;
					case "selectionchange": if (Ur) break;
					case "keydown":
					case "keyup": Jr(s, n, i);
				}
				var y;
				if (ar) e: {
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
				else pr ? dr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (cr && n.locale !== "ko" && (pr || b !== "onCompositionStart" ? b === "onCompositionEnd" && pr && (y = On()) : (Tn = i, En = "value" in Tn ? Tn.value : Tn.textContent, pr = !0)), v = qf(r, b), 0 < v.length && (b = new Gn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = fr(n), y !== null && (b.data = y)))), (y = sr ? mr(e, n) : hr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new Gn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Pf(s, e, r, n, i);
			}
			zf(s, t);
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
				r != null && Bf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Bf("scrollend", e);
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
				Bf("beforetoggle", e), Bf("toggle", e), Ht(e, "popover", r);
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
				r != null && Bf("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Bf("scrollend", e);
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
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[vt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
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
				Bf("error", e), Bf("load", e);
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
				Bf("invalid", e);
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
				for (a in Bf("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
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
				for (s in Bf("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
				Bf("beforetoggle", e), Bf("toggle", e), Bf("cancel", e), Bf("close", e);
				break;
			case "iframe":
			case "object":
				Bf("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Lf.length; r++) Bf(Lf[r], e);
				break;
			case "image":
				Bf("error", e), Bf("load", e);
				break;
			case "details":
				Bf("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Bf("error", e), Bf("load", e);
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
		return n = lp(n).createElement(e), n[_t] = r, n[vt] = t, np(n, e, t), At(n), n;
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
		var e = xm.f(), t = Id();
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
			if (!(a[Ct] || a[_t] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
		$$typeof: ee,
		Provider: null,
		Consumer: null,
		_currentValue: fe,
		_currentValue2: fe,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = st(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = st(0), this.hiddenUpdates = st(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ei(3, null, null, t), e.current = a, a.stateNode = e, t = Ea(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, co(a), e;
	}
	function uh(e) {
		return e ? (e = wi, e) : wi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = uo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = fo(e, r, t), n !== null && (jd(n, e, t), po(n, e, t));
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
			var t = xi(e, 67108864);
			t !== null && jd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Od();
			t = ft(t);
			var n = xi(e, t);
			n !== null && jd(n, e, t), ph(e, t);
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
								var o = tt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ye(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									wf(a), !(Ku & 6) && (pd = Le() + 500, Tf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = xi(a, 2), s !== null && jd(s, a, 2), Id(), ph(a, 2);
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
				case Ue: return 268435456;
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
						e.blockedOn = t, ht(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, ht(e.priority, function() {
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
			var i = n[r], a = n[r + 1], o = i[vt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[vt] || null) s = o.formAction;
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
		dh(t.current, Od(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Id(), t[yt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = mt();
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
			Ke = Jh.inject(qh), qe = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = hc, s = gc, c = _c;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[yt] = t.current, Uf(e), new Wh(t);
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
// node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var w = Object.defineProperty, T = (e, t) => w(e, "name", {
	value: t,
	configurable: !0
});
function E(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
T(E, "setRef");
function D(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = E(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : E(e[t], null);
			}
		};
	};
}
T(D, "composeRefs");
function O(...e) {
	return _.useCallback(D(...e), e);
}
T(O, "useComposedRefs");
// node_modules/@radix-ui/react-slot/dist/index.mjs
var k = Object.defineProperty, A = (e, t) => k(e, "name", {
	value: t,
	configurable: !0
});
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = _.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		r = ae(r), _.Children.forEach(r, (e) => {
			if (ne(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				for (; ie(n) && typeof le == "function";) n = le(n._payload);
				a = ee(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = _.cloneElement(a, void 0, s) : !o && _.Children.count(r) === 1 && _.isValidElement(r) && (a = r);
		let c = a ? te(a) : void 0, l = O(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? ce(e) : se(e));
			return r;
		}
		let u = F(i, a.props ?? {});
		return a.type !== _.Fragment && (u.ref = n ? l : c), _.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
A(j, "createSlot");
var M = /* @__PURE__ */ j("Slot"), N = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = /* @__PURE__ */ A((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = N, t;
}
A(P, "createSlottable");
var ee = /* @__PURE__ */ A((e, t) => "child" in e.props ? _.isValidElement(t) ? _.cloneElement(t, void 0, e.props.children(t.props.children)) : null : _.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function F(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = oe(a, i));
	}
	return {
		...e,
		...n
	};
}
A(F, "mergeProps");
function te(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
A(te, "getElementRef");
function ne(e) {
	return _.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === N;
}
A(ne, "isSlottable");
var re = Symbol.for("react.lazy");
function ie(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === re && "_payload" in e && I(e._payload);
}
A(ie, "isLazyComponent");
function I(e) {
	return typeof e == "object" && !!e && "then" in e;
}
A(I, "isPromiseLike");
function ae(e) {
	let t = e;
	for (; ie(t) && typeof le == "function";) t = le(t._payload);
	return t;
}
A(ae, "useUnwrappedLazy");
function oe(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
A(oe, "concatAriaDescribedby");
var se = /* @__PURE__ */ A((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ce = /* @__PURE__ */ A((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), le = _.use;
// node_modules/clsx/dist/clsx.mjs
function L(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = L(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function ue() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = L(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/class-variance-authority/dist/index.mjs
var de = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, R = ue, z = (e, t) => (n) => {
	if (t?.variants == null) return R(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = de(t) || de(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return R(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, B = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, fe = (e, t) => ({
	classGroupId: e,
	validator: t
}), pe = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), me = "-", he = [], ge = "arbitrary..", _e = (e) => {
	let t = ye(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return V(e);
			let n = e.split(me);
			return ve(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? B(i, t) : t : i || he;
			}
			return n[e] || he;
		}
	};
}, ve = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ve(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(me) : e.slice(t).join(me), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, V = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ge + r : void 0;
})(), ye = (e) => {
	let { theme: t, classGroups: n } = e;
	return be(n, t);
}, be = (e, t) => {
	let n = pe();
	for (let r in e) xe(e[r], n, r, t);
	return n;
}, xe = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) Se(e[a], t, n, r);
}, Se = (e, t, n, r) => {
	typeof e == "string" ? Ce(e, t, n) : typeof e == "function" ? we(e, t, n, r) : Te(e, t, n, r);
}, Ce = (e, t, n) => {
	let r = e === "" ? t : Ee(t, e);
	r.classGroupId = n;
}, we = (e, t, n, r) => {
	De(e) ? xe(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(fe(n, e)));
}, Te = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		xe(o, Ee(t, a), n, r);
	}
}, Ee = (e, t) => {
	let n = e, r = t.split(me), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = pe(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, De = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Oe = (e) => {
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
}, ke = "!", Ae = ":", je = [], Me = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Ne = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Ae) {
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
		s.endsWith(ke) ? (c = s.slice(0, -1), l = !0) : s.startsWith(ke) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(ke) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Me(t, l, c, d);
	};
	if (t) {
		let e = t + Ae, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Me(je, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Pe = (e) => {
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
}, Fe = (e) => ({
	cache: Oe(e.cacheSize),
	parseClassName: Ne(e),
	sortModifiers: Pe(e),
	postfixLookupClassGroupIds: Ie(e),
	..._e(e)
}), Ie = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, Le = /\s+/, Re = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(Le), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + ke : _, y = v + g;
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
}, ze = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Be(n)) && (i && (i += " "), i += r);
	return i;
}, Be = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Be(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ve = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Fe(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Re(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ze(...e));
}, He = [], Ue = (e) => {
	let t = (t) => t[e] || He;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, We = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ge = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Ke = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, qe = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Je = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Ye = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, Xe = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, Ze = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Qe = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, $e = (e) => Ke.test(e), H = (e) => !!e && !Number.isNaN(Number(e)), et = (e) => !!e && Number.isInteger(Number(e)), tt = (e) => e.endsWith("%") && H(e.slice(0, -1)), nt = (e) => qe.test(e), rt = () => !0, it = (e) => Je.test(e) && !Ye.test(e), at = (e) => Xe.test(e) && !Ye.test(e), ot = () => !1, st = (e) => Ze.test(e), ct = (e) => Qe.test(e), lt = (e) => !U(e) && !W(e), ut = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), dt = (e) => Ot(e, Mt, ot), U = (e) => We.test(e), ft = (e) => Ot(e, Nt, it), pt = (e) => Ot(e, Pt, at), mt = (e) => Ot(e, Ft, H), ht = (e) => Ot(e, Lt, rt), gt = (e) => Ot(e, It, ot), _t = (e) => Ot(e, At, ot), vt = (e) => Ot(e, jt, ct), yt = (e) => Ot(e, Rt, st), W = (e) => Ge.test(e), bt = (e) => kt(e, Nt), xt = (e) => kt(e, Pt, !0), St = (e) => kt(e, It), Ct = (e) => kt(e, At), wt = (e) => kt(e, Mt), Tt = (e) => kt(e, jt), Et = (e) => kt(e, Rt, !0), Dt = (e) => kt(e, Lt, !0), Ot = (e, t, n) => {
	let r = We.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, kt = (e, t, n = !1) => {
	let r = Ge.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, At = (e) => e === "position" || e === "percentage", jt = (e) => e === "image" || e === "url", Mt = (e) => e === "length" || e === "size" || e === "bg-size", Nt = (e) => e === "length", Pt = (e) => e !== "color", Ft = (e) => e === "number", It = (e) => e === "family-name", Lt = (e) => e === "number" || e === "weight", Rt = (e) => e === "shadow", zt = /*#__PURE__*/ Ve(() => {
	let e = Ue("color"), t = Ue("font"), n = Ue("text"), r = Ue("font-weight"), i = Ue("tracking"), a = Ue("leading"), o = Ue("breakpoint"), s = Ue("container"), c = Ue("spacing"), l = Ue("radius"), u = Ue("shadow"), d = Ue("inset-shadow"), f = Ue("text-shadow"), p = Ue("drop-shadow"), m = Ue("blur"), h = Ue("perspective"), g = Ue("aspect"), _ = Ue("ease"), v = Ue("animate"), y = () => [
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
		$e,
		"full",
		"auto",
		...w()
	], E = () => [
		et,
		"none",
		"subgrid",
		W,
		U
	], D = () => [
		"auto",
		{ span: [
			"full",
			et,
			W,
			U
		] },
		et,
		W,
		U
	], O = () => [
		et,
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
	], M = () => ["auto", ...w()], N = () => [
		$e,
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
	], P = () => [
		s,
		$e,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ee = () => [
		$e,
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
	], F = () => [
		e,
		W,
		U
	], te = () => [
		...b(),
		Ct,
		_t,
		{ position: [W, U] }
	], ne = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], re = () => [
		"auto",
		"cover",
		"contain",
		wt,
		dt,
		{ size: [W, U] }
	], ie = () => [
		tt,
		bt,
		ft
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
		bt,
		ft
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
		tt,
		xt,
		pt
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
		$e,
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
			blur: [nt],
			breakpoint: [nt],
			color: [rt],
			container: [nt],
			"drop-shadow": [nt],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [lt],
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
			"inset-shadow": [nt],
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
			radius: [nt],
			shadow: [nt],
			spacing: ["px", H],
			text: [nt],
			"text-shadow": [nt],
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
				$e,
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
			"container-named": [ut],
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
				et,
				"auto",
				W,
				U
			] }],
			basis: [{ basis: [
				$e,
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
				$e,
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
				et,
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
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...ee()] }],
			"min-block-size": [{ "min-block": ["auto", ...ee()] }],
			"max-block-size": [{ "max-block": ["none", ...ee()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				bt,
				ft
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Dt,
				ht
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
				tt,
				U
			] }],
			"font-family": [{ font: [
				St,
				gt,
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
			"placeholder-color": [{ placeholder: F() }],
			"text-color": [{ text: F() }],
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
				bt,
				Ct,
				ft
			] }],
			"text-decoration-color": [{ decoration: F() }],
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
				et,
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
			"bg-position": [{ bg: te() }],
			"bg-repeat": [{ bg: ne() }],
			"bg-size": [{ bg: re() }],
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
						et,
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
						et,
						W,
						U
					]
				},
				Tt,
				vt
			] }],
			"bg-color": [{ bg: F() }],
			"gradient-from-pos": [{ from: ie() }],
			"gradient-via-pos": [{ via: ie() }],
			"gradient-to-pos": [{ to: ie() }],
			"gradient-from": [{ from: F() }],
			"gradient-via": [{ via: F() }],
			"gradient-to": [{ to: F() }],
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
			"border-color": [{ border: F() }],
			"border-color-x": [{ "border-x": F() }],
			"border-color-y": [{ "border-y": F() }],
			"border-color-s": [{ "border-s": F() }],
			"border-color-e": [{ "border-e": F() }],
			"border-color-bs": [{ "border-bs": F() }],
			"border-color-be": [{ "border-be": F() }],
			"border-color-t": [{ "border-t": F() }],
			"border-color-r": [{ "border-r": F() }],
			"border-color-b": [{ "border-b": F() }],
			"border-color-l": [{ "border-l": F() }],
			"divide-color": [{ divide: F() }],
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
				bt,
				ft
			] }],
			"outline-color": [{ outline: F() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Et,
				yt
			] }],
			"shadow-color": [{ shadow: F() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Et,
				yt
			] }],
			"inset-shadow-color": [{ "inset-shadow": F() }],
			"ring-w": [{ ring: ae() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: F() }],
			"ring-offset-w": [{ "ring-offset": [H, ft] }],
			"ring-offset-color": [{ "ring-offset": F() }],
			"inset-ring-w": [{ "inset-ring": ae() }],
			"inset-ring-color": [{ "inset-ring": F() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Et,
				yt
			] }],
			"text-shadow-color": [{ "text-shadow": F() }],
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
			"mask-image-linear-from-color": [{ "mask-linear-from": F() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": F() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ce() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ce() }],
			"mask-image-t-from-color": [{ "mask-t-from": F() }],
			"mask-image-t-to-color": [{ "mask-t-to": F() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ce() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ce() }],
			"mask-image-r-from-color": [{ "mask-r-from": F() }],
			"mask-image-r-to-color": [{ "mask-r-to": F() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ce() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ce() }],
			"mask-image-b-from-color": [{ "mask-b-from": F() }],
			"mask-image-b-to-color": [{ "mask-b-to": F() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ce() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ce() }],
			"mask-image-l-from-color": [{ "mask-l-from": F() }],
			"mask-image-l-to-color": [{ "mask-l-to": F() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ce() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ce() }],
			"mask-image-x-from-color": [{ "mask-x-from": F() }],
			"mask-image-x-to-color": [{ "mask-x-to": F() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ce() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ce() }],
			"mask-image-y-from-color": [{ "mask-y-from": F() }],
			"mask-image-y-to-color": [{ "mask-y-to": F() }],
			"mask-image-radial": [{ "mask-radial": [W, U] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ce() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ce() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": F() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": F() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [H] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": ce() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ce() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": F() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": F() }],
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
			"mask-position": [{ mask: te() }],
			"mask-repeat": [{ mask: ne() }],
			"mask-size": [{ mask: re() }],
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
				Et,
				yt
			] }],
			"drop-shadow-color": [{ "drop-shadow": F() }],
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
				et,
				W,
				U
			] }],
			accent: [{ accent: F() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: F() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": F() }],
			"scrollbar-track-color": [{ "scrollbar-track": F() }],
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
			fill: [{ fill: ["none", ...F()] }],
			"stroke-w": [{ stroke: [
				H,
				bt,
				ft,
				mt
			] }],
			stroke: [{ stroke: ["none", ...F()] }],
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
function Bt(...e) {
	return zt(ue(e));
}
// components/ui/button.tsx
var Vt = z("inline-flex items-center justify-center whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50", {
	variants: {
		variant: {
			default: "btn btn-accent",
			outline: "btn btn-quiet",
			secondary: "btn btn-quiet",
			ghost: "text-link",
			link: "text-link",
			destructive: "btn"
		},
		size: {
			default: "",
			sm: "",
			lg: "",
			icon: ""
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), Ht = _.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) => /* @__PURE__ */ (0, x.jsx)(r ? M : "button", {
	className: Bt(Vt({
		variant: t,
		size: n,
		className: e
	})),
	ref: a,
	...i
}));
Ht.displayName = "Button";
// components/ui/balloons.tsx
var Ut = _.forwardRef(({ type: e = "default", text: t, fontSize: n = 120, color: r = "#3e2112", className: i, onLaunch: a }, o) => {
	let s = _.useCallback(() => {
		matchMedia("(prefers-reduced-motion: reduce)").matches || import("./index.esm-BilcXeZO.mjs").then(({ balloons: i, textBalloons: a }) => e === "text" && t ? a([{
			text: t,
			fontSize: n,
			color: r
		}]) : i()).catch((e) => console.warn("Balloon animation unavailable", e)), a?.();
	}, [
		e,
		t,
		n,
		r,
		a
	]);
	return _.useImperativeHandle(o, () => ({ launchAnimation: s }), [s]), /* @__PURE__ */ (0, x.jsx)("div", {
		className: Bt("balloons-container", i),
		"aria-hidden": "true"
	});
});
Ut.displayName = "Balloons";
// components/ui/pickup-calendar.tsx
var Wt = (e) => [
	e.getFullYear(),
	String(e.getMonth() + 1).padStart(2, "0"),
	String(e.getDate()).padStart(2, "0")
].join("-");
function Gt({ value: e, onChange: t, error: n }) {
	let r = new Date(Date.now() + 864e5), i = e ? new Date(e) : null, [a, o] = (0, _.useState)(() => new Date((i || r).getFullYear(), (i || r).getMonth(), 1)), s = (0, _.useId)(), c = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), l = (a.getDay() + 6) % 7, u = Array.from({ length: Math.ceil((l + c) / 7) * 7 }, (e, t) => t - l + 1), d = e.split("T")[0], f = e.split("T")[1] || "";
	function p(e) {
		let n = f || "16:00";
		if (/* @__PURE__ */ new Date(Wt(e) + "T" + n) < r) {
			let e = /* @__PURE__ */ new Date(Math.ceil(r.getTime() / 18e5) * 30 * 6e4);
			n = String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0");
		}
		t(Wt(e) + "T" + n);
	}
	function m(e) {
		o((t) => new Date(t.getFullYear(), t.getMonth() + e, 1));
	}
	function h(e, t) {
		let n = {
			ArrowLeft: -1,
			ArrowRight: 1,
			ArrowUp: -7,
			ArrowDown: 7
		};
		if (!(e.key in n)) return;
		e.preventDefault();
		let i = new Date(t);
		i.setDate(i.getDate() + n[e.key]), Wt(i) < Wt(r) || (o(new Date(i.getFullYear(), i.getMonth(), 1)), requestAnimationFrame(() => document.querySelector("[data-calendar-day=\"" + Wt(i) + "\"]")?.focus()));
	}
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "pickup-field wide",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "pickup-label",
				children: [/* @__PURE__ */ (0, x.jsxs)("label", {
					id: s,
					htmlFor: "eventDate",
					children: ["Choose your pickup date ", /* @__PURE__ */ (0, x.jsx)("span", {
						className: "required-label",
						children: "(required)"
					})]
				}), /* @__PURE__ */ (0, x.jsx)("span", { children: "At least 24 hours ahead" })]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "pickup-layout",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "pickup-calendar",
					role: "group",
					"aria-labelledby": s,
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "calendar-heading",
							children: [
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									"aria-label": "Previous month",
									onClick: () => m(-1),
									disabled: a.getFullYear() === r.getFullYear() && a.getMonth() <= r.getMonth(),
									children: "‹"
								}),
								/* @__PURE__ */ (0, x.jsx)("strong", {
									"aria-live": "polite",
									children: a.toLocaleDateString("en-IN", {
										month: "long",
										year: "numeric"
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									"aria-label": "Next month",
									onClick: () => m(1),
									children: "›"
								})
							]
						}),
						/* @__PURE__ */ (0, x.jsx)("div", {
							className: "calendar-weekdays",
							"aria-hidden": "true",
							children: [
								"M",
								"T",
								"W",
								"T",
								"F",
								"S",
								"S"
							].map((e, t) => /* @__PURE__ */ (0, x.jsx)("span", { children: e }, t))
						}),
						/* @__PURE__ */ (0, x.jsx)("div", {
							className: "calendar-days",
							children: u.map((e, t) => {
								if (e < 1 || e > c) return /* @__PURE__ */ (0, x.jsx)("span", {}, t);
								let i = new Date(a.getFullYear(), a.getMonth(), e), o = Wt(i) < Wt(r);
								return /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									id: d === Wt(i) || !d && Wt(i) === Wt(r) ? "eventDate" : void 0,
									"data-calendar-day": Wt(i),
									"aria-label": i.toLocaleDateString("en-IN", {
										weekday: "long",
										day: "numeric",
										month: "long",
										year: "numeric"
									}),
									"aria-pressed": d === Wt(i),
									"aria-invalid": !!n,
									"aria-describedby": "eventDate-error",
									disabled: o,
									onClick: () => p(i),
									onKeyDown: (e) => h(e, i),
									children: e
								}, t);
							})
						})
					]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "pickup-summary",
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "calendar-summary-label",
							children: "Your pickup"
						}),
						/* @__PURE__ */ (0, x.jsx)("p", {
							className: "selected-date",
							children: i ? i.toLocaleDateString("en-IN", {
								day: "numeric",
								month: "long"
							}) : "Pick a day for your celebration."
						}),
						/* @__PURE__ */ (0, x.jsx)("label", {
							htmlFor: "pickup-time",
							children: "Preferred pickup time"
						}),
						/* @__PURE__ */ (0, x.jsx)("input", {
							id: "pickup-time",
							type: "time",
							value: f,
							disabled: !d,
							onChange: (e) => t(d + "T" + e.target.value),
							"aria-describedby": "eventDate-error"
						}),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "The owner will confirm the time and availability." })
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("span", {
				className: "field-error",
				id: "eventDate-error",
				children: n || ""
			})
		]
	});
}
// components/cake-inquiry.tsx
var Kt = {
	eventDate: "",
	servings: "",
	flavor: "",
	design: "",
	budget: ""
}, qt = [
	"When’s the celebration?",
	"Make it your kind of cake.",
	"A final look before we chat."
];
function Jt() {
	let [e, t] = (0, _.useState)(0), [n, r] = (0, _.useState)(Kt), [i, a] = (0, _.useState)({}), [o, s] = (0, _.useState)(!1), [c, l] = (0, _.useState)(""), u = (0, _.useRef)(null), d = (0, _.useRef)(null), f = [
		["eventDate", "servings"],
		[
			"flavor",
			"design",
			"budget"
		],
		[]
	];
	function p(e, t) {
		r((n) => ({
			...n,
			[e]: t
		})), s(!1), a((t) => ({
			...t,
			[e]: void 0
		}));
	}
	function m(e) {
		t(e), requestAnimationFrame(() => d.current?.focus());
	}
	function h(r) {
		r.preventDefault();
		let i = window.BakeInquiry.validate(n, Date.now()), o = e === 2 ? Object.keys(i) : f[e].filter((e) => i[e]);
		if (o.length) {
			a(i);
			let e = o[0], n = +!f[0].includes(e);
			t(n), requestAnimationFrame(() => document.getElementById(e)?.focus());
		} else if (a({}), e < 2) m(e + 1);
		else {
			s(!0), requestAnimationFrame(() => d.current?.focus());
			try {
				u.current?.launchAnimation();
			} catch {
				l("Your message is ready. Continue to WhatsApp below.");
			}
		}
	}
	function g(e, t, r = "text", a = "") {
		return /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "field " + (e === "design" ? "wide" : ""),
			children: [
				/* @__PURE__ */ (0, x.jsxs)("label", {
					htmlFor: e,
					children: [
						t,
						" ",
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "required-label",
							children: "(required)"
						})
					]
				}),
				e === "design" ? /* @__PURE__ */ (0, x.jsx)("textarea", {
					id: e,
					name: e,
					value: n[e],
					onChange: (t) => p(e, t.target.value),
					required: !0,
					maxLength: 2e3,
					placeholder: a,
					"aria-invalid": !!i[e],
					"aria-describedby": e + "-error"
				}) : /* @__PURE__ */ (0, x.jsx)("input", {
					id: e,
					name: e,
					type: r,
					value: n[e],
					onChange: (t) => p(e, t.target.value),
					required: !0,
					min: r === "number" ? 1 : void 0,
					step: r === "number" ? 1 : void 0,
					maxLength: r === "text" ? 120 : void 0,
					placeholder: a,
					"aria-invalid": !!i[e],
					"aria-describedby": e + "-error"
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "field-error",
					id: e + "-error",
					children: i[e] || ""
				})
			]
		}, e);
	}
	let v = "https://wa.me/918008823037?text=" + encodeURIComponent(window.BakeInquiry.message(n));
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "cake-studio",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("aside", {
				className: "studio-intro",
				children: [
					/* @__PURE__ */ (0, x.jsx)("span", {
						className: "badge",
						style: { alignSelf: "flex-start" },
						children: "Plan a cake"
					}),
					/* @__PURE__ */ (0, x.jsx)("h1", { children: "Let’s make your cake personal." }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "Share a little about your celebration. Every cake is homemade and designed around you." }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "studio-policies",
						children: [
							/* @__PURE__ */ (0, x.jsx)("p", { children: "Homemade, fully customized" }),
							/* @__PURE__ */ (0, x.jsx)("p", { children: "Preorder at least 24 hours ahead" }),
							/* @__PURE__ */ (0, x.jsx)("p", { children: "Pickup only in Ongole" })
						]
					}),
					/* @__PURE__ */ (0, x.jsx)("a", {
						className: "studio-phone",
						href: "tel:+918008823037",
						children: "8008823037"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "studio-small",
						children: "Prefer to talk? Call the owner directly to discuss your ideas."
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "studio-workspace",
				"aria-label": "Custom cake inquiry",
				children: [
					/* @__PURE__ */ (0, x.jsx)("ol", {
						className: "inquiry-steps",
						"aria-label": "Inquiry progress",
						children: [
							"Occasion",
							"Your cake",
							"Review"
						].map((t, n) => /* @__PURE__ */ (0, x.jsxs)("li", {
							"aria-current": n === e ? "step" : void 0,
							children: [/* @__PURE__ */ (0, x.jsx)("span", { children: n + 1 }), t]
						}, t))
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "studio-step",
						children: [/* @__PURE__ */ (0, x.jsx)("h2", {
							ref: d,
							tabIndex: -1,
							children: o ? "Your cake brief is ready." : qt[e]
						}), o ? /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "inquiry-ready",
							role: "status",
							children: [
								/* @__PURE__ */ (0, x.jsx)("p", { children: "Your details are ready for the owner. Open WhatsApp to review and send your message." }),
								/* @__PURE__ */ (0, x.jsx)("a", {
									className: "btn",
									href: v,
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Open WhatsApp"
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									className: "text-link",
									type: "button",
									onClick: () => {
										s(!1), m(1);
									},
									children: "Edit cake details"
								}),
								c && /* @__PURE__ */ (0, x.jsx)("p", { children: c })
							]
						}) : /* @__PURE__ */ (0, x.jsxs)("form", {
							onSubmit: h,
							noValidate: !0,
							children: [
								e === 0 && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
									/* @__PURE__ */ (0, x.jsx)(Gt, {
										value: n.eventDate,
										onChange: (e) => p("eventDate", e),
										error: i.eventDate
									}),
									g("servings", "Servings", "number", "e.g. 12"),
									/* @__PURE__ */ (0, x.jsx)("p", {
										className: "inquiry-help",
										children: "How many people will share your cake?"
									})
								] }),
								e === 1 && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
									g("flavor", "Preferred flavor", "text", "e.g. Chocolate, or please advise"),
									g("budget", "Approximate budget (₹)", "number", "e.g. 2000"),
									g("design", "Design idea or reference link", "text", "Theme, colors, occasion, or a link to a cake you love"),
									/* @__PURE__ */ (0, x.jsx)("p", {
										className: "inquiry-help wide",
										children: "Final pricing depends on customization and quantity. The owner will discuss the options with you."
									})
								] }),
								e === 2 && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("dl", {
									className: "brief-review wide",
									children: [
										["Pickup date & time", new Date(n.eventDate).toLocaleString("en-IN")],
										["Servings", n.servings],
										["Flavor", n.flavor],
										["Design", n.design],
										["Budget", "₹" + n.budget]
									].map(([e, t]) => /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: e }), /* @__PURE__ */ (0, x.jsx)("dd", { children: t })] }, e))
								}), /* @__PURE__ */ (0, x.jsx)("p", {
									className: "inquiry-help wide",
									children: "Ready to discuss it? Prepare your inquiry, then review and send it in WhatsApp. This does not book an order."
								})] }),
								/* @__PURE__ */ (0, x.jsxs)("div", {
									className: "studio-actions wide",
									children: [e > 0 && /* @__PURE__ */ (0, x.jsx)(Ht, {
										type: "button",
										variant: "outline",
										onClick: () => m(e - 1),
										children: "Back"
									}), /* @__PURE__ */ (0, x.jsx)(Ht, {
										type: "submit",
										children: e === 2 ? "Prepare my WhatsApp inquiry" : "Continue"
									})]
								})
							]
						})]
					}, e),
					/* @__PURE__ */ (0, x.jsxs)("p", {
						className: "studio-privacy",
						children: ["Your details stay in this page until you open WhatsApp. ", /* @__PURE__ */ (0, x.jsx)("a", {
							href: "privacy.html",
							children: "Privacy policy"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)(Ut, { ref: u })
		]
	});
}
// components/ui/morph-gallery.tsx
var Yt = "#version 300 es\nin vec2 a_uv;\nuniform vec4 u_from;\nuniform vec4 u_to;\nuniform vec2 u_view;\nuniform float u_progress;\nuniform vec2 u_lead;\nuniform float u_spread;\nout vec2 v_uv;\nout float v_t;\n\nfloat ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }\n\nvoid main() {\n  // 0 at the leading corner, 1 at the far one.\n  vec2 c = a_uv * 2.0 - 1.0;\n  float reach = abs(u_lead.x) + abs(u_lead.y);\n  float behind = reach > 0.0 ? clamp(0.5 - 0.5 * dot(u_lead, c) / reach, 0.0, 1.0) : 0.0;\n  float t = ease(clamp(u_progress * (1.0 + u_spread) - behind * u_spread, 0.0, 1.0));\n  vec2 a = u_from.xy + a_uv * u_from.zw;\n  vec2 b = u_to.xy + a_uv * u_to.zw;\n  vec2 p = mix(a, b, t);\n  vec2 clip = p / u_view * 2.0 - 1.0;\n  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);\n  v_uv = a_uv;\n  v_t = t;\n}", Xt = "#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin float v_t;\nuniform sampler2D u_image;\nuniform vec2 u_imageSize;\nuniform vec4 u_from;\nuniform vec4 u_to;\nuniform float u_radius;\nuniform vec3 u_tint;\nuniform vec2 u_tintRange; // duotone at the start, at the end\nuniform float u_screen;\nout vec4 color;\n\n// object-fit: cover for a box of the given aspect ratio.\nvec2 cover(vec2 uv, float box) {\n  float image = u_imageSize.x / u_imageSize.y;\n  vec2 scale = image > box ? vec2(box / image, 1.0) : vec2(1.0, image / box);\n  return uv * scale + (1.0 - scale) * 0.5;\n}\n\nvoid main() {\n  vec2 size = mix(u_from.zw, u_to.zw, v_t);\n  // Rounded corners, measured in pixels of the plane's current size.\n  vec2 q = abs(v_uv - 0.5) * size - (size * 0.5 - u_radius);\n  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - u_radius;\n  float alpha = 1.0 - smoothstep(-0.75, 0.75, d);\n  if (alpha <= 0.0) discard;\n\n  float box = mix(u_from.z / u_from.w, u_to.z / u_to.w, v_t);\n  vec3 c = texture(u_image, cover(v_uv, box)).rgb;\n  float lum = dot(c, vec3(0.299, 0.587, 0.114));\n  // Shadows in the tint itself, highlights a pale wash of it: a bright duotone, not a dark one. Or, matching\n  // CSS grayscale() under a screened tint: tint + grey - tint * grey.\n  vec3 bright = mix(u_tint, mix(u_tint, vec3(1.0), 0.82), smoothstep(0.08, 0.9, lum));\n  vec3 screen = mix(u_tint, vec3(1.0), dot(c, vec3(0.2126, 0.7152, 0.0722)));\n  vec3 duo = u_screen > 0.5 ? screen : bright;\n  // Colour comes in late, once the plane is most of the way there.\n  float tinted = mix(u_tintRange.x, u_tintRange.y, smoothstep(0.62, 1.0, v_t));\n  color = vec4(mix(c, duo, tinted) * alpha, alpha);\n}", Zt = 40, Qt = 40, $t = (e) => {
	let t = parseInt(e.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
};
function en(e) {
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
	if (t.attachShader(r, n(t.VERTEX_SHADER, Yt)), t.attachShader(r, n(t.FRAGMENT_SHADER, Xt)), t.linkProgram(r), !t.getProgramParameter(r, t.LINK_STATUS)) return null;
	t.useProgram(r);
	let i = [];
	for (let e = 0; e < Zt; e++) for (let t = 0; t < Qt; t++) {
		let [n, r, a, o] = [
			t / Qt,
			(t + 1) / Qt,
			e / Zt,
			(e + 1) / Zt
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
			t.uniform4f(c.from, n.x, n.y, n.w, n.h), t.uniform4f(c.to, r.x, r.y, r.w, r.h), t.uniform2f(c.view, d.w, d.h), t.uniform1f(c.progress, i), t.uniform2f(c.lead, l[0], l[1]), t.uniform1f(c.spread, f), t.uniform2f(c.imageSize, s.w, s.h), t.uniform1f(c.radius, p), t.uniform3f(c.tint, ...$t(m)), t.uniform2f(c.tintRange, h, g), t.uniform1f(c.screen, +(_ === "screen")), t.drawArrays(t.TRIANGLES, 0, o);
		},
		dispose() {
			l.forEach((e) => t.deleteTexture(e)), l.clear(), t.deleteProgram(r);
		}
	};
}
function tn(e) {
	let t = new Image();
	return t.crossOrigin = "anonymous", t.decoding = "async", t.src = e, t;
}
var nn = (e) => Math.min(1, Math.max(0, e)), rn = (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, an = (e) => {
	let t = e.getBoundingClientRect();
	return {
		x: t.left,
		y: t.top,
		w: t.width,
		h: t.height
	};
}, on = (e) => [e.x + e.w / 2 < window.innerWidth / 2 ? 1 : -1, e.y + e.h / 2 < window.innerHeight / 2 ? 1 : -1];
function sn({ items: e, tint: t = "#000000", duration: n = 1.1, spread: r = .6, className: i = "" }) {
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
		let t = en(a.current);
		l.current = t, t || b(!1);
		let n = () => t?.resize(window.innerWidth, window.innerHeight);
		n(), window.addEventListener("resize", n);
		for (let t of e) u.current.has(t.src) || u.current.set(t.src, tn(t.src));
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
				let l = t ? 1 : nn((e - n.start) / (u * 1e3));
				n.p = n.from + (n.target - n.from) * l, n.mode === "closing" && n.scroll[0] !== n.scroll[1] && window.scrollTo(0, n.scroll[0] + (n.scroll[1] - n.scroll[0]) * rn(nn(l / .66)));
				let m = C(n.index), h = m ? an(m) : w(n.index);
				if (c.current && (c.current.style.opacity = String(rn(nn(n.p / .8)))), r?.clear(), r?.draw(s(n.index), h, w(n.index), n.p, {
					tint: f,
					lead: on(h),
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
				let i = t ? 1 : nn((e - n.start) / (u * 750)), a = window.innerWidth, c = (e, t) => ({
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
	}), A = (e) => {
		let t = e.clientX - O.current.x, n = e.clientY - O.current.y;
		Math.abs(t) > 40 && Math.abs(t) > Math.abs(n) * 1.2 && (O.current.used = !0, E(t < 0 ? 1 : -1));
	}, j = () => {
		O.current.used ? O.current.used = !1 : D();
	}, M = e[m], N = "ease-[cubic-bezier(0.19,1,0.22,1)]", P = `bg-[#0c0c10] text-white transition-[scale,background-color,opacity] duration-500 ${N} hover:bg-[#34343b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0c10]`;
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
							className: `size-full object-cover transition-transform duration-700 ${N} group-hover:scale-[1.03]`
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
				"aria-label": M.title ?? M.alt,
				className: "fixed inset-0 z-[2000] touch-none",
				onPointerDown: k,
				onPointerUp: A,
				children: [
					/* @__PURE__ */ (0, x.jsx)("style", { children: "@keyframes mg-in { from { opacity: 0; transform: translateY(8px); } } .mg-in { animation: mg-in 0.7s cubic-bezier(0.19, 1, 0.22, 1) both; } @media (prefers-reduced-motion: reduce) { .mg-in { animation: none; } }" }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						ref: c,
						type: "button",
						"aria-label": "Close",
						tabIndex: -1,
						onClick: j,
						className: "absolute inset-0 cursor-zoom-out bg-[#f4f3f0]/92 backdrop-blur-md",
						style: { opacity: 0 }
					}),
					!y && /* @__PURE__ */ (0, x.jsx)("img", {
						src: M.src,
						alt: M.alt,
						className: "pointer-events-none absolute inset-x-[6vw] top-[6vh] bottom-[18vh] m-auto max-h-[76vh] rounded-[6px] object-contain"
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: `pointer-events-none absolute inset-x-[6vw] bottom-[3vh] z-[2002] flex items-end justify-between gap-6 text-[#0c0c10] transition-[opacity,translate] duration-500 ${N} ${g ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`,
						children: [/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "mg-in min-w-0",
							style: { animationDelay: "0.15s" },
							children: [M.title && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "truncate text-[clamp(1.25rem,2.4vw,2rem)] leading-tight font-medium tracking-[-0.02em]",
								children: M.title
							}), M.caption && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "mt-1 truncate text-[14px] opacity-60",
								children: M.caption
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
									className: `grid size-11 place-items-center rounded-full active:scale-95 ${P}`,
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
									className: `grid size-11 place-items-center rounded-full active:scale-95 ${P}`,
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
						className: `absolute top-[3vh] right-[4vw] z-[2002] h-10 rounded-full px-4 text-[14px] font-medium ${P} ${g ? "opacity-100" : "pointer-events-none opacity-0"}`,
						children: "Close"
					})
				]
			})
		]
	});
}
// src/cake-collections.json
var cn = /*#__PURE__*/ JSON.parse("[{\"id\":\"bday-cakes\",\"name\":\"bday cakes\",\"items\":[{\"src\":\"/assets/images/collections/bday-cakes/wine-glass-38th-birthday.jpeg\",\"title\":\"Wine glass and pink rose 38th birthday cake\",\"alt\":\"Wine glass and pink rose 38th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/gold-white-rose-13th-birthday.jpeg\",\"title\":\"White and chocolate 13th birthday cake with gold leaves and roses\",\"alt\":\"White and chocolate 13th birthday cake with gold leaves and roses\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/bumblebee-transformers-birthday.jpeg\",\"title\":\"Bumblebee Transformers birthday cake with city skyline\",\"alt\":\"Bumblebee Transformers birthday cake with city skyline\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/lavender-princess-first-birthday.jpeg\",\"title\":\"Lavender princess and butterfly first birthday cake\",\"alt\":\"Lavender princess and butterfly first birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/winnie-pooh-honey-birthday.jpeg\",\"title\":\"Winnie the Pooh and Tigger honey drip birthday cake\",\"alt\":\"Winnie the Pooh and Tigger honey drip birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/pink-fairy-butterfly-birthday.jpeg\",\"title\":\"Pink fairy and butterfly birthday cake with gold accents\",\"alt\":\"Pink fairy and butterfly birthday cake with gold accents\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/blue-teddy-first-birthday.jpeg\",\"title\":\"Blue first birthday cake with crowned teddy bear and balloons\",\"alt\":\"Blue first birthday cake with crowned teddy bear and balloons\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/naruto-anime-birthday.jpeg\",\"title\":\"Naruto anime birthday cake with orange and black decorations\",\"alt\":\"Naruto anime birthday cake with orange and black decorations\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/white-gold-35th-birthday.jpeg\",\"title\":\"White and gold textured 35th birthday cake\",\"alt\":\"White and gold textured 35th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/46.jpg\",\"title\":\"Twin rainbow unicorn & bear birthday cake\",\"alt\":\"Twin rainbow unicorn & bear birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/45.jpg\",\"title\":\"Minimalist cartoon bento birthday cake\",\"alt\":\"Minimalist cartoon bento birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/44.jpg\",\"title\":\"Three-tier pink & purple fairy garden birthday cake\",\"alt\":\"Three-tier pink & purple fairy garden birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/43.jpg\",\"title\":\"Chocolate drip suit & watch 47th birthday cake\",\"alt\":\"Chocolate drip suit & watch 47th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/42.jpg\",\"title\":\"Two-tier lavender fairy 1st birthday cake\",\"alt\":\"Two-tier lavender fairy 1st birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/41.jpg\",\"title\":\"Blue & white photo-topper birthday cake\",\"alt\":\"Blue & white photo-topper birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/40.jpg\",\"title\":\"Ivory, bronze & white rose 13th birthday cake\",\"alt\":\"Ivory, bronze & white rose 13th birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/39.jpg\",\"title\":\"Pink & lavender butterfly doll birthday cake\",\"alt\":\"Pink & lavender butterfly doll birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/38.jpg\",\"title\":\"Transformers Bumblebee cityscape birthday cake\",\"alt\":\"Transformers Bumblebee cityscape birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/37.jpg\",\"title\":\"Winnie the Pooh & Tigger honey-pot birthday cake\",\"alt\":\"Winnie the Pooh & Tigger honey-pot birthday cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/01.jpeg\",\"title\":\"bday cakes · 01\",\"alt\":\"bday cakes custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/02.jpeg\",\"title\":\"bday cakes · 02\",\"alt\":\"bday cakes custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/03.jpeg\",\"title\":\"bday cakes · 03\",\"alt\":\"bday cakes custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/04.jpeg\",\"title\":\"bday cakes · 04\",\"alt\":\"bday cakes custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/05.jpeg\",\"title\":\"bday cakes · 05\",\"alt\":\"bday cakes custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/06.jpeg\",\"title\":\"bday cakes · 06\",\"alt\":\"bday cakes custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/07.jpeg\",\"title\":\"bday cakes · 07\",\"alt\":\"bday cakes custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/08.jpeg\",\"title\":\"bday cakes · 08\",\"alt\":\"bday cakes custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/09.jpeg\",\"title\":\"bday cakes · 09\",\"alt\":\"bday cakes custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/10.jpeg\",\"title\":\"bday cakes · 10\",\"alt\":\"bday cakes custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/11.jpeg\",\"title\":\"bday cakes · 11\",\"alt\":\"bday cakes custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/12.jpeg\",\"title\":\"bday cakes · 12\",\"alt\":\"bday cakes custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/13.jpeg\",\"title\":\"bday cakes · 13\",\"alt\":\"bday cakes custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/14.jpeg\",\"title\":\"bday cakes · 14\",\"alt\":\"bday cakes custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/15.jpeg\",\"title\":\"bday cakes · 15\",\"alt\":\"bday cakes custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/16.jpeg\",\"title\":\"bday cakes · 16\",\"alt\":\"bday cakes custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/17.jpeg\",\"title\":\"bday cakes · 17\",\"alt\":\"bday cakes custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/18.jpeg\",\"title\":\"bday cakes · 18\",\"alt\":\"bday cakes custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/19.jpeg\",\"title\":\"bday cakes · 19\",\"alt\":\"bday cakes custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/20.jpeg\",\"title\":\"bday cakes · 20\",\"alt\":\"bday cakes custom cake design 20\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/21.jpeg\",\"title\":\"bday cakes · 21\",\"alt\":\"bday cakes custom cake design 21\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/22.jpeg\",\"title\":\"bday cakes · 22\",\"alt\":\"bday cakes custom cake design 22\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/23.jpeg\",\"title\":\"bday cakes · 23\",\"alt\":\"bday cakes custom cake design 23\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/24.jpeg\",\"title\":\"bday cakes · 24\",\"alt\":\"bday cakes custom cake design 24\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/25.jpeg\",\"title\":\"bday cakes · 25\",\"alt\":\"bday cakes custom cake design 25\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/26.jpeg\",\"title\":\"bday cakes · 26\",\"alt\":\"bday cakes custom cake design 26\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/27.jpeg\",\"title\":\"bday cakes · 27\",\"alt\":\"bday cakes custom cake design 27\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/28.jpeg\",\"title\":\"bday cakes · 28\",\"alt\":\"bday cakes custom cake design 28\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/29.jpeg\",\"title\":\"bday cakes · 29\",\"alt\":\"bday cakes custom cake design 29\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/30.jpeg\",\"title\":\"bday cakes · 30\",\"alt\":\"bday cakes custom cake design 30\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/31.jpeg\",\"title\":\"bday cakes · 31\",\"alt\":\"bday cakes custom cake design 31\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/32.jpeg\",\"title\":\"bday cakes · 32\",\"alt\":\"bday cakes custom cake design 32\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/33.jpeg\",\"title\":\"bday cakes · 33\",\"alt\":\"bday cakes custom cake design 33\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/34.jpeg\",\"title\":\"bday cakes · 34\",\"alt\":\"bday cakes custom cake design 34\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/35.jpeg\",\"title\":\"bday cakes · 35\",\"alt\":\"bday cakes custom cake design 35\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bday-cakes/36.jpeg\",\"title\":\"bday cakes · 36\",\"alt\":\"bday cakes custom cake design 36\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"baby-shower\",\"name\":\"baby shower\",\"items\":[{\"src\":\"/assets/images/collections/baby-shower/teddy-bear-gender-reveal.jpeg\",\"title\":\"Teddy bear boy or girl baby shower cake with matching cupcakes\",\"alt\":\"Teddy bear boy or girl baby shower cake with matching cupcakes\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/04.jpg\",\"title\":\"Baby cradle naming ceremony celebration cake\",\"alt\":\"Baby cradle naming ceremony celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/01.jpeg\",\"title\":\"baby shower · 01\",\"alt\":\"baby shower custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/02.jpeg\",\"title\":\"baby shower · 02\",\"alt\":\"baby shower custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/baby-shower/03.jpeg\",\"title\":\"baby shower · 03\",\"alt\":\"baby shower custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"special-cakes\",\"name\":\"special cakes\",\"items\":[{\"src\":\"/assets/images/collections/special-cakes/romantic-anniversary.jpeg\",\"title\":\"White anniversary cake with couple topper and red rose\",\"alt\":\"White anniversary cake with couple topper and red rose\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/pink-couple-message.jpeg\",\"title\":\"Pink and white couple cake with message toppers\",\"alt\":\"Pink and white couple cake with message toppers\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/purple-floral-couple.jpeg\",\"title\":\"Two-tier purple floral couple celebration cake\",\"alt\":\"Two-tier purple floral couple celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/family-love-heart.jpeg\",\"title\":\"Heart-covered family celebration cake with fondant figures\",\"alt\":\"Heart-covered family celebration cake with fondant figures\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/23.jpg\",\"title\":\"KitKat hazelnut brownie tower cake\",\"alt\":\"KitKat hazelnut brownie tower cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/22.jpg\",\"title\":\"Merry Christmas piped tree celebration cake\",\"alt\":\"Merry Christmas piped tree celebration cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/21.jpg\",\"title\":\"Chocolate drip shop opening congratulations cake\",\"alt\":\"Chocolate drip shop opening congratulations cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/01.jpeg\",\"title\":\"special cakes · 01\",\"alt\":\"special cakes custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/02.jpeg\",\"title\":\"special cakes · 02\",\"alt\":\"special cakes custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/03.jpeg\",\"title\":\"special cakes · 03\",\"alt\":\"special cakes custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/04.jpeg\",\"title\":\"special cakes · 04\",\"alt\":\"special cakes custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/05.jpeg\",\"title\":\"special cakes · 05\",\"alt\":\"special cakes custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/06.jpeg\",\"title\":\"special cakes · 06\",\"alt\":\"special cakes custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/07.jpeg\",\"title\":\"special cakes · 07\",\"alt\":\"special cakes custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/08.jpeg\",\"title\":\"special cakes · 08\",\"alt\":\"special cakes custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/09.jpeg\",\"title\":\"special cakes · 09\",\"alt\":\"special cakes custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/10.jpeg\",\"title\":\"special cakes · 10\",\"alt\":\"special cakes custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/11.jpeg\",\"title\":\"special cakes · 11\",\"alt\":\"special cakes custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/12.jpeg\",\"title\":\"special cakes · 12\",\"alt\":\"special cakes custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/13.jpeg\",\"title\":\"special cakes · 13\",\"alt\":\"special cakes custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/14.jpeg\",\"title\":\"special cakes · 14\",\"alt\":\"special cakes custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/15.jpeg\",\"title\":\"special cakes · 15\",\"alt\":\"special cakes custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/16.jpeg\",\"title\":\"special cakes · 16\",\"alt\":\"special cakes custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/17.jpeg\",\"title\":\"special cakes · 17\",\"alt\":\"special cakes custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/18.jpeg\",\"title\":\"special cakes · 18\",\"alt\":\"special cakes custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/19.jpeg\",\"title\":\"special cakes · 19\",\"alt\":\"special cakes custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/special-cakes/20.jpeg\",\"title\":\"special cakes · 20\",\"alt\":\"special cakes custom cake design 20\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"engagement\",\"name\":\"engagement\",\"items\":[{\"src\":\"/assets/images/collections/engagement/white-gold-floral-monogram.jpeg\",\"title\":\"Three-tier white and gold floral monogram cake\",\"alt\":\"Three-tier white and gold floral monogram cake\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/01.jpeg\",\"title\":\"engagement · 01\",\"alt\":\"engagement custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/02.jpeg\",\"title\":\"engagement · 02\",\"alt\":\"engagement custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/03.jpeg\",\"title\":\"engagement · 03\",\"alt\":\"engagement custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/04.jpeg\",\"title\":\"engagement · 04\",\"alt\":\"engagement custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/05.jpeg\",\"title\":\"engagement · 05\",\"alt\":\"engagement custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/06.jpeg\",\"title\":\"engagement · 06\",\"alt\":\"engagement custom cake design 6\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/07.jpeg\",\"title\":\"engagement · 07\",\"alt\":\"engagement custom cake design 7\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/08.jpeg\",\"title\":\"engagement · 08\",\"alt\":\"engagement custom cake design 8\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/09.jpeg\",\"title\":\"engagement · 09\",\"alt\":\"engagement custom cake design 9\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/10.jpeg\",\"title\":\"engagement · 10\",\"alt\":\"engagement custom cake design 10\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/11.jpeg\",\"title\":\"engagement · 11\",\"alt\":\"engagement custom cake design 11\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/12.jpeg\",\"title\":\"engagement · 12\",\"alt\":\"engagement custom cake design 12\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/13.jpeg\",\"title\":\"engagement · 13\",\"alt\":\"engagement custom cake design 13\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/14.jpeg\",\"title\":\"engagement · 14\",\"alt\":\"engagement custom cake design 14\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/15.jpeg\",\"title\":\"engagement · 15\",\"alt\":\"engagement custom cake design 15\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/16.jpeg\",\"title\":\"engagement · 16\",\"alt\":\"engagement custom cake design 16\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/17.jpeg\",\"title\":\"engagement · 17\",\"alt\":\"engagement custom cake design 17\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/18.jpeg\",\"title\":\"engagement · 18\",\"alt\":\"engagement custom cake design 18\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/engagement/19.jpeg\",\"title\":\"engagement · 19\",\"alt\":\"engagement custom cake design 19\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]},{\"id\":\"bride-to-be\",\"name\":\"bride to be\",\"items\":[{\"src\":\"/assets/images/collections/bride-to-be/purple-gown-bride.jpeg\",\"title\":\"White bride-to-be cake with purple gown and pearl details\",\"alt\":\"White bride-to-be cake with purple gown and pearl details\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/01.jpeg\",\"title\":\"bride to be · 01\",\"alt\":\"bride to be custom cake design 1\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/02.jpeg\",\"title\":\"bride to be · 02\",\"alt\":\"bride to be custom cake design 2\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/03.jpeg\",\"title\":\"bride to be · 03\",\"alt\":\"bride to be custom cake design 3\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/04.jpeg\",\"title\":\"bride to be · 04\",\"alt\":\"bride to be custom cake design 4\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"},{\"src\":\"/assets/images/collections/bride-to-be/05.jpeg\",\"title\":\"bride to be · 05\",\"alt\":\"bride to be custom cake design 5\",\"caption\":\"Homemade by BAKE BYTE · Fully customizable\"}]}]");
// components/cake-collections.tsx
function ln() {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "cake-collections",
		children: [/* @__PURE__ */ (0, x.jsx)("nav", {
			className: "collection-nav",
			"aria-label": "Cake categories",
			children: cn.map((e) => /* @__PURE__ */ (0, x.jsx)("a", {
				href: `#${e.id}`,
				children: e.name
			}, e.id))
		}), cn.map((e) => /* @__PURE__ */ (0, x.jsxs)("section", {
			className: "cake-collection",
			id: e.id,
			"aria-labelledby": `${e.id}-title`,
			children: [/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "collection-heading",
				children: [/* @__PURE__ */ (0, x.jsx)("h2", {
					id: `${e.id}-title`,
					children: e.name
				}), /* @__PURE__ */ (0, x.jsxs)("p", { children: [e.items.length, " designs · Select a photo to inspect"] })]
			}), /* @__PURE__ */ (0, x.jsx)(sn, {
				items: e.items,
				tint: "#382116",
				duration: .85
			})]
		}, e.id))]
	});
}
// components/ui/image-stream-hero.tsx
var un = {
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
function dn(e, t, n) {
	let r = [];
	for (let t = 0; t <= n.stops; t++) {
		let i = t / n.stops, a = n.birthHeight / n.cardHeight * (n.exitHeight / n.birthHeight) ** +i, o = n.perspective * (1 - 1 / a), s = n.railExit - (n.railExit - n.railBirth) * (1 - i) ** n.fan, c = n.turnBirth + (n.turnExit - n.turnBirth) * i;
		r.push(`${(i * 100).toFixed(2)}%{transform:translate3d(${(e * s).toFixed(2)}cqw,0,${o.toFixed(2)}cqw) rotateY(${(-e * c).toFixed(2)}deg)}`);
	}
	return `@keyframes ${t}{${r.join("")}}`;
}
function fn({ images: e, cards: t = 9, speed: n = 18, axis: r = 55, path: i, children: a, className: o, ...s }) {
	let c = _.useId().replace(/[^a-zA-Z0-9]/g, ""), l = `ish-r-${c}`, u = `ish-l-${c}`, d = `ish-c-${c}`, f = _.useMemo(() => ({
		...un,
		...i
	}), [i]), p = _.useMemo(() => `${dn(1, l, f)}${dn(-1, u, f)}@media(prefers-reduced-motion:reduce){.${d}{animation-play-state:paused}}`, [
		l,
		u,
		d,
		f
	]);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: Bt("relative overflow-hidden", o),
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
							className: Bt(d, "absolute overflow-hidden shadow-md"),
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
var pn = [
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
function mn() {
	return /* @__PURE__ */ (0, x.jsx)(fn, {
		images: pn,
		cards: 9,
		speed: 20,
		axis: 55,
		path: { cardRadius: .7 },
		className: "stream-stage stream-stage--full",
		children: /* @__PURE__ */ (0, x.jsx)("div", {
			className: "stream-overlay",
			children: /* @__PURE__ */ (0, x.jsxs)("div", {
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
							href: "cake-gallery.html",
							children: "See all 97 designs"
						}), /* @__PURE__ */ (0, x.jsx)("a", {
							className: "family-pill family-pill--light",
							href: "https://www.instagram.com/bake.byte_ongole/",
							target: "_blank",
							rel: "noopener noreferrer",
							children: "@bake.byte_ongole ↗"
						})]
					})
				]
			})
		})
	});
}
// components/ui/step-stack.tsx
var hn = 16, gn = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), _n = (e) => e * e * (3 - 2 * e);
function vn({ step: e }) {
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
function yn({ step: e, k: t }) {
	let n = 1 - (t + 1) / hn, r = t / hn, i = (e) => `calc(${(e * 100).toFixed(3)}% - 1px)`;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "absolute left-0 w-full [transform-style:preserve-3d]",
		style: {
			bottom: t === 0 ? 0 : "100%",
			height: t === 0 ? `${100 / hn}%` : "100%",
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
			children: /* @__PURE__ */ (0, x.jsx)(vn, { step: e })
		}), t + 1 < hn && /* @__PURE__ */ (0, x.jsx)(yn, {
			step: e,
			k: t + 1
		})]
	});
}
function bn({ steps: e, marquee: t = "How It Works", length: n = 5, aspect: r = 1.12, radius: i = 24, tint: a = "#ffb31a", tintInk: o = "#171717", curl: s = 110, bounce: c = .5, children: l, marqueeClassName: u = "", className: d = "" }) {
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
			let { curl: f, bounce: p } = m.current, S = e.getBoundingClientRect(), E = o ? .88 : gn(-S.top / Math.max(1, S.height - y));
			g = g < 0 ? E : g + (E - g) * (1 - Math.exp(-a * 6)), t.style.setProperty("--p", g.toFixed(4));
			let D = (g - _) / Math.max(a, .001);
			_ = g;
			let O = s > 1 ? .84 / s : .84, k = Math.min(.11, O * .72), A = 2 * Math.sqrt(110) * (1 - p * .55), j = Math.ceil(a / .008);
			n.forEach((e, t) => {
				let n = o ? 1 : gn((g - .04 - t * O) / k), r = c[t];
				for (let e = 0; e < j; e++) {
					let e = a / j;
					r.v += (110 * (n - r.x) - A * r.v) * e, r.x += r.v * e;
				}
			});
			let M = o ? 0 : gn(D * 26, -1, 1);
			for (let e = 0; e < j; e++) {
				let e = a / j;
				l.v += (40 * (M - l.x) - 2 * Math.sqrt(40) * .7 * l.v) * e, l.x += l.v * e;
			}
			if (n.forEach((e, t) => {
				let n = gn(c[t].x, -.1, 1.15), r = gn(n);
				if (n <= .001 && !o) {
					e.style.visibility = "hidden";
					return;
				}
				e.style.visibility = "visible";
				let i = 0;
				for (let e = t + 1; e < s; e++) i += gn(c[e].x);
				let a = i, u = r * (1 - Math.min(1, a)), d = Math.sin(h * .8 + t * 1.7), p = (1 - n) * (y / 2 + b.h * .95) - a * b.h * .075 + d * 3 * u, m = Math.sin(Math.PI * r) * 60, g = 12 * (1 - r) + l.x * 8 * r, _ = (t % 2 ? 1 : -1) * 7 * (1 - r) ** 1.5 + Math.sin(h * .6 + t * 1.3) * .8 * u, v = 1 - a * .05;
				e.style.transform = `translate3d(0, ${p.toFixed(1)}px, ${m.toFixed(1)}px) rotateX(${g.toFixed(2)}deg) rotateZ(${_.toFixed(2)}deg) scale(${v.toFixed(4)})`;
				let x = o ? 0 : f * (1 - r) ** 1.4;
				e.style.setProperty("--c", (x / 15).toFixed(3));
				let S = x < .3;
				e.children[0].style.visibility = S ? "hidden" : "", e.children[1].style.visibility = S ? "" : "hidden", e.style.setProperty("--sh", Math.min(.55, x / 160).toFixed(3)), e.style.setProperty("--dim", Math.min(.45, a * .12).toFixed(3)), e.style.setProperty("--fill", (o ? 0 : 1 - _n(gn((n - .45) / .5))).toFixed(3));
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
							children: /* @__PURE__ */ (0, x.jsx)(yn, {
								step: e,
								k: 0
							})
						}), /* @__PURE__ */ (0, x.jsx)("div", {
							className: "absolute inset-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]",
							style: {
								borderRadius: "var(--radius)",
								visibility: "hidden"
							},
							children: /* @__PURE__ */ (0, x.jsx)(vn, { step: e })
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
var xn = [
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
], Sn = xn.map((e, t) => ({
	label: `Step ${t + 1} of ${xn.length}: ${e.title}. ${e.line}`,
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
					children: xn.map((e, n) => /* @__PURE__ */ (0, x.jsx)("span", {
						className: "h-[1.2cqw] flex-1 rounded-full",
						style: { background: n <= t ? "var(--step-accent, #c88208)" : "var(--step-track, rgba(23,23,23,0.1))" }
					}, n))
				})
			]
		})
	})
}));
function Cn() {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "w-full",
		style: { background: "#160f0b" },
		children: [/* @__PURE__ */ (0, x.jsxs)(bn, {
			steps: Sn,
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
// node_modules/gsap/gsap-core.js
function wn(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Tn(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
var En = {
	autoSleep: 120,
	force3D: "auto",
	nullTargetWarn: 1,
	units: { lineHeight: "" }
}, Dn = {
	duration: .5,
	overwrite: !1,
	delay: 0
}, On, kn, An, jn = 1e8, G = 1 / jn, Mn = Math.PI * 2, Nn = Mn / 4, Pn = 0, Fn = Math.sqrt, In = Math.cos, Ln = Math.sin, Rn = function(e) {
	return typeof e == "string";
}, zn = function(e) {
	return typeof e == "function";
}, Bn = function(e) {
	return typeof e == "number";
}, Vn = function(e) {
	return e === void 0;
}, Hn = function(e) {
	return typeof e == "object";
}, Un = function(e) {
	return e !== !1;
}, Wn = function() {
	return typeof window < "u";
}, Gn = function(e) {
	return zn(e) || Rn(e);
}, Kn = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {}, qn = Array.isArray, Jn = /random\([^)]+\)/g, Yn = /,\s*/g, Xn = /(?:-?\.?\d|\.)+/gi, Zn = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, Qn = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, $n = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, er = /[+-]=-?[.\d]+/, tr = /[^,'"\[\]\s]+/gi, nr = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, rr, ir, ar, or, sr = {}, cr = {}, lr, ur = function(e) {
	return (cr = Hr(e, sr)) && oo;
}, dr = function(e, t) {
	return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()");
}, fr = function(e, t) {
	return !t && console.warn(e);
}, pr = function(e, t) {
	return e && (sr[e] = t) && cr && (cr[e] = t) || sr;
}, mr = function() {
	return 0;
}, hr = {
	suppressEvents: !0,
	isStart: !0,
	kill: !1
}, gr = {
	suppressEvents: !0,
	kill: !1
}, _r = { suppressEvents: !0 }, vr = {}, yr = [], br = {}, xr, Sr = {}, Cr = {}, wr = 30, Tr = [], Er = "", Dr = function(e) {
	var t = e[0], n, r;
	if (Hn(t) || zn(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
		for (r = Tr.length; r-- && !Tr[r].targetTest(t););
		n = Tr[r];
	}
	for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new ga(e[r], n))) || e.splice(r, 1);
	return e;
}, Or = function(e) {
	return e._gsap || Dr(Ti(e))[0]._gsap;
}, kr = function(e, t, n) {
	return (n = e[t]) && zn(n) ? e[t]() : Vn(n) && e.getAttribute && e.getAttribute(t) || n;
}, Ar = function(e, t) {
	return (e = e.split(",")).forEach(t) || e;
}, jr = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, Mr = function(e) {
	return Math.round(e * 1e7) / 1e7 || 0;
}, Nr = function(e, t) {
	var n = t.charAt(0), r = parseFloat(t.substr(2));
	return e = parseFloat(e), n === "+" ? e + r : n === "-" ? e - r : n === "*" ? e * r : e / r;
}, Pr = function(e, t) {
	for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
	return r < n;
}, Fr = function() {
	var e = yr.length, t = yr.slice(0), n, r;
	for (br = {}, yr.length = 0, n = 0; n < e; n++) r = t[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Ir = function(e) {
	return !!(e._initted || e._startAt || e.add);
}, Lr = function(e, t, n, r) {
	yr.length && !kn && Fr(), e.render(t, n, r || !!(kn && t < 0 && Ir(e))), yr.length && !kn && Fr();
}, Rr = function(e) {
	var t = parseFloat(e);
	return (t || t === 0) && (e + "").match(tr).length < 2 ? t : Rn(e) ? e.trim() : e;
}, zr = function(e) {
	return e;
}, Br = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, Vr = function(e) {
	return function(t, n) {
		for (var r in n) r in t || r === "duration" && e || r === "ease" || (t[r] = n[r]);
	};
}, Hr = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, Ur = function e(t, n) {
	for (var r in n) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (t[r] = Hn(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
	return t;
}, Wr = function(e, t) {
	var n = {}, r;
	for (r in e) r in t || (n[r] = e[r]);
	return n;
}, Gr = function(e) {
	var t = e.parent || rr, n = e.keyframes ? Vr(qn(e.keyframes)) : Br;
	if (Un(e.inherit)) for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
	return e;
}, Kr = function(e, t) {
	for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
	return n < 0;
}, qr = function(e, t, n, r, i) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var a = e[r], o;
	if (i) for (o = t[i]; a && a[i] > o;) a = a._prev;
	return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t;
}, Jr = function(e, t, n, r) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var i = t._prev, a = t._next;
	i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null;
}, Yr = function(e, t) {
	e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, Xr = function(e, t) {
	if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n;) n._dirty = 1, n = n.parent;
	return e;
}, Zr = function(e) {
	for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
	return e;
}, Qr = function(e, t, n, r) {
	return e._startAt && (kn ? e._startAt.revert(gr) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
}, $r = function e(t) {
	return !t || t._ts && e(t.parent);
}, ei = function(e) {
	return e._repeat ? ti(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, ti = function(e, t) {
	var n = Math.floor(e = Mr(e / t));
	return e && n === e ? n - 1 : n;
}, ni = function(e, t) {
	return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}, ri = function(e) {
	return e._end = Mr(e._start + (e._tDur / Math.abs(e._ts || e._rts || G) || 0));
}, ii = function(e, t) {
	var n = e._dp;
	return n && n.smoothChildTiming && e._ts && (e._start = Mr(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), ri(e), n._dirty || Xr(n, e)), e;
}, ai = function(e, t) {
	var n;
	if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = ni(e.rawTime(), t), (!t._dur || yi(0, t.totalDuration(), n) - t._tTime > G) && t.render(n, !0)), Xr(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
		if (e._dur < e.duration()) for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
		e._zTime = -G;
	}
}, oi = function(e, t, n, r) {
	return t.parent && Yr(t), t._start = Mr((Bn(n) ? n : !n && ui(t) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : n || e !== rr ? gi(e, n, t) : e._time) + t._delay), t._end = Mr(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), qr(e, t, "_first", "_last", e._sort ? "_start" : 0), ui(t) || (e._recent = t), r || ai(e, t), e._ts < 0 && ii(e, e._tTime), e;
}, si = function(e, t) {
	return (sr.ScrollTrigger || dr("scrollTrigger", t)) && sr.ScrollTrigger.create(t, e);
}, ci = function(e, t, n, r, i) {
	if (Ta(e, t, i), !e._initted) return 1;
	if (!n && e._pt && !kn && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && xr !== na.frame) return yr.push(e), e._lazy = [i, r], 1;
}, li = function e(t) {
	var n = t.parent;
	return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
}, ui = function(e) {
	var t = e.data;
	return t === "isFromStart" || t === "isStart";
}, di = function(e, t, n, r) {
	var i = e.ratio, a = t < 0 || !t && (!e._start && li(e) && (e._initted || !ui(e)) || (e._ts < 0 || e._dp._ts < 0) && !ui(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
	if (o && e._repeat && (s = yi(0, e._tDur, t), l = ti(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== ti(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || kn || r || e._zTime === G || !t && e._zTime) {
		if (!e._initted && ci(e, t, r, n, s)) return;
		for (u = e._zTime, e._zTime = t || (n ? G : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
		t < 0 && Qr(e, t, n, !0), e._onUpdate && !n && Hi(e, "onUpdate"), s && e._repeat && !n && e.parent && Hi(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === a && (a && Yr(e, 1), !n && !kn && (Hi(e, a ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
	} else e._zTime ||= t;
}, fi = function(e, t, n) {
	var r;
	if (n > t) for (r = e._first; r && r._start <= n;) {
		if (r.data === "isPause" && r._start > t) return r;
		r = r._next;
	}
	else for (r = e._last; r && r._start >= n;) {
		if (r.data === "isPause" && r._start < t) return r;
		r = r._prev;
	}
}, pi = function(e, t, n, r) {
	var i = e._repeat, a = Mr(t) || 0, o = e._tTime / e._tDur;
	return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : Mr(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && ii(e, e._tTime = e._tDur * o), e.parent && ri(e), n || Xr(e.parent, e), e;
}, mi = function(e) {
	return e instanceof va ? Xr(e) : pi(e, e._dur);
}, hi = {
	_start: 0,
	endTime: mr,
	totalDuration: mr
}, gi = function e(t, n, r) {
	var i = t.labels, a = t._recent || hi, o = t.duration() >= jn ? a.endTime(!1) : t._dur, s, c, l;
	return Rn(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === "%", s = n.indexOf("="), c === "<" || c === ">" ? (s >= 0 && (n = n.replace(/=/, "")), (c === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (qn(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n;
}, _i = function(e, t, n) {
	var r = Bn(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
	if (r && (a.duration = t[1]), a.parent = n, e) {
		for (o = a, s = n; s && !("immediateRender" in o);) o = s.vars.defaults || {}, s = Un(s.vars.inherit) && s.parent;
		a.immediateRender = Un(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1];
	}
	return new Ma(t[0], a, t[i + 1]);
}, vi = function(e, t) {
	return e || e === 0 ? t(e) : t;
}, yi = function(e, t, n) {
	return n < e ? e : n > t ? t : n;
}, bi = function(e, t) {
	return !Rn(e) || !(t = nr.exec(e)) ? "" : t[1];
}, xi = function(e, t, n) {
	return vi(n, function(n) {
		return yi(e, t, n);
	});
}, Si = [].slice, Ci = function(e, t) {
	return e && Hn(e) && "length" in e && (!t && !e.length || e.length - 1 in e && Hn(e[0])) && !e.nodeType && e !== ir;
}, wi = function(e, t, n) {
	return n === void 0 && (n = []), e.forEach(function(e) {
		var r;
		return Rn(e) && !t || Ci(e, 1) ? (r = n).push.apply(r, Ti(e)) : n.push(e);
	}) || n;
}, Ti = function(e, t, n) {
	return An && !t && An.selector ? An.selector(e) : Rn(e) && !n && (ar || !ra()) ? Si.call((t || or).querySelectorAll(e), 0) : qn(e) ? wi(e, n) : Ci(e) ? Si.call(e, 0) : e ? [e] : [];
}, Ei = function(e) {
	return e = Ti(e)[0] || fr("Invalid scope") || {}, function(t) {
		var n = e.current || e.nativeElement || e;
		return Ti(t, n.querySelectorAll ? n : n === e ? fr("Invalid scope") || or.createElement("div") : e);
	};
}, Di = function(e) {
	return e.sort(function() {
		return .5 - Math.random();
	});
}, Oi = function(e) {
	if (zn(e)) return e;
	var t = Hn(e) ? e : { each: e }, n = da(t.ease), r = t.from || 0, i = parseFloat(t.base) || 0, a = {}, o = r > 0 && r < 1, s = isNaN(r) || o, c = t.axis, l = r, u = r;
	return Rn(r) ? l = u = {
		center: .5,
		edges: .5,
		end: 1
	}[r] || 0 : !o && s && (l = r[0], u = r[1]), function(e, o, d) {
		var f = (d || t).length, p = a[f], m, h, g, _, v, y, b, x, S;
		if (!p) {
			if (S = t.grid === "auto" ? 0 : (t.grid || [1, jn])[1], !S) {
				for (b = -jn; b < (b = d[S++].getBoundingClientRect().left) && S < f;);
				S < f && S--;
			}
			for (p = a[f] = [], m = s ? Math.min(S, f) * l - .5 : r % S, h = S === jn ? 0 : s ? f * u / S - .5 : r / S | 0, b = 0, x = jn, y = 0; y < f; y++) g = y % S - m, _ = h - (y / S | 0), p[y] = v = c ? Math.abs(c === "y" ? _ : g) : Fn(g * g + _ * _), v > b && (b = v), v < x && (x = v);
			r === "random" && Di(p), p.max = b - x, p.min = x, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (S > f ? f - 1 : c ? c === "y" ? f / S : S : Math.max(S, f / S)) || 0) * (r === "edges" ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = bi(t.amount || t.each) || 0, n = n && f < 0 ? ua(n) : n;
		}
		return f = (p[e] - p.min) / p.max || 0, Mr(p.b + (n ? n(f) : f) * p.v) + p.u;
	};
}, ki = function(e) {
	var t = 10 ** ((e + "").split(".")[1] || "").length;
	return function(n) {
		var r = Mr(Math.round(parseFloat(n) / e) * e * t);
		return (r - r % 1) / t + (Bn(n) ? 0 : bi(n));
	};
}, Ai = function(e, t) {
	var n = qn(e), r, i;
	return !n && Hn(e) && (r = n = e.radius || jn, e.values ? (e = Ti(e.values), (i = !Bn(e[0])) && (r *= r)) : e = ki(e.increment)), vi(t, n ? zn(e) ? function(t) {
		return i = e(t), Math.abs(i - t) <= r ? i : t;
	} : function(t) {
		for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = jn, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
		return s = !r || o <= r ? e[s] : t, i || s === t || Bn(t) ? s : s + bi(t);
	} : ki(e));
}, ji = function(e, t, n, r) {
	return vi(qn(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
		return qn(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + "").length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r;
	});
}, Mi = function() {
	var e = [...arguments];
	return function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
}, Ni = function(e, t) {
	return function(n) {
		return e(parseFloat(n)) + (t || bi(n));
	};
}, Pi = function(e, t, n) {
	return zi(e, t, 0, 1, n);
}, Fi = function(e, t, n) {
	return vi(n, function(n) {
		return e[~~t(n)];
	});
}, Ii = function e(t, n, r) {
	var i = n - t;
	return qn(t) ? Fi(t, e(0, t.length), n) : vi(r, function(e) {
		return (i + (e - t) % i) % i + t;
	});
}, Li = function e(t, n, r) {
	var i = n - t, a = i * 2;
	return qn(t) ? Fi(t, e(0, t.length - 1), n) : vi(r, function(e) {
		return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e);
	});
}, Ri = function(e) {
	return e.replace(Jn, function(e) {
		var t = e.indexOf("[") + 1, n = e.substring(t || 7, t ? e.indexOf("]") : e.length - 1).split(Yn);
		return ji(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
	});
}, zi = function(e, t, n, r, i) {
	var a = t - e, o = r - n;
	return vi(i, function(t) {
		return n + ((t - e) / a * o || 0);
	});
}, Bi = function e(t, n, r, i) {
	var a = isNaN(t + n) ? 0 : function(e) {
		return (1 - e) * t + e * n;
	};
	if (!a) {
		var o = Rn(t), s = {}, c, l, u, d, f;
		if (r === !0 && (i = 1) && (r = null), o) t = { p: t }, n = { p: n };
		else if (qn(t) && !qn(n)) {
			for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
			d--, a = function(e) {
				e *= d;
				var t = Math.min(f, ~~e);
				return u[t](e - t);
			}, r = n;
		} else i || (t = Hr(qn(t) ? [] : {}, t));
		if (!u) {
			for (c in n) ba.call(s, t, c, "get", n[c]);
			a = function(e) {
				return Va(e, s) || (o ? t.p : t);
			};
		}
	}
	return vi(r, a);
}, Vi = function(e, t, n) {
	var r = e.labels, i = jn, a, o, s;
	for (a in r) o = r[a] - t, o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
	return s;
}, Hi = function(e, t, n) {
	var r = e.vars, i = r[t], a = An, o = e._ctx, s, c, l;
	if (i) return s = r[t + "Params"], c = r.callbackScope || e, n && yr.length && Fr(), o && (An = o), l = s ? i.apply(c, s) : i.call(c), An = a, l;
}, Ui = function(e) {
	return Yr(e), e.scrollTrigger && e.scrollTrigger.kill(!!kn), e.progress() < 1 && Hi(e, "onInterrupt"), e;
}, Wi, Gi = [], Ki = function(e) {
	if (e) {
		if (e = !e.name && e.default || e, Wn() || e.headless) {
			var t = e.name, n = zn(e), r = t && !n && e.init ? function() {
				this._props = [];
			} : e, i = {
				init: mr,
				render: Va,
				add: ba,
				kill: Ua,
				modifier: Ha,
				rawVars: 0
			}, a = {
				targetTest: 0,
				get: 0,
				getSetter: La,
				aliases: {},
				register: 0
			};
			if (ra(), e !== r) {
				if (Sr[t]) return;
				Br(r, Br(Wr(e, i), a)), Hr(r.prototype, Hr(i, Wr(e, a))), Sr[r.prop = t] = r, e.targetTest && (Tr.push(r), vr[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin";
			}
			pr(t, r), e.register && e.register(oo, r, Ka);
		} else Gi.push(e);
	}
}, qi = 255, Ji = {
	aqua: [
		0,
		qi,
		qi
	],
	lime: [
		0,
		qi,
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
		qi
	],
	navy: [
		0,
		0,
		128
	],
	white: [
		qi,
		qi,
		qi
	],
	olive: [
		128,
		128,
		0
	],
	yellow: [
		qi,
		qi,
		0
	],
	orange: [
		qi,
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
		qi,
		0,
		0
	],
	pink: [
		qi,
		192,
		203
	],
	cyan: [
		0,
		qi,
		qi
	],
	transparent: [
		qi,
		qi,
		qi,
		0
	]
}, Yi = function(e, t, n) {
	return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * qi + .5 | 0;
}, Xi = function(e, t, n) {
	var r = e ? Bn(e) ? [
		e >> 16,
		e >> 8 & qi,
		e & qi
	] : 0 : Ji.black, i, a, o, s, c, l, u, d, f, p;
	if (!r) {
		if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), Ji[e]) r = Ji[e];
		else if (e.charAt(0) === "#") {
			if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = "#" + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [
				r >> 16,
				r >> 8 & qi,
				r & qi,
				parseInt(e.substr(7), 16) / 255
			];
			e = parseInt(e.substr(1), 16), r = [
				e >> 16,
				e >> 8 & qi,
				e & qi
			];
		} else if (e.substr(0, 3) === "hsl") {
			if (r = p = e.match(Xn), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = Yi(s + 1 / 3, i, a), r[1] = Yi(s, i, a), r[2] = Yi(s - 1 / 3, i, a);
			else if (~e.indexOf("=")) return r = e.match(Zn), n && r.length < 4 && (r[3] = 1), r;
		} else r = e.match(Xn) || Ji.transparent;
		r = r.map(Number);
	}
	return t && !p && (i = r[0] / qi, a = r[1] / qi, o = r[2] / qi, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r;
}, Zi = function(e) {
	var t = [], n = [], r = -1;
	return e.split(K).forEach(function(e) {
		var i = e.match(Qn) || [];
		t.push.apply(t, i), n.push(r += i.length + 1);
	}), t.c = n, t;
}, Qi = function(e, t, n) {
	var r = "", i = (e + r).match(K), a = t ? "hsla(" : "rgba(", o = 0, s, c, l, u;
	if (!i) return e;
	if (i = i.map(function(e) {
		return (e = Xi(e, t, 1)) && a + (t ? e[0] + "," + e[1] + "%," + e[2] + "%," + e[3] : e.join(",")) + ")";
	}), n && (l = Zi(e), s = n.c, s.join(r) !== l.c.join(r))) for (c = e.replace(K, "1").split(Qn), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + "0,0,0,0)" : (l.length ? l : i.length ? i : n).shift());
	if (!c) for (c = e.split(K), u = c.length - 1; o < u; o++) r += c[o] + i[o];
	return r + c[u];
}, K = function() {
	var e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
	for (t in Ji) e += "|" + t + "\\b";
	return RegExp(e + ")", "gi");
}(), $i = /hsl[a]?\(/, ea = function(e) {
	var t = e.join(" "), n;
	if (K.lastIndex = 0, K.test(t)) return n = $i.test(t), e[1] = Qi(e[1], n), e[0] = Qi(e[0], n, Zi(e[1])), !0;
}, ta, na = function() {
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
			lr && (!ar && Wn() && (ir = ar = window, or = ir.document || {}, sr.gsap = oo, (ir.gsapVersions || (ir.gsapVersions = [])).push(oo.version), ur(cr || ir.GreenSockGlobals || !ir.gsap && ir || {}), Gi.forEach(Ki)), u = typeof requestAnimationFrame < "u" && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
				return setTimeout(e, o - d.time * 1e3 + 1 | 0);
			}, ta = 1, m(2));
		},
		sleep: function() {
			(u ? cancelAnimationFrame : clearTimeout)(c), ta = 0, l = mr;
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
			return d.remove(e), s[n ? "unshift" : "push"](r), ra(), r;
		},
		remove: function(e, t) {
			~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
		},
		_listeners: s
	}, d;
}(), ra = function() {
	return !ta && na.wake();
}, ia = {}, aa = /^[\d.\-M][\d.\-,\s]/, oa = /["']/g, sa = function(e) {
	for (var t = {}, n = e.substr(1, e.length - 3).split(":"), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(","), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(oa, "").trim() : +c, r = s.substr(o + 1).trim();
	return t;
}, ca = function(e) {
	var t = e.indexOf("(") + 1, n = e.indexOf(")"), r = e.indexOf("(", t);
	return e.substring(t, ~r && r < n ? e.indexOf(")", n + 1) : n);
}, la = function(e) {
	var t = (e + "").split("("), n = ia[t[0]];
	return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf("{") ? [sa(t[1])] : ca(e).split(",").map(Rr)) : ia._CE && aa.test(e) ? ia._CE("", e) : n;
}, ua = function(e) {
	return function(t) {
		return 1 - e(1 - t);
	};
}, da = function(e, t) {
	return e && (zn(e) ? e : ia[e] || la(e)) || t;
}, fa = function(e, t, n, r) {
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
	return Ar(e, function(e) {
		for (var t in ia[e] = sr[e] = i, ia[a = e.toLowerCase()] = n, i) ia[a + (t === "easeIn" ? ".in" : t === "easeOut" ? ".out" : ".inOut")] = ia[e + "." + t] = i[t];
	}), i;
}, pa = function(e) {
	return function(t) {
		return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2;
	};
}, ma = function e(t, n, r) {
	var i = n >= 1 ? n : 1, a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1), o = a / Mn * (Math.asin(1 / i) || 0), s = function(e) {
		return e === 1 ? 1 : i * 2 ** (-10 * e) * Ln((e - o) * a) + 1;
	}, c = t === "out" ? s : t === "in" ? function(e) {
		return 1 - s(1 - e);
	} : pa(s);
	return a = Mn / a, c.config = function(n, r) {
		return e(t, n, r);
	}, c;
}, ha = function e(t, n) {
	n === void 0 && (n = 1.70158);
	var r = function(e) {
		return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
	}, i = t === "out" ? r : t === "in" ? function(e) {
		return 1 - r(1 - e);
	} : pa(r);
	return i.config = function(n) {
		return e(t, n);
	}, i;
};
Ar("Linear,Quad,Cubic,Quart,Quint,Strong", function(e, t) {
	var n = t < 5 ? t + 1 : t;
	fa(e + ",Power" + (n - 1), t ? function(e) {
		return e ** +n;
	} : function(e) {
		return e;
	}, function(e) {
		return 1 - (1 - e) ** n;
	}, function(e) {
		return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
	});
}), ia.Linear.easeNone = ia.none = ia.Linear.easeIn, fa("Elastic", ma("in"), ma("out"), ma()), (function(e, t) {
	var n = 1 / t, r = 2 * n, i = 2.5 * n, a = function(a) {
		return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375;
	};
	fa("Bounce", function(e) {
		return 1 - a(1 - e);
	}, a);
})(7.5625, 2.75), fa("Expo", function(e) {
	return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
}), fa("Circ", function(e) {
	return -(Fn(1 - e * e) - 1);
}), fa("Sine", function(e) {
	return e === 1 ? 1 : -In(e * Nn) + 1;
}), fa("Back", ha("in"), ha("out"), ha()), ia.SteppedEase = ia.steps = sr.SteppedEase = { config: function(e, t) {
	e === void 0 && (e = 1);
	var n = 1 / e, r = e + +!t, i = +!!t, a = 1 - G;
	return function(e) {
		return ((r * yi(0, a, e) | 0) + i) * n;
	};
} }, Dn.ease = ia["quad.out"], Ar("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(e) {
	return Er += e + "," + e + "Params,";
});
var ga = function(e, t) {
	this.id = Pn++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : kr, this.set = t ? t.getSetter : La;
}, _a = /*#__PURE__*/ function() {
	function e(e) {
		this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1e400 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, pi(this, +e.duration, 1, 1), this.data = e.data, An && (this._ctx = An, An.data.push(this)), ta || na.wake();
	}
	var t = e.prototype;
	return t.delay = function(e) {
		return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
	}, t.duration = function(e) {
		return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
	}, t.totalDuration = function(e) {
		return arguments.length ? (this._dirty = 0, pi(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
	}, t.totalTime = function(e, t) {
		if (ra(), !arguments.length) return this._tTime;
		var n = this._dp;
		if (n && n.smoothChildTiming && this._ts) {
			for (ii(this, e), !n._dp || n.parent || ai(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
			!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && oi(this._dp, this, this._start - this._delay);
		}
		return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === G || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), Lr(this, e, t)), this;
	}, t.time = function(e, t) {
		return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + ei(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time;
	}, t.totalProgress = function(e, t) {
		return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
	}, t.progress = function(e, t) {
		return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + ei(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0);
	}, t.iteration = function(e, t) {
		var n = this.duration() + this._rDelay;
		return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? ti(this._tTime, n) + 1 : 1;
	}, t.timeScale = function(e, t) {
		if (!arguments.length) return this._rts === -G ? 0 : this._rts;
		if (this._rts === e) return this;
		var n = this.parent && this._ts ? ni(this.parent._time, this) : this._tTime, r = this._rts < 0;
		this._rts = +e || 0, this._ts = this._ps || e === -G ? 0 : this._rts;
		var i = this.totalDuration();
		return (r !== this._rts < 0 || n > 0 && n < i) && this.totalTime(yi(-Math.abs(this._delay), i, n), t !== !1), ri(this), Zr(this);
	}, t.paused = function(e) {
		if (!arguments.length) return this._ps;
		if (this._ps !== e) {
			if (this._ps = e, e) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
			else {
				ra(), this._ts = this._rts;
				var t = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== G, r;
				if (n) for (this._tTime -= G, r = this._first; r;) {
					if (!r._dur && r._zTime < 0 && r._ts && r._start <= t + G) {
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
			this._start = Mr(e);
			var t = this.parent || this._dp;
			return t && (t._sort || !this.parent) && oi(t, this, this._start - this._delay), this;
		}
		return this._start;
	}, t.endTime = function(e) {
		return this._start + (Un(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
	}, t.rawTime = function(e) {
		var t = this.parent || this._dp;
		return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? ni(t.rawTime(e), this) : this._tTime : this._tTime;
	}, t.revert = function(e) {
		e === void 0 && (e = _r);
		var t = kn;
		return kn = e, Ir(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== "nested" && e.kill !== !1 && this.kill(), kn = t, this;
	}, t.globalTime = function(e) {
		for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
		return !this.parent && this._sat ? this._sat.globalTime(e) : n;
	}, t.repeat = function(e) {
		return arguments.length ? (this._repeat = e === 1e400 ? -2 : e, mi(this)) : this._repeat === -2 ? 1e400 : this._repeat;
	}, t.repeatDelay = function(e) {
		if (arguments.length) {
			var t = this._time;
			return this._rDelay = e, mi(this), t ? this.time(t) : this;
		}
		return this._rDelay;
	}, t.yoyo = function(e) {
		return arguments.length ? (this._yoyo = e, this) : this._yoyo;
	}, t.seek = function(e, t) {
		return this.totalTime(gi(this, e), Un(t));
	}, t.restart = function(e, t) {
		return this.play().totalTime(e ? -this._delay : 0, Un(t)), this._dur || (this._zTime = -G), this;
	}, t.play = function(e, t) {
		return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
	}, t.reverse = function(e, t) {
		return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
	}, t.pause = function(e, t) {
		return e != null && this.seek(e, t), this.paused(!0);
	}, t.resume = function() {
		return this.paused(!1);
	}, t.reversed = function(e) {
		return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -G : 0)), this) : this._rts < 0;
	}, t.invalidate = function() {
		return this._initted = this._act = 0, this._zTime = -G, this;
	}, t.isActive = function() {
		var e = this.parent || this._dp, t = this._start, n;
		return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - G);
	}, t.eventCallback = function(e, t, n) {
		var r = this.vars;
		return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + "Params"] = n), e === "onUpdate" && (this._onUpdate = t)) : delete r[e], this) : r[e];
	}, t.then = function(e) {
		var t = this, n = t._prom;
		return new Promise(function(r) {
			var i = zn(e) ? e : zr, a = function() {
				var e = t.then;
				t.then = null, n && n(), zn(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e;
			};
			t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a;
		});
	}, t.kill = function() {
		Ui(this);
	}, e;
}();
Br(_a.prototype, {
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
	_zTime: -G,
	_prom: 0,
	_ps: !1,
	_rts: 1
});
var va = /*#__PURE__*/ function(e) {
	Tn(t, e);
	function t(t, n) {
		var r;
		return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = Un(t.sortChildren), rr && oi(t.parent || rr, wn(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && si(wn(r), t.scrollTrigger), r;
	}
	var n = t.prototype;
	return n.to = function(e, t, n) {
		return _i(0, arguments, this), this;
	}, n.from = function(e, t, n) {
		return _i(1, arguments, this), this;
	}, n.fromTo = function(e, t, n, r) {
		return _i(2, arguments, this), this;
	}, n.set = function(e, t, n) {
		return t.duration = 0, t.parent = this, Gr(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new Ma(e, t, gi(this, n), 1), this;
	}, n.call = function(e, t, n) {
		return oi(this, Ma.delayedCall(0, e, t), n);
	}, n.staggerTo = function(e, t, n, r, i, a, o) {
		return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new Ma(e, n, gi(this, i)), this;
	}, n.staggerFrom = function(e, t, n, r, i, a, o) {
		return n.runBackwards = 1, Gr(n).immediateRender = Un(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o);
	}, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
		return r.startAt = n, Gr(r).immediateRender = Un(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s);
	}, n.render = function(e, t, n) {
		var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : Mr(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, _, v, y;
		if (this !== rr && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
			if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), (e || !t) && (this._zTime = e)), this._repeat) {
				if (v = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
				if (c = Mr(o % f), o === i ? (d = this._repeat, c = a) : (_ = Mr(o / f), d = ~~_, d && d === _ && (c = a, d--), c > a && (c = a)), _ = ti(this._tTime, f), !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d), v && d & 1 && (c = a - c, y = 1), d !== _ && !this._lock) {
					var b = v && _ & 1, x = b === (v && d & 1);
					if (d < _ && (b = !b), r = b ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (y ? 0 : Mr(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && Hi(this, "onRepeat"), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, _ = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, x && (this._lock = 2, r = b ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !p)) return this;
				}
			}
			if (this._hasPause && !this._forcing && this._lock < 2 && (m = fi(this, Mr(r), Mr(c)), m && (o -= c - (c = m._start))), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !_ && (Hi(this, "onStart"), this._tTime !== o)) return this;
			if (c >= r && e >= 0) for (l = this._first; l;) {
				if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
					if (l.parent !== this) return this.render(e, t, n);
					if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
						m = 0, u && (o += this._zTime = -G);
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
						if (l.render(l._ts > 0 ? (S - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts, t, n || kn && Ir(l)), c !== this._time || !this._ts && !p) {
							m = 0, u && (o += this._zTime = S ? -G : G);
							break;
						}
					}
					l = u;
				}
			}
			if (m && !t && (this.pause(), m.render(c >= r ? 0 : -G)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, ri(this), this.render(e, t, n);
			this._onUpdate && !t && Hi(this, "onUpdate", !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g !== this._start && Math.abs(h) === Math.abs(this._ts) || this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && Yr(this, 1), t || e < 0 && !r || !o && !r && i || (Hi(this, o === i && e >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
		}
		return this;
	}, n.add = function(e, t) {
		var n = this;
		if (Bn(t) || (t = gi(this, t, e)), !(e instanceof _a)) {
			if (qn(e)) return e.forEach(function(e) {
				return n.add(e, t);
			}), this;
			if (Rn(e)) return this.addLabel(e, t);
			if (zn(e)) e = Ma.delayedCall(0, e);
			else return this;
		}
		return this === e ? this : oi(this, e, t);
	}, n.getChildren = function(e, t, n, r) {
		e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -jn);
		for (var i = [], a = this._first; a;) a._start >= r && (a instanceof Ma ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
		return i;
	}, n.getById = function(e) {
		for (var t = this.getChildren(1, 1, 1), n = t.length; n--;) if (t[n].vars.id === e) return t[n];
	}, n.remove = function(e) {
		return Rn(e) ? this.removeLabel(e) : zn(e) ? this.killTweensOf(e) : (e.parent === this && Jr(this, e), e === this._recent && (this._recent = this._last), Xr(this));
	}, n.totalTime = function(t, n) {
		return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Mr(na.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime;
	}, n.addLabel = function(e, t) {
		return this.labels[e] = gi(this, t), this;
	}, n.removeLabel = function(e) {
		return delete this.labels[e], this;
	}, n.addPause = function(e, t, n) {
		var r = Ma.delayedCall(0, t || mr, n);
		return r.data = "isPause", this._hasPause = 1, oi(this, r, gi(this, e));
	}, n.removePause = function(e) {
		var t = this._first;
		for (e = gi(this, e); t;) t._start === e && t.data === "isPause" && Yr(t), t = t._next;
	}, n.killTweensOf = function(e, t, n) {
		for (var r = this.getTweensOf(e, n), i = r.length; i--;) Ca !== r[i] && r[i].kill(e, t);
		return this;
	}, n.getTweensOf = function(e, t) {
		for (var n = [], r = Ti(e), i = this._first, a = Bn(t), o; i;) i instanceof Ma ? Pr(i._targets, r) && (a ? (!Ca || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
		return n;
	}, n.tweenTo = function(e, t) {
		t ||= {};
		var n = this, r = gi(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = Ma.to(n, Br({
			ease: t.ease || "none",
			lazy: !1,
			immediateRender: !1,
			time: r,
			overwrite: "auto",
			duration: t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale()) || G,
			onStart: function() {
				if (n.pause(), !l) {
					var e = t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale());
					u._dur !== e && pi(u, e, 0, 1).render(u._time, !0, !0), l = 1;
				}
				o && o.apply(u, s || []);
			}
		}, t));
		return c ? u.render(0) : u;
	}, n.tweenFromTo = function(e, t, n) {
		return this.tweenTo(t, Br({ startAt: { time: gi(this, e) } }, n));
	}, n.recent = function() {
		return this._recent;
	}, n.nextLabel = function(e) {
		return e === void 0 && (e = this._time), Vi(this, gi(this, e));
	}, n.previousLabel = function(e) {
		return e === void 0 && (e = this._time), Vi(this, gi(this, e), 1);
	}, n.currentLabel = function(e) {
		return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + G);
	}, n.shiftChildren = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this._first, i = this.labels, a;
		for (e = Mr(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
		if (t) for (a in i) i[a] >= n && (i[a] += e);
		return Xr(this);
	}, n.invalidate = function(t) {
		var n = this._first;
		for (this._lock = 0; n;) n.invalidate(t), n = n._next;
		return e.prototype.invalidate.call(this, t);
	}, n.clear = function(e) {
		e === void 0 && (e = !0);
		for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
		return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), Xr(this);
	}, n.totalDuration = function(e) {
		var t = 0, n = this, r = n._last, i = jn, a, o, s;
		if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
		if (n._dirty) {
			for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), o = r._start, o > i && n._sort && r._ts && !n._lock ? (n._lock = 1, oi(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += Mr(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -1e400), i = 0), r._end > t && r._ts && (t = r._end), r = a;
			pi(n, n === rr && n._time > t ? n._time : t, 1, 1), n._dirty = 0;
		}
		return n._tDur;
	}, t.updateRoot = function(e) {
		if (rr._ts && (Lr(rr, ni(e, rr)), xr = na.frame), na.frame >= wr) {
			wr += En.autoSleep || 120;
			var t = rr._first;
			if ((!t || !t._ts) && En.autoSleep && na._listeners.length < 2) {
				for (; t && !t._ts;) t = t._next;
				t || na.sleep();
			}
		}
	}, t;
}(_a);
Br(va.prototype, {
	_lock: 0,
	_hasPause: 0,
	_forcing: 0
});
var ya = function(e, t, n, r, i, a, o) {
	var s = new Ka(this._pt, e, t, 0, 1, Ba, null, i), c = 0, l = 0, u, d, f, p, m, h, g, _;
	for (s.b = n, s.e = r, n += "", r += "", (g = ~r.indexOf("random(")) && (r = Ri(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match($n) || []; u = $n.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === "rgba(" && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
		_next: s._pt,
		p: m || l === 1 ? m : ",",
		s: h,
		c: p.charAt(1) === "=" ? Nr(h, p) - h : parseFloat(p) - h,
		m: f && f < 4 ? Math.round : 0
	}, c = $n.lastIndex);
	return s.c = c < r.length ? r.substring(c, r.length) : "", s.fp = o, (er.test(r) || g) && (s.e = 0), this._pt = s, s;
}, ba = function(e, t, n, r, i, a, o, s, c, l) {
	zn(r) && (r = r(i || 0, e, a));
	var u = e[t], d = n === "get" ? zn(u) ? c ? e[t.indexOf("set") || !zn(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](c) : e[t]() : u : n, f = zn(u) ? c ? Fa : Pa : Na, p;
	if (Rn(r) && (~r.indexOf("random(") && (r = Ri(r)), r.charAt(1) === "=" && (p = Nr(d, r) + (bi(d) || 0), (p || p === 0) && (r = p))), !l || d !== r || wa) return !isNaN(d * r) && r !== "" ? (p = new Ka(this._pt, e, t, +d || 0, r - (d || 0), typeof u == "boolean" ? za : Ra, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && dr(t, r), ya.call(this, e, t, d, r, f, s || En.stringFilter, c));
}, xa = function(e, t, n, r, i) {
	if (zn(e) && (e = ka(e, i, t, n, r)), !Hn(e) || e.style && e.nodeType || qn(e) || Kn(e)) return Rn(e) ? ka(e, i, t, n, r) : e;
	var a = {}, o;
	for (o in e) a[o] = ka(e[o], i, t, n, r);
	return a;
}, Sa = function(e, t, n, r, i, a) {
	var o, s, c, l;
	if (Sr[e] && (o = new Sr[e]()).init(i, o.rawVars ? t[e] : xa(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new Ka(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== Wi)) for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
	return o;
}, Ca, wa, Ta = function e(t, n, r) {
	var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, h = t._startAt, g = t._targets, _ = t.parent, v = _ && _.data === "nested" ? _.vars.targets : g, y = t._overwrite === "auto" && !On, b = t.timeline, x = i.easeReverse || d, S, C, w, T, E, D, O, k, A, j, M, N, P;
	if (!b || f && a || (a = "none"), t._ease = da(a, Dn.ease), t._rEase = x && (da(x) || t._ease), t._from = !b && !!i.runBackwards, t._from && (t.ratio = 1), !b || f && !i.stagger) {
		if (k = g[0] ? Or(g[0]).harness : 0, N = k && i[k.prop], S = Wr(i, vr), h && (h._zTime < 0 && h.progress(1), n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? gr : hr), h._lazy = 0), o) {
			if (Yr(t._startAt = Ma.set(g, Br({
				data: "isStart",
				overwrite: !1,
				parent: _,
				immediateRender: !0,
				lazy: !h && Un(c),
				startAt: null,
				delay: 0,
				onUpdate: l && function() {
					return Hi(t, "onUpdate");
				},
				stagger: 0
			}, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (kn || !s && !p) && t._startAt.revert(gr), s && m && n <= 0 && r <= 0) {
				n && (t._zTime = n);
				return;
			}
		} else if (u && m && !h) {
			if (n && (s = !1), w = Br({
				overwrite: !1,
				data: "isFromStart",
				lazy: s && !h && Un(c),
				immediateRender: s,
				stagger: 0,
				parent: _
			}, S), N && (w[k.prop] = N), Yr(t._startAt = Ma.set(g, w)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (kn ? t._startAt.revert(gr) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, G, G);
			else if (!n) return;
		}
		for (t._pt = t._ptCache = 0, c = m && Un(c) || c && !m, C = 0; C < g.length; C++) {
			if (E = g[C], O = E._gsap || Dr(g)[C]._gsap, t._ptLookup[C] = j = {}, br[O.id] && yr.length && Fr(), M = v === g ? C : v.indexOf(E), k && (A = new k()).init(E, N || S, t, M, v) !== !1 && (t._pt = T = new Ka(t._pt, E, A.name, 0, 1, A.render, A, 0, A.priority), A._props.forEach(function(e) {
				j[e] = T;
			}), A.priority && (D = 1)), !k || N) for (w in S) Sr[w] && (A = Sa(w, S, t, M, E, v)) ? A.priority && (D = 1) : j[w] = T = ba.call(t, E, w, "get", S[w], M, v, 0, i.stringFilter);
			t._op && t._op[C] && t.kill(E, t._op[C]), y && t._pt && (Ca = t, rr.killTweensOf(E, j, t.globalTime(n)), P = !t.parent, Ca = 0), t._pt && c && (br[O.id] = 1);
		}
		D && Ga(t), t._onInit && t._onInit(t);
	}
	t._onUpdate = l, t._initted = (!t._op || t._pt) && !P, f && n <= 0 && b.render(jn, !0, !0);
}, Ea = function(e, t, n, r, i, a, o, s) {
	var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
	if (!c) for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
		if (l = d[f][t], l && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
		if (!l) return wa = 1, e.vars[t] = "+=0", Ta(e, o), wa = 0, s ? fr(t + " not eligible for reset. Try splitting into individual properties") : 1;
		c.push(l);
	}
	for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e && (u.e = jr(n) + bi(u.e)), u.b && (u.b = l.s + bi(u.b));
}, Da = function(e, t) {
	var n = e[0] ? Or(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
	if (!r) return t;
	for (a in i = Hr({}, t), r) if (a in i) for (s = r[a].split(","), o = s.length; o--;) i[s[o]] = i[a];
	return i;
}, Oa = function(e, t, n, r) {
	var i = t.ease || r || "power1.inOut", a, o;
	if (qn(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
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
}, ka = function(e, t, n, r, i) {
	return zn(e) ? e.call(t, n, r, i) : Rn(e) && ~e.indexOf("random(") ? Ri(e) : e;
}, Aa = Er + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", ja = {};
Ar(Aa + ",id,stagger,delay,duration,paused,scrollTrigger", function(e) {
	return ja[e] = 1;
}), Aa = Aa.split(",");
var Ma = /*#__PURE__*/ function(e) {
	Tn(t, e);
	function t(t, n, r, i) {
		var a;
		typeof n == "number" && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : Gr(n)) || this;
		var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, f = o.keyframes, p = o.defaults, m = o.scrollTrigger, h = n.parent || rr, g = (qn(t) || Kn(t) ? Bn(t[0]) : "length" in n) ? [t] : Ti(t), _, v, y, b, x, S, C, w;
		if (a._targets = g.length ? Dr(g) : fr("GSAP target " + t + " not found. https://gsap.com", !En.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, f || u || Gn(s) || Gn(c)) {
			n = a.vars;
			var T = n.easeReverse || n.yoyoEase;
			if (_ = a.timeline = new va({
				data: "nested",
				defaults: p || {},
				targets: h && h.data === "nested" ? h.vars.targets : g
			}), _.kill(), _.parent = _._dp = wn(a), _._start = 0, u || Gn(s) || Gn(c)) {
				if (b = g.length, C = u && Oi(u), Hn(u)) for (x in u) ~Aa.indexOf(x) && (w ||= {}, w[x] = u[x]);
				for (v = 0; v < b; v++) y = Wr(n, ja), y.stagger = 0, T && (y.easeReverse = T), w && Hr(y, w), S = g[v], y.duration = +ka(s, wn(a), v, S, g), y.delay = (+ka(c, wn(a), v, S, g) || 0) - a._delay, !u && b === 1 && y.delay && (a._delay = c = y.delay, a._start += c, y.delay = 0), _.to(S, y, C ? C(v, S, g) : 0), _._ease = ia.none;
				_.duration() ? s = c = 0 : a.timeline = 0;
			} else if (f) {
				Gr(Br(_.vars.defaults, { ease: "none" })), _._ease = da(f.ease || n.ease || "none");
				var E = 0, D, O, k;
				if (qn(f)) f.forEach(function(e) {
					return _.to(g, e, ">");
				}), _.duration();
				else {
					for (x in y = {}, f) x === "ease" || x === "easeEach" || Oa(x, f[x], y, f.easeEach);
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
		return d === !0 && !On && (Ca = wn(a), rr.killTweensOf(g), Ca = 0), oi(h, wn(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !f && a._start === Mr(h._time) && Un(l) && $r(wn(a)) && h.data !== "nested") && (a._tTime = -G, a.render(Math.max(0, -c) || 0)), m && si(wn(a), m), a;
	}
	var n = t.prototype;
	return n.render = function(e, t, n) {
		var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - G && !o ? i : e < G ? 0 : e, c, l, u, d, f, p, m, h;
		if (!a) di(this, e, t, n);
		else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
			if (c = s, h = this.timeline, this._repeat) {
				if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
				if (c = Mr(s % d), s === i ? (u = this._repeat, c = a) : (f = Mr(s / d), u = ~~f, u && u === f ? (c = a, u--) : c > a && (c = a)), p = this._yoyo && u & 1, p && (c = a - c), f = ti(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
				u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(Mr(d * u), !0).invalidate()._lock = 0);
			}
			if (!this._initted) {
				if (ci(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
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
			if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (Hi(this, "onStart"), this._tTime !== s)) return this;
			for (l = this._pt; l;) l.r(m, l.d), l = l._next;
			h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && Qr(this, e, t, n), Hi(this, "onUpdate")), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && Hi(this, "onRepeat"), s !== this._tDur && s || this._tTime !== s || (o && !this._onUpdate && Qr(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && Yr(this, 1), !t && (!o || r) && (s || r || p) && (Hi(this, s === i ? "onComplete" : "onReverseComplete", !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
		}
		return this;
	}, n.targets = function() {
		return this._targets;
	}, n.invalidate = function(t) {
		return t && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t);
	}, n.resetTo = function(e, t, n, r, i) {
		ta || na.wake(), this._ts || this.play();
		var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
		return this._initted || Ta(this, a), o = this._ease(a / this._dur), Ea(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (ii(this, 0), this.parent || qr(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
	}, n.kill = function(e, t) {
		if (t === void 0 && (t = "all"), !e && (!t || t === "all")) return this._lazy = this._pt = 0, this.parent ? Ui(this) : this.scrollTrigger && this.scrollTrigger.kill(!!kn), this;
		if (this.timeline) {
			var n = this.timeline.totalDuration();
			return this.timeline.killTweensOf(e, t, Ca && Ca.vars.overwrite !== !0)._first || Ui(this), this.parent && n !== this.timeline.totalDuration() && pi(this, this._dur * this.timeline._tDur / n, 0, 1), this;
		}
		var r = this._targets, i = e ? Ti(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
		if ((!t || t === "all") && Kr(r, i)) return t === "all" && (this._pt = 0), Ui(this);
		for (s = this._op = this._op || [], t !== "all" && (Rn(t) && (d = {}, Ar(t, function(e) {
			return d[e] = 1;
		}), t = d), t = Da(r, t)), p = r.length; p--;) if (~i.indexOf(r[p])) for (d in c = a[p], t === "all" ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) f = c && c[d], f && ("kill" in f.d && f.d.kill(d) !== !0 || Jr(this, f, "_pt"), delete c[d]), l !== "all" && (l[d] = 1);
		return this._initted && !this._pt && o && Ui(this), this;
	}, t.to = function(e, n) {
		return new t(e, n, arguments[2]);
	}, t.from = function(e, t) {
		return _i(1, arguments);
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
		return _i(2, arguments);
	}, t.set = function(e, n) {
		return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n);
	}, t.killTweensOf = function(e, t, n) {
		return rr.killTweensOf(e, t, n);
	}, t;
}(_a);
Br(Ma.prototype, {
	_targets: [],
	_lazy: 0,
	_startAt: 0,
	_op: 0,
	_onInit: 0
}), Ar("staggerTo,staggerFrom,staggerFromTo", function(e) {
	Ma[e] = function() {
		var t = new va(), n = Si.call(arguments, 0);
		return n.splice(e === "staggerFromTo" ? 5 : 4, 0, 0), t[e].apply(t, n);
	};
});
var Na = function(e, t, n) {
	return e[t] = n;
}, Pa = function(e, t, n) {
	return e[t](n);
}, Fa = function(e, t, n, r) {
	return e[t](r.fp, n);
}, Ia = function(e, t, n) {
	return e.setAttribute(t, n);
}, La = function(e, t) {
	return zn(e[t]) ? Pa : Vn(e[t]) && e.setAttribute ? Ia : Na;
}, Ra = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
}, za = function(e, t) {
	return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}, Ba = function(e, t) {
	var n = t._pt, r = "";
	if (!e && t.b) r = t.b;
	else if (e === 1 && t.e) r = t.e;
	else {
		for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
		r += t.c;
	}
	t.set(t.t, t.p, r, t);
}, Va = function(e, t) {
	for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
}, Ha = function(e, t, n, r) {
	for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a;
}, Ua = function(e) {
	for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? Jr(this, t, "_pt") : t.dep || (n = 1), t = r;
	return !n;
}, Wa = function(e, t, n, r) {
	r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
}, Ga = function(e) {
	for (var t = e._pt, n, r, i, a; t;) {
		for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
		(t._prev = r ? r._prev : a) ? t._prev._next = t : i = t, (t._next = r) ? r._prev = t : a = t, t = n;
	}
	e._pt = i;
}, Ka = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || Ra, this.d = o || this, this.set = s || Na, this.pr = c || 0, this._next = e, e && (e._prev = this);
	}
	var t = e.prototype;
	return t.modifier = function(e, t, n) {
		this.mSet = this.mSet || this.set, this.set = Wa, this.m = e, this.mt = n, this.tween = t;
	}, e;
}();
Ar(Er + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(e) {
	return vr[e] = 1;
}), sr.TweenMax = sr.TweenLite = Ma, sr.TimelineLite = sr.TimelineMax = va, rr = new va({
	sortChildren: !1,
	defaults: Dn,
	autoRemoveChildren: !0,
	id: "root",
	smoothChildTiming: !0
}), En.stringFilter = ea;
var qa = [], Ja = {}, Ya = [], Xa = 0, Za = 0, Qa = function(e) {
	return (Ja[e] || Ya).map(function(e) {
		return e();
	});
}, $a = function() {
	var e = Date.now(), t = [];
	e - Xa > 2 && (Qa("matchMediaInit"), qa.forEach(function(e) {
		var n = e.queries, r = e.conditions, i, a, o, s;
		for (a in n) i = ir.matchMedia(n[a]).matches, i && (o = 1), i !== r[a] && (r[a] = i, s = 1);
		s && (e.revert(), o && t.push(e));
	}), Qa("matchMediaRevert"), t.forEach(function(e) {
		return e.onMatch(e, function(t) {
			return e.add(null, t);
		});
	}), Xa = e, Qa("matchMedia"));
}, eo = /*#__PURE__*/ function() {
	function e(e, t) {
		this.selector = t && Ei(t), this.data = [], this._r = [], this.isReverted = !1, this.id = Za++, e && this.add(e);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		zn(e) && (n = t, t = e, e = zn);
		var r = this, i = function() {
			var e = An, i = r.selector, a;
			return e && e !== r && e.data.push(r), n && (r.selector = Ei(n)), An = r, a = t.apply(r, arguments), zn(a) && r._r.push(a), An = e, r.selector = i, r.isReverted = !1, a;
		};
		return r.last = i, e === zn ? i(r, function(e) {
			return r.add(null, e);
		}) : e ? r[e] = i : i;
	}, t.ignore = function(e) {
		var t = An;
		An = null, e(this), An = t;
	}, t.getTweens = function() {
		var t = [];
		return this.data.forEach(function(n) {
			return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof Ma && !(n.parent && n.parent.data === "nested") && t.push(n);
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
			}), r = n.data.length; r--;) i = n.data[r], i instanceof va ? i.data !== "nested" && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof Ma) && i.revert && i.revert(e);
			n._r.forEach(function(t) {
				return t(e, n);
			}), n.isReverted = !0;
		})() : this.data.forEach(function(e) {
			return e.kill && e.kill();
		}), this.clear(), t) {
			for (var r = qa.length; r--;) qa[r].id === this.id && qa.splice(r, 1);
			this._mqs && this._mqs.forEach(function(e) {
				return e.removeListener ? e.removeListener($a) : e.removeEventListener("change", $a);
			}), this._mqs = null;
		}
	}, t.revert = function(e) {
		this.kill(e || {});
	}, e;
}(), to = /*#__PURE__*/ function() {
	function e(e) {
		this.contexts = [], this.scope = e, An && An.data.push(this);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		Hn(e) || (e = { matches: e });
		var r = new eo(0, n || this.scope), i = r.conditions = {}, a, o, s;
		for (o in An && !r.selector && (r.selector = An.selector), this.contexts.push(r), t = r.add("onMatch", t), r.queries = e, e) o === "all" ? s = 1 : (a = ir.matchMedia(e[o]), a && (qa.indexOf(r) < 0 && qa.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener($a) : a.addEventListener("change", $a), (r._mqs ||= []).push(a)));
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
}(), no = {
	registerPlugin: function() {
		[...arguments].forEach(function(e) {
			return Ki(e);
		});
	},
	timeline: function(e) {
		return new va(e);
	},
	getTweensOf: function(e, t) {
		return rr.getTweensOf(e, t);
	},
	getProperty: function(e, t, n, r) {
		Rn(e) && (e = Ti(e)[0]);
		var i = Or(e || {}).get, a = n ? zr : Rr;
		return n === "native" && (n = ""), e && (t ? a((Sr[t] && Sr[t].get || i)(e, t, n, r)) : function(t, n, r) {
			return a((Sr[t] && Sr[t].get || i)(e, t, n, r));
		});
	},
	quickSetter: function(e, t, n) {
		if (e = Ti(e), e.length > 1) {
			var r = e.map(function(e) {
				return oo.quickSetter(e, t, n);
			}), i = r.length;
			return function(e) {
				for (var t = i; t--;) r[t](e);
			};
		}
		e = e[0] || {};
		var a = Sr[t], o = Or(e), s = o.harness && (o.harness.aliases || {})[t] || t, c = a ? function(t) {
			var r = new a();
			Wi._pt = 0, r.init(e, n ? t + n : t, Wi, 0, [e]), r.render(1, r), Wi._pt && Va(1, Wi);
		} : o.set(e, s);
		return a ? c : function(t) {
			return c(e, s, n ? t + n : t, o, 1);
		};
	},
	quickTo: function(e, t, n) {
		var r, i = oo.to(e, Br((r = {}, r[t] = "+=0.1", r.paused = !0, r.stagger = 0, r), n || {})), a = function(e, n, r) {
			return i.resetTo(t, e, n, r);
		};
		return a.tween = i, a;
	},
	isTweening: function(e) {
		return rr.getTweensOf(e, !0).length > 0;
	},
	defaults: function(e) {
		return e && e.ease && (e.ease = da(e.ease, Dn.ease)), Ur(Dn, e || {});
	},
	config: function(e) {
		return Ur(En, e || {});
	},
	registerEffect: function(e) {
		var t = e.name, n = e.effect, r = e.plugins, i = e.defaults, a = e.extendTimeline;
		(r || "").split(",").forEach(function(e) {
			return e && !Sr[e] && !sr[e] && fr(t + " effect requires " + e + " plugin.");
		}), Cr[t] = function(e, t, r) {
			return n(Ti(e), Br(t || {}, i), r);
		}, a && (va.prototype[t] = function(e, n, r) {
			return this.add(Cr[t](e, Hn(n) ? n : (r = n) && {}, this), r);
		});
	},
	registerEase: function(e, t) {
		ia[e] = da(t);
	},
	parseEase: function(e, t) {
		return arguments.length ? da(e, t) : ia;
	},
	getById: function(e) {
		return rr.getById(e);
	},
	exportRoot: function(e, t) {
		e === void 0 && (e = {});
		var n = new va(e), r, i;
		for (n.smoothChildTiming = Un(e.smoothChildTiming), rr.remove(n), n._dp = 0, n._time = n._tTime = rr._time, r = rr._first; r;) i = r._next, (t || !(!r._dur && r instanceof Ma && r.vars.onComplete === r._targets[0])) && oi(n, r, r._start - r._delay), r = i;
		return oi(rr, n, 0), n;
	},
	context: function(e, t) {
		return e ? new eo(e, t) : An;
	},
	matchMedia: function(e) {
		return new to(e);
	},
	matchMediaRefresh: function() {
		return qa.forEach(function(e) {
			var t = e.conditions, n, r;
			for (r in t) t[r] && (t[r] = !1, n = 1);
			n && e.revert();
		}) || $a();
	},
	addEventListener: function(e, t) {
		var n = Ja[e] || (Ja[e] = []);
		~n.indexOf(t) || n.push(t);
	},
	removeEventListener: function(e, t) {
		var n = Ja[e], r = n && n.indexOf(t);
		r >= 0 && n.splice(r, 1);
	},
	utils: {
		wrap: Ii,
		wrapYoyo: Li,
		distribute: Oi,
		random: ji,
		snap: Ai,
		normalize: Pi,
		getUnit: bi,
		clamp: xi,
		splitColor: Xi,
		toArray: Ti,
		selector: Ei,
		mapRange: zi,
		pipe: Mi,
		unitize: Ni,
		interpolate: Bi,
		shuffle: Di
	},
	install: ur,
	effects: Cr,
	ticker: na,
	updateRoot: va.updateRoot,
	plugins: Sr,
	globalTimeline: rr,
	core: {
		PropTween: Ka,
		globals: pr,
		Tween: Ma,
		Timeline: va,
		Animation: _a,
		getCache: Or,
		_removeLinkedListItem: Jr,
		reverting: function() {
			return kn;
		},
		context: function(e) {
			return e && An && (An.data.push(e), e._ctx = An), An;
		},
		suppressOverwrites: function(e) {
			return On = e;
		}
	}
};
Ar("to,from,fromTo,delayedCall,set,killTweensOf", function(e) {
	return no[e] = Ma[e];
}), na.add(va.updateRoot), Wi = no.to({}, { duration: 0 });
var ro = function(e, t) {
	for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
	return n;
}, io = function(e, t) {
	var n = e._targets, r, i, a;
	for (r in t) for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = ro(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
}, ao = function(e, t) {
	return {
		name: e,
		headless: 1,
		rawVars: 1,
		init: function(e, n, r) {
			r._onInit = function(e) {
				var r, i;
				if (Rn(n) && (r = {}, Ar(n, function(e) {
					return r[e] = 1;
				}), n = r), t) {
					for (i in r = {}, n) r[i] = t(n[i]);
					n = r;
				}
				io(e, n);
			};
		}
	};
}, oo = no.registerPlugin({
	name: "attr",
	init: function(e, t, n, r, i) {
		var a, o, s;
		for (a in this.tween = n, t) s = e.getAttribute(a) || "", o = this.add(e, "setAttribute", (s || 0) + "", t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a);
	},
	render: function(e, t) {
		for (var n = t._pt; n;) kn ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next;
	}
}, {
	name: "endArray",
	headless: 1,
	init: function(e, t) {
		for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
	}
}, ao("roundProps", ki), ao("modifiers"), ao("snap", Ai)) || no;
Ma.version = va.version = oo.version = "3.15.1", lr = 1, Wn() && ra(), ia.Power0, ia.Power1, ia.Power2, ia.Power3, ia.Power4, ia.Linear, ia.Quad, ia.Cubic, ia.Quart, ia.Quint, ia.Strong, ia.Elastic, ia.Back, ia.SteppedEase, ia.Bounce, ia.Sine, ia.Expo, ia.Circ;
// node_modules/gsap/CSSPlugin.js
var so, co, lo, uo, fo, po, mo, ho = function() {
	return typeof window < "u";
}, go = {}, _o = 180 / Math.PI, vo = Math.PI / 180, yo = Math.atan2, bo = 1e8, xo = /([A-Z])/g, So = /(left|right|width|margin|padding|x)/i, Co = /[\s,\(]\S/, wo = {
	autoAlpha: "opacity,visibility",
	scale: "scaleX,scaleY",
	alpha: "opacity"
}, To = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, Eo = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, Do = function(e, t) {
	return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, Oo = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, ko = function(e, t) {
	var n = t.s + t.c * e;
	t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t);
}, Ao = function(e, t) {
	return t.set(t.t, t.p, e ? t.e : t.b, t);
}, jo = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
}, Mo = function(e, t, n) {
	return e.style[t] = n;
}, No = function(e, t, n) {
	return e.style.setProperty(t, n);
}, Po = function(e, t, n) {
	return e._gsap[t] = n;
}, Fo = function(e, t, n) {
	return e._gsap.scaleX = e._gsap.scaleY = n;
}, Io = function(e, t, n, r, i) {
	var a = e._gsap;
	a.scaleX = a.scaleY = n, a.renderTransform(i, a);
}, q = function(e, t, n, r, i) {
	var a = e._gsap;
	a[t] = n, a.renderTransform(i, a);
}, J = "transform", Lo = J + "Origin", Ro = function e(t, n) {
	var r = this, i = this.target, a = i.style, o = i._gsap;
	if (t in go && a) {
		if (this.tfm = this.tfm || {}, t !== "transform") t = wo[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(e) {
			return r.tfm[e] = rs(i, e);
		}) : this.tfm[t] = o.x ? o[t] : rs(i, t), t === Lo && (this.tfm.zOrigin = o.zOrigin);
		else return wo.transform.split(",").forEach(function(t) {
			return e.call(r, t, n);
		});
		if (this.props.indexOf(J) >= 0) return;
		o.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(Lo, n, "")), t = J;
	}
	(a || n) && this.props.push(t, n, a[t]);
}, zo = function(e) {
	e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, Bo = function() {
	for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === "--" ? e[i] : e[i].replace(xo, "-$1").toLowerCase());
	if (this.tfm) {
		for (a in this.tfm) r[a] = this.tfm[a];
		r.svg && (r.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), i = mo(), i && i.isStart || n[J] || (zo(n), r.zOrigin && n[Lo] && (n[Lo] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
	}
}, Vo = function(e, t) {
	var n = {
		target: e,
		props: [],
		revert: Bo,
		save: Ro
	};
	return e._gsap || oo.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(e) {
		return n.save(e);
	}), n;
}, Ho, Uo = function(e, t) {
	var n = co.createElementNS ? co.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : co.createElement(e);
	return n && n.style ? n : co.createElement(e);
}, Wo = function e(t, n, r) {
	var i = getComputedStyle(t);
	return i[n] || i.getPropertyValue(n.replace(xo, "-$1").toLowerCase()) || i.getPropertyValue(n) || !r && e(t, Ko(n) || n, 1) || "";
}, Go = "O,Moz,ms,Ms,Webkit".split(","), Ko = function(e, t, n) {
	var r = (t || fo).style, i = 5;
	if (e in r && !n) return e;
	for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(Go[i] + e in r););
	return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? Go[i] : "") + e;
}, qo = function() {
	ho() && window.document && (so = window, co = so.document, lo = co.documentElement, fo = Uo("div") || { style: {} }, Uo("div"), J = Ko(J), Lo = J + "Origin", fo.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Ho = !!Ko("perspective"), mo = oo.core.reverting, uo = 1);
}, Jo = function(e) {
	var t = e.ownerSVGElement, n = Uo("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = e.cloneNode(!0), i;
	r.style.display = "block", n.appendChild(r), lo.appendChild(n);
	try {
		i = r.getBBox();
	} catch {}
	return n.removeChild(r), lo.removeChild(n), i;
}, Yo = function(e, t) {
	for (var n = t.length; n--;) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
}, Xo = function(e) {
	var t, n;
	try {
		t = e.getBBox();
	} catch {
		t = Jo(e), n = 1;
	}
	return t && (t.width || t.height) || n || (t = Jo(e)), t && !t.width && !t.x && !t.y ? {
		x: +Yo(e, [
			"x",
			"cx",
			"x1"
		]) || 0,
		y: +Yo(e, [
			"y",
			"cy",
			"y1"
		]) || 0,
		width: 0,
		height: 0
	} : t;
}, Zo = function(e) {
	return !(!e.getCTM || e.parentNode && !e.ownerSVGElement || !Xo(e));
}, Qo = function(e, t) {
	if (t) {
		var n = e.style, r;
		t in go && t !== Lo && (t = J), n.removeProperty ? (r = t.substr(0, 2), (r === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), n.removeProperty(r === "--" ? t : t.replace(xo, "-$1").toLowerCase())) : n.removeAttribute(t);
	}
}, $o = function(e, t, n, r, i, a) {
	var o = new Ka(e._pt, t, n, 0, 1, a ? jo : Ao);
	return e._pt = o, o.b = r, o.e = i, e._props.push(n), o;
}, es = {
	deg: 1,
	rad: 1,
	turn: 1
}, ts = {
	grid: 1,
	flex: 1
}, ns = function e(t, n, r, i) {
	var a = parseFloat(r) || 0, o = (r + "").trim().substr((a + "").length) || "px", s = fo.style, c = So.test(n), l = t.tagName.toLowerCase() === "svg", u = (l ? "client" : "offset") + (c ? "Width" : "Height"), d = 100, f = i === "px", p = i === "%", m, h, g, _;
	if (i === o || !a || es[i] || es[o]) return a;
	if (o !== "px" && !f && (a = e(t, n, r, "px")), _ = t.getCTM && Zo(t), (p || o === "%") && (go[n] || ~n.indexOf("adius"))) return m = _ ? t.getBBox()[c ? "width" : "height"] : t[u], jr(p ? a / m * d : a / 100 * m);
	if (s[c ? "width" : "height"] = d + (f ? o : i), h = i !== "rem" && ~n.indexOf("adius") || i === "em" && t.appendChild && !l ? t : t.parentNode, _ && (h = (t.ownerSVGElement || {}).parentNode), h && h !== co && h.appendChild || (h = co.body), g = h._gsap, g && p && g.width && c && g.time === na.time && !g.uncache) return jr(a / g.width * d);
	if (p && (n === "height" || n === "width")) {
		var v = t.style[n];
		t.style[n] = d + i, m = t[u], v ? t.style[n] = v : Qo(t, n);
	} else (p || o === "%") && !ts[Wo(h, "display")] && (s.position = Wo(t, "position")), h === t && (s.position = "static"), h.appendChild(fo), m = fo[u], h.removeChild(fo), s.position = "absolute";
	return c && p && (g = Or(h), g.time = na.time, g.width = h[u]), jr(f ? m * a / d : m && a ? d / m * a : 0);
}, rs = function(e, t, n, r) {
	var i;
	return uo || qo(), t in wo && t !== "transform" && (t = wo[t], ~t.indexOf(",") && (t = t.split(",")[0])), go[t] && t !== "transform" ? (i = hs(e, r), i = t === "transformOrigin" ? i.svg ? i.origin : gs(Wo(e, Lo)) + " " + i.zOrigin + "px" : i[t]) : (i = e.style[t], (!i || i === "auto" || r || ~(i + "").indexOf("calc(")) && (i = cs[t] && cs[t](e, t, n) || Wo(e, t) || kr(e, t) || +(t === "opacity"))), n && !~(i + "").trim().indexOf(" ") ? ns(e, t, i, n) + n : i;
}, is = function(e, t, n, r) {
	if (!n || n === "none") {
		var i = Ko(t, e, 1), a = i && Wo(e, i, 1);
		a && a !== n ? (t = i, n = a) : t === "borderColor" && (n = Wo(e, "borderTopColor"));
	}
	var o = new Ka(this._pt, e.style, t, 0, 1, Ba), s = 0, c = 0, l, u, d, f, p, m, h, g, _, v, y, b;
	if (o.b = n, o.e = r, n += "", r += "", r.substring(0, 6) === "var(--" && (r = Wo(e, r.substring(4, r.indexOf(")")))), r === "auto" && (m = e.style[t], e.style[t] = r, r = Wo(e, t) || r, m ? e.style[t] = m : Qo(e, t)), l = [n, r], ea(l), n = l[0], r = l[1], d = n.match(Qn) || [], b = r.match(Qn) || [], b.length) {
		for (; u = Qn.exec(r);) h = u[0], _ = r.substring(s, u.index), p ? p = (p + 1) % 5 : (_.substr(-5) === "rgba(" || _.substr(-5) === "hsla(") && (p = 1), h !== (m = d[c++] || "") && (f = parseFloat(m) || 0, y = m.substr((f + "").length), h.charAt(1) === "=" && (h = Nr(f, h) + y), g = parseFloat(h), v = h.substr((g + "").length), s = Qn.lastIndex - v.length, v || (v = v || En.units[t] || y, s === r.length && (r += v, o.e += v)), y !== v && (f = ns(e, t, m, v) || 0), o._pt = {
			_next: o._pt,
			p: _ || c === 1 ? _ : ",",
			s: f,
			c: g - f,
			m: p && p < 4 || t === "zIndex" ? Math.round : 0
		});
		o.c = s < r.length ? r.substring(s, r.length) : "";
	} else o.r = t === "display" && r === "none" ? jo : Ao;
	return er.test(r) && (o.e = 0), this._pt = o, o;
}, as = {
	top: "0%",
	bottom: "100%",
	left: "0%",
	right: "100%",
	center: "50%"
}, os = function(e) {
	var t = e.split(" "), n = t[0], r = t[1] || "50%";
	return (n === "top" || n === "bottom" || r === "left" || r === "right") && (e = n, n = r, r = e), t[0] = as[n] || n, t[1] = as[r] || r, t.join(" ");
}, ss = function(e, t) {
	if (t.tween && t.tween._time === t.tween._dur) {
		var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
		if (i === "all" || i === !0) r.cssText = "", s = 1;
		else for (i = i.split(","), c = i.length; --c > -1;) o = i[c], go[o] && (s = 1, o = o === "transformOrigin" ? Lo : J), Qo(n, o);
		s && (Qo(n, J), a && (a.svg && n.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", hs(n, 1), a.uncache = 1, zo(r)));
	}
}, cs = { clearProps: function(e, t, n, r, i) {
	if (i.data !== "isFromStart") {
		var a = e._pt = new Ka(e._pt, t, n, 0, 0, ss);
		return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1;
	}
} }, ls = [
	1,
	0,
	0,
	1,
	0,
	0
], us = {}, ds = function(e) {
	return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, fs = function(e) {
	var t = Wo(e, J);
	return ds(t) ? ls : t.substr(7).match(Zn).map(jr);
}, ps = function(e, t) {
	var n = e._gsap || Or(e), r = e.style, i = fs(e), a, o, s, c;
	return n.svg && e.getAttribute("transform") ? (s = e.transform.baseVal.consolidate().matrix, i = [
		s.a,
		s.b,
		s.c,
		s.d,
		s.e,
		s.f
	], i.join(",") === "1,0,0,1,0,0" ? ls : i) : (i === ls && !e.offsetParent && e !== lo && !n.svg && (s = r.display, r.display = "block", a = e.parentNode, a && (e.offsetParent || e.getBoundingClientRect().width) || (c = 1, o = e.nextElementSibling, lo.appendChild(e)), i = fs(e), s ? r.display = s : Qo(e, "display"), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : lo.removeChild(e))), t && i.length > 6 ? [
		i[0],
		i[1],
		i[4],
		i[5],
		i[12],
		i[13]
	] : i);
}, ms = function(e, t, n, r, i, a) {
	var o = e._gsap, s = i || ps(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(" "), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
	n ? s !== ls && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = Xo(e), y = x.x + (~v[0].indexOf("%") ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf("%") ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[Lo] = "0px 0px", a && ($o(a, o, "xOrigin", c, y), $o(a, o, "yOrigin", l, b), $o(a, o, "xOffset", u, o.xOffset), $o(a, o, "yOffset", d, o.yOffset)), e.setAttribute("data-svg-origin", y + " " + b);
}, hs = function(e, t) {
	var n = e._gsap || new ga(e);
	if ("x" in n && !t && !n.uncache) return n;
	var r = e.style, i = n.scaleX < 0, a = "px", o = "deg", s = getComputedStyle(e), c = Wo(e, Lo) || "0", l = u = d = m = h = g = _ = v = y = 0, u, d, f = p = 1, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, ee, F, te, ne, re, ie;
	return n.svg = !!(e.getCTM && Zo(e)), s.translate && ((s.translate !== "none" || s.scale !== "none" || s.rotate !== "none") && (r[J] = (s.translate === "none" ? "" : "translate3d(" + (s.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") ") + (s.rotate === "none" ? "" : "rotate(" + s.rotate + ") ") + (s.scale === "none" ? "" : "scale(" + s.scale.split(" ").join(",") + ") ") + (s[J] === "none" ? "" : s[J])), r.scale = r.rotate = r.translate = "none"), S = ps(e, n.svg), n.svg && (n.uncache ? (N = e.getBBox(), c = n.xOrigin - N.x + "px " + (n.yOrigin - N.y) + "px", M = "") : M = !t && e.getAttribute("data-svg-origin"), ms(e, M || c, !!M || n.originIsAbsolute, n.smooth !== !1, S)), b = n.xOrigin || 0, x = n.yOrigin || 0, S !== ls && (E = S[0], D = S[1], O = S[2], k = S[3], l = A = S[4], u = j = S[5], S.length === 6 ? (f = Math.sqrt(E * E + D * D), p = Math.sqrt(k * k + O * O), m = E || D ? yo(D, E) * _o : 0, _ = O || k ? yo(O, k) * _o + m : 0, _ && (p *= Math.abs(Math.cos(_ * vo))), n.svg && (l -= b - (b * E + x * O), u -= x - (b * D + x * k))) : (ie = S[6], ne = S[7], ee = S[8], F = S[9], te = S[10], re = S[11], l = S[12], u = S[13], d = S[14], C = yo(ie, te), h = C * _o, C && (w = Math.cos(-C), T = Math.sin(-C), M = A * w + ee * T, N = j * w + F * T, P = ie * w + te * T, ee = A * -T + ee * w, F = j * -T + F * w, te = ie * -T + te * w, re = ne * -T + re * w, A = M, j = N, ie = P), C = yo(-O, te), g = C * _o, C && (w = Math.cos(-C), T = Math.sin(-C), M = E * w - ee * T, N = D * w - F * T, P = O * w - te * T, re = k * T + re * w, E = M, D = N, O = P), C = yo(D, E), m = C * _o, C && (w = Math.cos(C), T = Math.sin(C), M = E * w + D * T, N = A * w + j * T, D = D * w - E * T, j = j * w - A * T, E = M, A = N), h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0, g = 180 - g), f = jr(Math.sqrt(E * E + D * D + O * O)), p = jr(Math.sqrt(j * j + ie * ie)), C = yo(A, j), _ = Math.abs(C) > 2e-4 ? C * _o : 0, y = re ? 1 / (re < 0 ? -re : re) : 0), n.svg && (M = e.getAttribute("transform"), n.forceCSS = e.setAttribute("transform", "") || !ds(Wo(e, J)), M && e.setAttribute("transform", M))), Math.abs(_) > 90 && Math.abs(_) < 270 && (i ? (f *= -1, _ += m <= 0 ? 180 : -180, m += m <= 0 ? 180 : -180) : (p *= -1, _ += _ <= 0 ? 180 : -180)), t ||= n.uncache, n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a, n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a, n.z = d + a, n.scaleX = jr(f), n.scaleY = jr(p), n.rotation = jr(m) + o, n.rotationX = jr(h) + o, n.rotationY = jr(g) + o, n.skewX = _ + o, n.skewY = v + o, n.transformPerspective = y + a, (n.zOrigin = parseFloat(c.split(" ")[2]) || !t && n.zOrigin || 0) && (r[Lo] = gs(c)), n.xOffset = n.yOffset = 0, n.force3D = En.force3D, n.renderTransform = n.svg ? Cs : Ho ? Ss : vs, n.uncache = 0, n;
}, gs = function(e) {
	return (e = e.split(" "))[0] + " " + e[1];
}, _s = function(e, t, n) {
	var r = bi(t);
	return jr(parseFloat(t) + parseFloat(ns(e, "x", n + "px", r))) + r;
}, vs = function(e, t) {
	t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, Ss(e, t);
}, ys = "0deg", bs = "0px", xs = ") ", Ss = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.z, c = n.rotation, l = n.rotationY, u = n.rotationX, d = n.skewX, f = n.skewY, p = n.scaleX, m = n.scaleY, h = n.transformPerspective, g = n.force3D, _ = n.target, v = n.zOrigin, y = "", b = g === "auto" && e && e !== 1 || g === !0;
	if (v && (u !== ys || l !== ys)) {
		var x = parseFloat(l) * vo, S = Math.sin(x), C = Math.cos(x), w;
		x = parseFloat(u) * vo, w = Math.cos(x), a = _s(_, a, S * w * -v), o = _s(_, o, -Math.sin(x) * -v), s = _s(_, s, C * w * -v + v);
	}
	h !== bs && (y += "perspective(" + h + xs), (r || i) && (y += "translate(" + r + "%, " + i + "%) "), (b || a !== bs || o !== bs || s !== bs) && (y += s !== bs || b ? "translate3d(" + a + ", " + o + ", " + s + ") " : "translate(" + a + ", " + o + xs), c !== ys && (y += "rotate(" + c + xs), l !== ys && (y += "rotateY(" + l + xs), u !== ys && (y += "rotateX(" + u + xs), (d !== ys || f !== ys) && (y += "skew(" + d + ", " + f + xs), (p !== 1 || m !== 1) && (y += "scale(" + p + ", " + m + xs), _.style[J] = y || "translate(0, 0)";
}, Cs = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
	s = parseFloat(s), c = parseFloat(c), l = parseFloat(l), l && (l = parseFloat(l), c += l, s += l), s || c ? (s *= vo, c *= vo, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= vo, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = jr(b), x = jr(x), S = jr(S), C = jr(C)) : (b = u, C = d, x = S = 0), (v && !~(a + "").indexOf("px") || y && !~(o + "").indexOf("px")) && (v = ns(f, "x", a, "px"), y = ns(f, "y", o, "px")), (p || m || h || g) && (v = jr(v + p - (p * b + m * S) + h), y = jr(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = jr(v + r / 100 * w.width), y = jr(y + i / 100 * w.height)), w = "matrix(" + b + "," + x + "," + S + "," + C + "," + v + "," + y + ")", f.setAttribute("transform", w), _ && (f.style[J] = w);
}, ws = function(e, t, n, r, i) {
	var a = 360, o = Rn(i), s = parseFloat(i) * (o && ~i.indexOf("rad") ? _o : 1) - r, c = r + s + "deg", l, u;
	return o && (l = i.split("_")[1], l === "short" && (s %= a, s !== s % (a / 2) && (s += s < 0 ? a : -a)), l === "cw" && s < 0 ? s = (s + a * bo) % a - ~~(s / a) * a : l === "ccw" && s > 0 && (s = (s - a * bo) % a - ~~(s / a) * a)), e._pt = u = new Ka(e._pt, t, n, r, s, Eo), u.e = c, u.u = "deg", e._props.push(n), u;
}, Ts = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, Es = function(e, t, n) {
	var r = Ts({}, n._gsap), i = "perspective,force3D,transformOrigin,svgOrigin", a = n.style, o, s, c, l, u, d, f, p;
	for (s in r.svg ? (c = n.getAttribute("transform"), n.setAttribute("transform", ""), a[J] = t, o = hs(n, 1), Qo(n, J), n.setAttribute("transform", c)) : (c = getComputedStyle(n)[J], a[J] = t, o = hs(n, 1), a[J] = c), go) c = r[s], l = o[s], c !== l && i.indexOf(s) < 0 && (f = bi(c), p = bi(l), u = f === p ? parseFloat(c) : ns(n, s, c, p), d = parseFloat(l), e._pt = new Ka(e._pt, o, s, u, d - u, To), e._pt.u = p || 0, e._props.push(s));
	Ts(o, r);
};
Ar("padding,margin,Width,Radius", function(e, t) {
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
	cs[t > 1 ? "border" + e : e] = function(e, t, n, r, i) {
		var a, s;
		if (arguments.length < 4) return a = o.map(function(t) {
			return rs(e, t, n);
		}), s = a.join(" "), s.split(a[0]).length === 5 ? a[0] : s;
		a = (r + "").split(" "), s = {}, o.forEach(function(e, t) {
			return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0];
		}), e.init(t, s, i);
	};
});
var Ds = {
	name: "css",
	register: qo,
	targetTest: function(e) {
		return e.style && e.nodeType;
	},
	init: function(e, t, n, r, i) {
		var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
		for (m in uo || qo(), this.styles = this.styles || Vo(e), C = this.styles.props, this.tween = n, t) if (m !== "autoRound" && (l = t[m], !(Sr[m] && Sa(m, t, n, r, e, i)))) {
			if (f = typeof l, p = cs[m], f === "function" && (l = l.call(n, r, e, i), f = typeof l), f === "string" && ~l.indexOf("random(") && (l = Ri(l)), p) p(this, e, m, l, n) && (S = 1);
			else if (m.substr(0, 2) === "--") c = (getComputedStyle(e).getPropertyValue(m) + "").trim(), l += "", K.lastIndex = 0, K.test(c) || (h = bi(c), g = bi(l), g ? h !== g && (c = ns(e, m, c, g) + g) : h && (l += h)), this.add(o, "setProperty", c, l, r, i, 0, 0, m), a.push(m), C.push(m, 0, o[m]);
			else if (f !== "undefined") {
				if (s && m in s ? (c = typeof s[m] == "function" ? s[m].call(n, r, e, i) : s[m], Rn(c) && ~c.indexOf("random(") && (c = Ri(c)), bi(c + "") || c === "auto" || (c += En.units[m] || bi(rs(e, m)) || ""), (c + "").charAt(1) === "=" && (c = rs(e, m))) : c = rs(e, m), d = parseFloat(c), _ = f === "string" && l.charAt(1) === "=" && l.substr(0, 2), _ && (l = l.substr(2)), u = parseFloat(l), m in wo && (m === "autoAlpha" && (d === 1 && rs(e, "visibility") === "hidden" && u && (d = 0), C.push("visibility", 0, o.visibility), $o(this, o, "visibility", d ? "inherit" : "hidden", u ? "inherit" : "hidden", !u)), m !== "scale" && m !== "transform" && (m = wo[m], ~m.indexOf(",") && (m = m.split(",")[0]))), v = m in go, v) {
					if (this.styles.save(m), w = l, f === "string" && l.substring(0, 6) === "var(--") {
						if (l = Wo(e, l.substring(4, l.indexOf(")"))), l.substring(0, 5) === "calc(") {
							var T = e.style.perspective;
							e.style.perspective = l, l = Wo(e, "perspective"), T ? e.style.perspective = T : Qo(e, "perspective");
						}
						u = parseFloat(l);
					}
					if (y || (b = e._gsap, b.renderTransform && !t.parseTransform || hs(e, t.parseTransform), x = t.smoothOrigin !== !1 && b.smooth, y = this._pt = new Ka(this._pt, o, J, 0, 1, b.renderTransform, b, 0, -1), y.dep = 1), m === "scale") this._pt = new Ka(this._pt, b, "scaleY", b.scaleY, (_ ? Nr(b.scaleY, _ + u) : u) - b.scaleY || 0, To), this._pt.u = 0, a.push("scaleY", m), m += "X";
					else if (m === "transformOrigin") {
						C.push(Lo, 0, o[Lo]), l = os(l), b.svg ? ms(e, l, 0, x, 0, this) : (g = parseFloat(l.split(" ")[2]) || 0, g !== b.zOrigin && $o(this, b, "zOrigin", b.zOrigin, g), $o(this, o, m, gs(c), gs(l)));
						continue;
					} else if (m === "svgOrigin") {
						ms(e, l, 1, x, 0, this);
						continue;
					} else if (m in us) {
						ws(this, b, m, d, _ ? Nr(d, _ + l) : l);
						continue;
					} else if (m === "smoothOrigin") {
						$o(this, b, "smooth", b.smooth, l);
						continue;
					} else if (m === "force3D") {
						b[m] = l;
						continue;
					} else if (m === "transform") {
						Es(this, l, e);
						continue;
					}
				} else m in o || (m = Ko(m) || m);
				if (v || (u || u === 0) && (d || d === 0) && !Co.test(l) && m in o) h = (c + "").substr((d + "").length), u ||= 0, g = bi(l) || (m in En.units ? En.units[m] : h), h !== g && (d = ns(e, m, c, g)), this._pt = new Ka(this._pt, v ? b : o, m, d, (_ ? Nr(d, _ + u) : u) - d, !v && (g === "px" || m === "zIndex") && t.autoRound !== !1 ? ko : To), this._pt.u = g || 0, v && w !== l ? (this._pt.b = c, this._pt.e = w, this._pt.r = Oo) : h !== g && g !== "%" && (this._pt.b = c, this._pt.r = Do);
				else if (m in o) is.call(this, e, m, c, _ ? _ + l : l);
				else if (m in e) this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
				else if (m !== "parseTransform") {
					dr(m, l);
					continue;
				}
				v || (m in o ? C.push(m, 0, o[m]) : typeof e[m] == "function" ? C.push(m, 2, e[m]()) : C.push(m, 1, c || e[m])), a.push(m);
			}
		}
		S && Ga(this);
	},
	render: function(e, t) {
		if (t.tween._time || !mo()) for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
		else t.styles.revert();
	},
	get: rs,
	aliases: wo,
	getSetter: function(e, t, n) {
		var r = wo[t];
		return r && r.indexOf(",") < 0 && (t = r), t in go && t !== Lo && (e._gsap.x || rs(e, "x")) ? n && po === n ? t === "scale" ? Fo : Po : (po = n || {}) && (t === "scale" ? Io : q) : e.style && !Vn(e.style[t]) ? Mo : ~t.indexOf("-") ? No : La(e, t);
	},
	core: {
		_removeProperty: Qo,
		_getMatrix: ps
	}
};
oo.utils.checkPrefix = Ko, oo.core.getStyleSaver = Vo, (function(e, t, n, r) {
	var i = Ar(e + "," + t + "," + n, function(e) {
		go[e] = 1;
	});
	Ar(t, function(e) {
		En.units[e] = "deg", us[e] = 1;
	}), wo[i[13]] = e + "," + t, Ar(r, function(e) {
		var t = e.split(":");
		wo[t[1]] = i[t[0]];
	});
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"), Ar("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(e) {
	En.units[e] = "px";
}), oo.registerPlugin(Ds);
// node_modules/gsap/index.js
var Y = oo.registerPlugin(Ds) || oo;
Y.core.Tween;
// node_modules/gsap/Observer.js
function Os(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function ks(e, t, n) {
	return t && Os(e.prototype, t), n && Os(e, n), e;
}
var As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs, zs, Bs, Vs, Hs, Us = function() {
	return As || typeof window < "u" && (As = window.gsap) && As.registerPlugin && As;
}, Ws = 1, Gs = [], X = [], Ks = [], qs = Date.now, Js = function(e, t) {
	return t;
}, Ys = function() {
	var e = Rs.core, t = e.bridge || {}, n = e._scrollers, r = e._proxies;
	n.push.apply(n, X), r.push.apply(r, Ks), X = n, Ks = r, Js = function(e, n) {
		return t[e](n);
	};
}, Xs = function(e, t) {
	return ~Ks.indexOf(e) && Ks[Ks.indexOf(e) + 1][t];
}, Zs = function(e) {
	return !!~zs.indexOf(e);
}, Qs = function(e, t, n, r, i) {
	return e.addEventListener(t, n, {
		passive: r !== !1,
		capture: !!i
	});
}, $s = function(e, t, n, r) {
	return e.removeEventListener(t, n, !!r);
}, ec = "scrollLeft", tc = "scrollTop", nc = function() {
	return Bs && Bs.isPressed || X.cache++;
}, rc = function(e, t) {
	var n = function n(r) {
		if (r || r === 0) {
			Ws && Ms.history.scrollRestoration !== "manual" && (Ms.history.scrollRestoration = "manual");
			var i = Bs && Bs.isPressed;
			r = n.v = Math.round(r) || (Bs && Bs.iOS ? 1 : 0), e(r), n.cacheID = X.cache, i && Js("ss", r);
		} else (t || X.cache !== n.cacheID || Js("ref")) && (n.cacheID = X.cache, n.v = e());
		return n.v + n.offset;
	};
	return n.offset = 0, e && n;
}, ic = {
	s: ec,
	p: "left",
	p2: "Left",
	os: "right",
	os2: "Right",
	d: "width",
	d2: "Width",
	a: "x",
	sc: rc(function(e) {
		return arguments.length ? Ms.scrollTo(e, ac.sc()) : Ms.pageXOffset || Ns[ec] || Ps[ec] || Fs[ec] || 0;
	})
}, ac = {
	s: tc,
	p: "top",
	p2: "Top",
	os: "bottom",
	os2: "Bottom",
	d: "height",
	d2: "Height",
	a: "y",
	op: ic,
	sc: rc(function(e) {
		return arguments.length ? Ms.scrollTo(ic.sc(), e) : Ms.pageYOffset || Ns[tc] || Ps[tc] || Fs[tc] || 0;
	})
}, oc = function(e, t) {
	return (t && t._ctx && t._ctx.selector || As.utils.toArray)(e)[0] || (typeof e == "string" && As.config().nullTargetWarn !== !1 ? console.warn("Element not found:", e) : null);
}, sc = function(e, t) {
	for (var n = t.length; n--;) if (t[n] === e || t[n].contains(e)) return !0;
	return !1;
}, cc = function(e, t) {
	var n = t.s, r = t.sc;
	Zs(e) && (e = Ns.scrollingElement || Ps);
	var i = X.indexOf(e), a = r === ac.sc ? 1 : 2;
	!~i && (i = X.push(e) - 1), X[i + a] || Qs(e, "scroll", nc);
	var o = X[i + a], s = o || (X[i + a] = rc(Xs(e, n), !0) || (Zs(e) ? r : rc(function(t) {
		return arguments.length ? e[n] = t : e[n];
	})));
	return s.target = e, o || (s.smooth = As.getProperty(e, "scrollBehavior") === "smooth"), s;
}, lc = function(e, t, n) {
	var r = e, i = e, a = qs(), o = a, s = t || 50, c = Math.max(500, s * 3), l = function(e, t) {
		var c = qs();
		t || c - a > s ? (i = r, r = e, o = a, a = c) : n ? r += e : r = i + (e - i) / (c - o) * (a - o);
	};
	return {
		update: l,
		reset: function() {
			i = r = n ? 0 : r, o = a = 0;
		},
		getVelocity: function(e) {
			var t = o, s = i, u = qs();
			return (e || e === 0) && e !== r && l(e), a === o || u - o > c ? 0 : (r + (n ? s : -s)) / ((n ? u : a) - t) * 1e3;
		}
	};
}, uc = function(e, t) {
	return t && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e;
}, dc = function(e) {
	var t = Math.max.apply(Math, e), n = Math.min.apply(Math, e);
	return Math.abs(t) >= Math.abs(n) ? t : n;
}, fc = function() {
	Rs = As.core.globals().ScrollTrigger, Rs && Rs.core && Ys();
}, pc = function(e) {
	return As = e || Us(), !js && As && typeof document < "u" && document.body && (Ms = window, Ns = document, Ps = Ns.documentElement, Fs = Ns.body, zs = [
		Ms,
		Ns,
		Ps,
		Fs
	], As.utils.clamp, Hs = As.core.context || function() {}, Ls = "onpointerenter" in Fs ? "pointer" : "mouse", Is = mc.isTouch = Ms.matchMedia && Ms.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Ms || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Vs = mc.eventTypes = ("ontouchstart" in Ps ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in Ps ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
		return Ws = 0;
	}, 500), js = 1), Rs || fc(), js;
};
ic.op = ac, X.cache = 0;
var mc = /*#__PURE__*/ function() {
	function e(e) {
		this.init(e);
	}
	var t = e.prototype;
	return t.init = function(e) {
		js || pc(As) || console.warn("Please gsap.registerPlugin(Observer)"), Rs || fc();
		var t = e.tolerance, n = e.dragMinimum, r = e.type, i = e.target, a = e.lineHeight, o = e.debounce, s = e.preventDefault, c = e.onStop, l = e.onStopDelay, u = e.ignore, d = e.wheelSpeed, f = e.event, p = e.onDragStart, m = e.onDragEnd, h = e.onDrag, g = e.onPress, _ = e.onRelease, v = e.onRight, y = e.onLeft, b = e.onUp, x = e.onDown, S = e.onChangeX, C = e.onChangeY, w = e.onChange, T = e.onToggleX, E = e.onToggleY, D = e.onHover, O = e.onHoverEnd, k = e.onMove, A = e.ignoreCheck, j = e.isNormalizer, M = e.onGestureStart, N = e.onGestureEnd, P = e.onWheel, ee = e.onEnable, F = e.onDisable, te = e.onClick, ne = e.scrollSpeed, re = e.capture, ie = e.allowClicks, I = e.lockAxis, ae = e.onLockAxis;
		this.target = i = oc(i) || Ps, this.vars = e, u &&= As.utils.toArray(u), t ||= 1e-9, n ||= 0, d ||= 1, ne ||= 1, r ||= "wheel,touch,pointer", o = o !== !1, a ||= parseFloat(Ms.getComputedStyle(Fs).lineHeight) || 22;
		var oe, se, ce, le, L, ue, de, R = this, z = 0, B = 0, fe = e.passive || !s && e.passive !== !1, pe = cc(i, ic), me = cc(i, ac), he = pe(), ge = me(), _e = ~r.indexOf("touch") && !~r.indexOf("pointer") && Vs[0] === "pointerdown", ve = Zs(i), V = i.ownerDocument || Ns, ye = [
			0,
			0,
			0
		], be = [
			0,
			0,
			0
		], xe = 0, Se = function() {
			return xe = qs();
		}, Ce = function(e, t) {
			return (R.event = e) && u && sc(e.target, u) || t && _e && e.pointerType !== "touch" || A && A(e, t);
		}, we = function() {
			R._vx.reset(), R._vy.reset(), se.pause(), c && c(R);
		}, Te = function() {
			var e = R.deltaX = dc(ye), n = R.deltaY = dc(be), r = Math.abs(e) >= t, i = Math.abs(n) >= t;
			w && (r || i) && w(R, e, n, ye, be), r && (v && R.deltaX > 0 && v(R), y && R.deltaX < 0 && y(R), S && S(R), T && R.deltaX < 0 != z < 0 && T(R), z = R.deltaX, ye[0] = ye[1] = ye[2] = 0), i && (x && R.deltaY > 0 && x(R), b && R.deltaY < 0 && b(R), C && C(R), E && R.deltaY < 0 != B < 0 && E(R), B = R.deltaY, be[0] = be[1] = be[2] = 0), (le || ce) && (k && k(R), ce &&= (p && ce === 1 && p(R), h && h(R), 0), le = !1), ue && !(ue = !1) && ae && ae(R), L &&= (P(R), !1), oe = 0;
		}, Ee = function(e, t, n) {
			ye[n] += e, be[n] += t, R._vx.update(e), R._vy.update(t), o ? oe ||= requestAnimationFrame(Te) : Te();
		}, De = function(e, t) {
			I && !de && (R.axis = de = Math.abs(e) > Math.abs(t) ? "x" : "y", ue = !0), de !== "y" && (ye[2] += e, R._vx.update(e, !0)), de !== "x" && (be[2] += t, R._vy.update(t, !0)), o ? oe ||= requestAnimationFrame(Te) : Te();
		}, Oe = function(e) {
			if (!Ce(e, 1)) {
				e = uc(e, s);
				var t = e.clientX, r = e.clientY, i = t - R.x, a = r - R.y, o = R.isDragging;
				R.x = t, R.y = r, (o || (i || a) && (Math.abs(R.startX - t) >= n || Math.abs(R.startY - r) >= n)) && (ce ||= o ? 2 : 1, o || (R.isDragging = !0), De(i, a));
			}
		}, ke = R.onPress = function(e) {
			Ce(e, 1) || e && e.button || (R.axis = de = null, se.pause(), R.isPressed = !0, e = uc(e), z = B = 0, R.startX = R.x = e.clientX, R.startY = R.y = e.clientY, R._vx.reset(), R._vy.reset(), Qs(j ? i : V, Vs[1], Oe, fe, !0), R.deltaX = R.deltaY = 0, g && g(R));
		}, Ae = R.onRelease = function(e) {
			if (!Ce(e, 1)) {
				$s(j ? i : V, Vs[1], Oe, !0);
				var t = !isNaN(R.y - R.startY), n = R.isDragging, r = n && (Math.abs(R.x - R.startX) > 3 || Math.abs(R.y - R.startY) > 3), a = uc(e);
				!r && t && (R._vx.reset(), R._vy.reset(), s && ie && As.delayedCall(.08, function() {
					if (qs() - xe > 300 && !e.defaultPrevented) {
						if (e.target.click) e.target.click();
						else if (V.createEvent) {
							var t = V.createEvent("MouseEvents");
							t.initMouseEvent("click", !0, !0, Ms, 1, a.screenX, a.screenY, a.clientX, a.clientY, !1, !1, !1, !1, 0, null), e.target.dispatchEvent(t);
						}
					}
				})), R.isDragging = R.isGesturing = R.isPressed = !1, c && n && !j && se.restart(!0), ce && Te(), m && n && m(R), _ && _(R, r);
			}
		}, je = function(e) {
			return e.touches && e.touches.length > 1 && (R.isGesturing = !0) && M(e, R.isDragging);
		}, Me = function() {
			return (R.isGesturing = !1) || N(R);
		}, Ne = function(e) {
			if (!Ce(e)) {
				var t = pe(), n = me();
				Ee((t - he) * ne, (n - ge) * ne, 1), he = t, ge = n, c && se.restart(!0);
			}
		}, Pe = function(e) {
			if (!Ce(e)) {
				e = uc(e, s), P && (L = !0);
				var t = (e.deltaMode === 1 ? a : e.deltaMode === 2 ? Ms.innerHeight : 1) * d;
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
			return Ce(e) || uc(e, s) && te(R);
		};
		se = R._dc = As.delayedCall(l || .25, we).pause(), R.deltaX = R.deltaY = 0, R._vx = lc(0, 50, !0), R._vy = lc(0, 50, !0), R.scrollX = pe, R.scrollY = me, R.isDragging = R.isGesturing = R.isPressed = !1, Hs(this), R.enable = function(e) {
			return R.isEnabled || (Qs(ve ? V : i, "scroll", nc), r.indexOf("scroll") >= 0 && Qs(ve ? V : i, "scroll", Ne, fe, re), r.indexOf("wheel") >= 0 && Qs(i, "wheel", Pe, fe, re), (r.indexOf("touch") >= 0 && Is || r.indexOf("pointer") >= 0) && (Qs(i, Vs[0], ke, fe, re), Qs(V, Vs[2], Ae), Qs(V, Vs[3], Ae), ie && Qs(i, "click", Se, !0, !0), te && Qs(i, "click", Re), M && Qs(V, "gesturestart", je), N && Qs(V, "gestureend", Me), D && Qs(i, Ls + "enter", Ie), O && Qs(i, Ls + "leave", Le), k && Qs(i, Ls + "move", Fe)), R.isEnabled = !0, R.isDragging = R.isGesturing = R.isPressed = le = ce = !1, R._vx.reset(), R._vy.reset(), he = pe(), ge = me(), e && e.type && ke(e), ee && ee(R)), R;
		}, R.disable = function() {
			R.isEnabled && (Gs.filter(function(e) {
				return e !== R && Zs(e.target);
			}).length || $s(ve ? V : i, "scroll", nc), R.isPressed && (R._vx.reset(), R._vy.reset(), $s(j ? i : V, Vs[1], Oe, !0)), $s(ve ? V : i, "scroll", Ne, re), $s(i, "wheel", Pe, re), $s(i, Vs[0], ke, re), $s(V, Vs[2], Ae), $s(V, Vs[3], Ae), $s(i, "click", Se, !0), $s(i, "click", Re), $s(V, "gesturestart", je), $s(V, "gestureend", Me), $s(i, Ls + "enter", Ie), $s(i, Ls + "leave", Le), $s(i, Ls + "move", Fe), R.isEnabled = R.isPressed = R.isDragging = !1, F && F(R));
		}, R.kill = R.revert = function() {
			R.disable();
			var e = Gs.indexOf(R);
			e >= 0 && Gs.splice(e, 1), Bs === R && (Bs = 0);
		}, Gs.push(R), j && Zs(i) && (Bs = R), R.enable(f);
	}, ks(e, [{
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
mc.version = "3.15.1", mc.create = function(e) {
	return new mc(e);
}, mc.register = pc, mc.getAll = function() {
	return Gs.slice();
}, mc.getById = function(e) {
	return Gs.filter(function(t) {
		return t.vars.id === e;
	})[0];
}, Us() && As.registerPlugin(mc);
// node_modules/gsap/ScrollTrigger.js
var Z, hc, gc, _c, vc, yc, bc, xc, Sc, Cc, wc, Tc, Ec, Dc, Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, Ic, Lc, Rc, zc, Bc, Vc, Hc, Uc, Wc, Gc, Kc, qc, Jc = 1, Yc = Date.now, Xc = Yc(), Zc = 0, Qc = 0, $c = function(e, t, n) {
	var r = hl(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
	return n["_" + t + "Clamp"] = r, r ? e.substr(6, e.length - 7) : e;
}, el = function(e, t) {
	return t && (!hl(e) || e.substr(0, 6) !== "clamp(") ? "clamp(" + e + ")" : e;
}, tl = function e() {
	return Qc && requestAnimationFrame(e);
}, nl = function() {
	return Dc = 1;
}, rl = function() {
	return Dc = 0;
}, il = function(e) {
	return e;
}, al = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, ol = function() {
	return typeof window < "u";
}, sl = function() {
	return Z || ol() && (Z = window.gsap) && Z.registerPlugin && Z;
}, cl = function(e) {
	return !!~bc.indexOf(e);
}, ll = function(e) {
	return (e === "Height" ? Wc : gc["inner" + e]) || vc["client" + e] || yc["client" + e];
}, ul = function(e) {
	return Xs(e, "getBoundingClientRect") || (cl(e) ? function() {
		return Iu.width = gc.innerWidth, Iu.height = Wc, Iu;
	} : function() {
		return Bl(e);
	});
}, dl = function(e, t, n) {
	var r = n.d, i = n.d2, a = n.a;
	return (a = Xs(e, "getBoundingClientRect")) ? function() {
		return a()[r];
	} : function() {
		return (t ? ll(i) : e["client" + i]) || 0;
	};
}, fl = function(e, t) {
	return !t || ~Ks.indexOf(e) ? ul(e) : function() {
		return Iu;
	};
}, pl = function(e, t) {
	var n = t.s, r = t.d2, i = t.d, a = t.a;
	return Math.max(0, (n = "scroll" + r) && (a = Xs(e, n)) ? a() - ul(e)()[i] : cl(e) ? (vc[n] || yc[n]) - ll(r) : e[n] - e["offset" + r]);
}, ml = function(e, t) {
	for (var n = 0; n < Mc.length; n += 3) (!t || ~t.indexOf(Mc[n + 1])) && e(Mc[n], Mc[n + 1], Mc[n + 2]);
}, hl = function(e) {
	return typeof e == "string";
}, gl = function(e) {
	return typeof e == "function";
}, _l = function(e) {
	return typeof e == "number";
}, vl = function(e) {
	return typeof e == "object";
}, yl = function(e, t, n) {
	return e && e.progress(+!t) && n && e.pause();
}, bl = function(e, t, n) {
	if (e.enabled) {
		var r = e._ctx ? e._ctx.add(function() {
			return t(e, n);
		}) : t(e, n);
		r && r.totalTime && (e.callbackAnimation = r);
	}
}, xl = Math.abs, Sl = "left", Cl = "top", wl = "right", Tl = "bottom", El = "width", Dl = "height", Ol = "Right", kl = "Left", Al = "Top", jl = "Bottom", Ml = "padding", Nl = "margin", Pl = "Width", Fl = "Height", Il = "px", Ll = function(e) {
	return gc.getComputedStyle(e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e);
}, Rl = function(e) {
	var t = Ll(e).position;
	e.style.position = t === "absolute" || t === "fixed" ? t : "relative";
}, zl = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, Bl = function(e, t) {
	var n = t && Ll(e)[Oc] !== "matrix(1, 0, 0, 1, 0, 0)" && Z.to(e, {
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
}, Vl = function(e, t) {
	var n = t.d2;
	return e["offset" + n] || e["client" + n] || 0;
}, Hl = function(e) {
	var t = [], n = e.labels, r = e.duration(), i;
	for (i in n) t.push(n[i] / r);
	return t;
}, Ul = function(e) {
	return function(t) {
		return Z.utils.snap(Hl(e), t);
	};
}, Wl = function(e) {
	var t = Z.utils.snap(e), n = Array.isArray(e) && e.slice(0).sort(function(e, t) {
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
}, Gl = function(e) {
	return function(t, n) {
		return Wl(Hl(e))(t, n.direction);
	};
}, Kl = function(e, t, n, r) {
	return n.split(",").forEach(function(n) {
		return e(t, n, r);
	});
}, ql = function(e, t, n, r, i) {
	return e.addEventListener(t, n, {
		passive: !r,
		capture: !!i
	});
}, Jl = function(e, t, n, r) {
	return e.removeEventListener(t, n, !!r);
}, Yl = function(e, t, n) {
	n &&= n.wheelHandler, n && (e(t, "wheel", n), e(t, "touchmove", n));
}, Xl = {
	startColor: "green",
	endColor: "red",
	indent: 0,
	fontSize: "16px",
	fontWeight: "normal"
}, Zl = {
	toggleActions: "play",
	anticipatePin: 0
}, Ql = {
	top: 0,
	left: 0,
	center: .5,
	bottom: 1,
	right: 1
}, $l = function(e, t) {
	if (hl(e)) {
		var n = e.indexOf("="), r = ~n ? +(e.charAt(n - 1) + 1) * parseFloat(e.substr(n + 1)) : 0;
		~n && (e.indexOf("%") > n && (r *= t / 100), e = e.substr(0, n - 1)), e = r + (e in Ql ? Ql[e] * t : ~e.indexOf("%") ? parseFloat(e) * t / 100 : parseFloat(e) || 0);
	}
	return e;
}, eu = function(e, t, n, r, i, a, o, s) {
	var c = i.startColor, l = i.endColor, u = i.fontSize, d = i.indent, f = i.fontWeight, p = _c.createElement("div"), m = cl(n) || Xs(n, "pinType") === "fixed", h = e.indexOf("scroller") !== -1, g = m ? yc : n.tagName === "IFRAME" ? n.contentDocument.body : n, _ = e.indexOf("start") !== -1, v = _ ? c : l, y = "border-color:" + v + ";font-size:" + u + ";color:" + v + ";font-weight:" + f + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
	return y += "position:" + ((h || s) && m ? "fixed;" : "absolute;"), (h || s || !m) && (y += (r === ac ? wl : Tl) + ":" + (a + parseFloat(d)) + "px;"), o && (y += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), p._isStart = _, p.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")), p.style.cssText = y, p.innerText = t || t === 0 ? e + "-" + t : e, g.children[0] ? g.insertBefore(p, g.children[0]) : g.appendChild(p), p._offset = p["offset" + r.op.d2], tu(p, 0, r, _), p;
}, tu = function(e, t, n, r) {
	var i = { display: "block" }, a = n[r ? "os2" : "p2"], o = n[r ? "p2" : "os2"];
	e._isFlipped = r, i[n.a + "Percent"] = r ? -100 : 0, i[n.a] = r ? "1px" : 0, i["border" + a + Pl] = 1, i["border" + o + Pl] = 0, i[n.p] = t + "px", Z.set(e, i);
}, Q = [], nu = {}, ru, iu = function() {
	return Yc() - Zc > 34 && (ru ||= requestAnimationFrame(Du));
}, au = function() {
	(!Ic || !Ic.isPressed || Ic.startX > yc.clientWidth) && (X.cache++, Ic ? ru ||= requestAnimationFrame(Du) : Du(), Zc || du("scrollStart"), Zc = Yc());
}, ou = function() {
	zc = gc.innerWidth, Rc = gc.innerHeight;
}, su = function(e) {
	X.cache++, (e === !0 || !Ec && !Fc && !_c.fullscreenElement && !_c.webkitFullscreenElement && (!Lc || zc !== gc.innerWidth || Math.abs(gc.innerHeight - Rc) > gc.innerHeight * .25)) && xc.restart(!0);
}, cu = {}, lu = [], uu = function e() {
	return Jl($, "scrollEnd", e) || Cu(!0);
}, du = function(e) {
	return cu[e] && cu[e].map(function(e) {
		return e();
	}) || lu;
}, fu = [], pu = function(e) {
	for (var t = 0; t < fu.length; t += 5) (!e || fu[t + 4] && fu[t + 4].query === e) && (fu[t].style.cssText = fu[t + 1], fu[t].getBBox && fu[t].setAttribute("transform", fu[t + 2] || ""), fu[t + 3].uncache = 1);
}, mu = function() {
	X.cache++, X.forEach(function(e) {
		return gl(e) && (e.rec = e());
	});
}, hu = function(e, t) {
	var n;
	for (kc = 0; kc < Q.length; kc++) n = Q[kc], n && (!t || n._ctx === t) && (e ? n.kill(1) : n.revert(!0, !0));
	Gc = !0, t && pu(t), t || du("revert");
}, gu = function(e, t) {
	X.cache++, (t || !_u) && X.forEach(function(e) {
		return gl(e) && e.cacheID++ && (e.rec = 0);
	}), hl(e) && (Hc = e, gc.history.scrollRestoration !== e && (gc.history.scrollRestoration = e));
}, _u, vu = 0, yu, bu = function() {
	if (yu !== vu) {
		var e = yu = vu;
		requestAnimationFrame(function() {
			return e === vu && Cu(!0);
		});
	}
}, xu = function() {
	yc.appendChild(Uc), Wc = !Ic && Uc.offsetHeight || gc.innerHeight, yc.removeChild(Uc);
}, Su = function(e) {
	return Sc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t) {
		return t.style.display = e ? "none" : "block";
	});
}, Cu = function(e, t) {
	if (vc = _c.documentElement, yc = _c.body, bc = [
		gc,
		_c,
		vc,
		yc
	], Zc && !e && !Gc) ql($, "scrollEnd", uu);
	else {
		xu(), _u = $.isRefreshing = !0, Gc || mu();
		var n = du("refreshInit");
		Nc && $.sort(), t || hu(), X.forEach(function(e) {
			gl(e) && (e.smooth && (e.target.style.scrollBehavior = "auto"), e(0));
		}), Q.slice(0).forEach(function(e) {
			return e.refresh();
		}), Gc = !1, Q.forEach(function(e) {
			if (e._subPinOffset && e.pin) {
				var t = e.vars.horizontal ? "offsetWidth" : "offsetHeight", n = e.pin[t];
				e.revert(!0, 1), e.adjustPinSpacing(e.pin[t] - n), e.refresh();
			}
		}), Kc = 1, Su(!0), Q.forEach(function(e) {
			var t = pl(e.scroller, e._dir), n = e.vars.end === "max" || e._endClamp && e.end > t, r = e._startClamp && e.start >= t;
			(n || r) && e.setPositions(r ? t - 1 : e.start, n ? Math.max(r ? t : e.start + 1, t) : e.end, !0);
		}), Su(!1), Kc = 0, n.forEach(function(e) {
			return e && e.render && e.render(-1);
		}), X.forEach(function(e) {
			gl(e) && (e.smooth && requestAnimationFrame(function() {
				return e.target.style.scrollBehavior = "smooth";
			}), e.rec && e(e.rec));
		}), gu(Hc, 1), xc.pause(), vu++, _u = 2, Du(2), Q.forEach(function(e) {
			return gl(e.vars.onRefresh) && e.vars.onRefresh(e);
		}), _u = $.isRefreshing = !1, du("refresh");
	}
}, wu = 0, Tu = 1, Eu, Du = function(e) {
	if (e === 2 || !_u && !Gc) {
		$.isUpdating = !0, Eu && Eu.update(0);
		var t = Q.length, n = Yc(), r = n - Xc >= 50, i = t && Q[0].scroll();
		if (Tu = wu > i ? -1 : 1, _u || (wu = i), r && (Zc && !Dc && n - Zc > 200 && (Zc = 0, du("scrollEnd")), wc = Xc, Xc = n), Tu < 0) {
			for (kc = t; kc-- > 0;) Q[kc] && Q[kc].update(0, r);
			Tu = 1;
		} else for (kc = 0; kc < t; kc++) Q[kc] && Q[kc].update(0, r);
		$.isUpdating = !1;
	}
	ru = 0;
}, Ou = [
	Sl,
	Cl,
	Tl,
	wl,
	Nl + jl,
	Nl + Ol,
	Nl + Al,
	Nl + kl,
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
], ku = Ou.concat([
	El,
	Dl,
	"boxSizing",
	"max" + Pl,
	"max" + Fl,
	"position",
	Nl,
	Ml,
	Ml + Al,
	Ml + Ol,
	Ml + jl,
	Ml + kl
]), Au = function(e, t, n) {
	Nu(n);
	var r = e._gsap;
	if (r.spacerIsNative) Nu(r.spacerState);
	else if (e._gsap.swappedIn) {
		var i = t.parentNode;
		i && (i.insertBefore(e, t), i.removeChild(t));
	}
	e._gsap.swappedIn = !1;
}, ju = function(e, t, n, r) {
	if (!e._gsap.swappedIn) {
		for (var i = Ou.length, a = t.style, o = e.style, s; i--;) s = Ou[i], a[s] = n[s];
		a.position = n.position === "absolute" ? "absolute" : "relative", n.display === "inline" && (a.display = "inline-block"), o[Tl] = o[wl] = "auto", a.flexBasis = n.flexBasis || "auto", a.overflow = "visible", a.boxSizing = "border-box", a[El] = Vl(e, ic) + Il, a[Dl] = Vl(e, ac) + Il, a[Ml] = o[Nl] = o[Cl] = o[Sl] = "0", Nu(r), o[El] = o["max" + Pl] = n[El], o[Dl] = o["max" + Fl] = n[Dl], o[Ml] = n[Ml], e.parentNode !== t && (e.parentNode.insertBefore(t, e), t.appendChild(e)), e._gsap.swappedIn = !0;
	}
}, Mu = /([A-Z])/g, Nu = function(e) {
	if (e) {
		var t = e.t.style, n = e.length, r = 0, i, a;
		for ((e.t._gsap || Z.core.getCache(e.t)).uncache = 1; r < n; r += 2) a = e[r + 1], i = e[r], a ? t[i] = a : t[i] && t.removeProperty(i.replace(Mu, "-$1").toLowerCase());
	}
}, Pu = function(e) {
	for (var t = ku.length, n = e.style, r = [], i = 0; i < t; i++) r.push(ku[i], n[ku[i]]);
	return r.t = e, r;
}, Fu = function(e, t, n) {
	for (var r = [], i = e.length, a = n ? 8 : 0, o; a < i; a += 2) o = e[a], r.push(o, o in t ? t[o] : e[a + 1]);
	return r.t = e.t, r;
}, Iu = {
	left: 0,
	top: 0
}, Lu = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
	gl(e) && (e = e(s)), hl(e) && e.substr(0, 3) === "max" && (e = d + (e.charAt(4) === "=" ? $l("0" + e.substr(3), n) : 0));
	var m = f ? f.time() : 0, h, g, _;
	if (f && f.seek(0), isNaN(e) || (e = +e), _l(e)) f && (e = Z.utils.mapRange(f.scrollTrigger.start, f.scrollTrigger.end, 0, d, e)), o && tu(o, n, r, !0);
	else {
		gl(t) && (t = t(s));
		var v = (e || "0").split(" "), y, b, x, S;
		_ = oc(t, s) || yc, y = Bl(_) || {}, y && (y.left || y.top) || Ll(_).display !== "none" || (S = _.style.display, _.style.display = "block", y = Bl(_), S ? _.style.display = S : _.style.removeProperty("display")), b = $l(v[0], y[r.d]), x = $l(v[1] || "0", n), e = y[r.p] - c[r.p] - l + b + i - x, o && tu(o, x, r, n - x < 20 || o._isStart && x > 20), n -= n - x;
	}
	if (p && (s[p] = e || -.001, e < 0 && (e = 0)), a) {
		var C = e + n, w = a._isStart;
		h = "scroll" + r.d2, tu(a, C, r, w && C > 20 || !w && (u ? Math.max(yc[h], vc[h]) : a.parentNode[h]) <= C + 1), u && (c = Bl(o), u && (a.style[r.op.p] = c[r.op.p] - r.op.m - a._offset + Il));
	}
	return f && _ && (h = Bl(_), f.seek(d), g = Bl(_), f._caScrollDist = h[r.p] - g[r.p], e = e / f._caScrollDist * d), f && f.seek(m), f ? e : Math.round(e);
}, Ru = /(webkit|moz|length|cssText|inset)/i, zu = function(e, t, n, r) {
	if (e.parentNode !== t) {
		var i = e.style, a, o;
		if (t === yc) {
			for (a in e._stOrig = i.cssText, o = Ll(e), o) !+a && !Ru.test(a) && o[a] && typeof i[a] == "string" && a !== "0" && (i[a] = o[a]);
			i.top = n, i.left = r;
		} else i.cssText = e._stOrig;
		Z.core.getCache(e).uncache = 1, t.appendChild(e);
	}
}, Bu = function(e, t, n) {
	var r = t, i = r;
	return function(t) {
		var a = Math.round(e());
		return a !== r && a !== i && Math.abs(a - r) > 3 && Math.abs(a - i) > 3 && (t = a, n && n()), i = r, r = Math.round(t), r;
	};
}, Vu = function(e, t, n) {
	var r = {};
	r[t.p] = "+=" + n, Z.set(e, r);
}, Hu = function(e, t) {
	var n = cc(e, t), r = "_scroll" + t.p2, i = function t(i, a, o, s, c) {
		var l = t.tween, u = a.onComplete, d = {};
		o ||= n();
		var f = Bu(n, o, function() {
			l.kill(), t.tween = 0;
		});
		return c = s && c || 0, s ||= i - o, l && l.kill(), a[r] = i, a.inherit = !1, a.modifiers = d, d[r] = function() {
			return f(o + s * l.ratio + c * l.ratio * l.ratio);
		}, a.onUpdate = function() {
			X.cache++, t.tween && Du();
		}, a.onComplete = function() {
			t.tween = 0, u && u.call(l);
		}, l = t.tween = Z.to(e, a), l;
	};
	return e[r] = n, n.wheelHandler = function() {
		return i.tween && i.tween.kill() && (i.tween = 0);
	}, ql(e, "wheel", n.wheelHandler), $.isTouch && ql(e, "touchmove", n.wheelHandler), i;
}, $ = /*#__PURE__*/ function() {
	function e(t, n) {
		hc || e.register(Z) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), Vc(this), this.init(t, n);
	}
	var t = e.prototype;
	return t.init = function(t, n) {
		if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Qc) this.update = this.refresh = this.kill = il;
		else {
			t = zl(hl(t) || _l(t) || t.nodeType ? { trigger: t } : t, Zl);
			var r = t, i = r.onUpdate, a = r.toggleClass, o = r.id, s = r.onToggle, c = r.onRefresh, l = r.scrub, u = r.trigger, d = r.pin, f = r.pinSpacing, p = r.invalidateOnRefresh, m = r.anticipatePin, h = r.onScrubComplete, g = r.onSnapComplete, _ = r.once, v = r.snap, y = r.pinReparent, b = r.pinSpacer, x = r.containerAnimation, S = r.fastScrollEnd, C = r.preventOverlaps, w = t.horizontal || t.containerAnimation && t.horizontal !== !1 ? ic : ac, T = !l && l !== 0, E = oc(t.scroller || gc), D = Z.core.getCache(E), O = cl(E), k = ("pinType" in t ? t.pinType : Xs(E, "pinType") || O && "fixed") === "fixed", A = [
				t.onEnter,
				t.onLeave,
				t.onEnterBack,
				t.onLeaveBack
			], j = T && t.toggleActions.split(" "), M = "markers" in t ? t.markers : Zl.markers, N = O ? 0 : parseFloat(Ll(E)["border" + w.p2 + Pl]) || 0, P = this, ee = t.onRefreshInit && function() {
				return t.onRefreshInit(P);
			}, F = dl(E, O, w), te = fl(E, O), ne = 0, re = 0, ie = 0, I = cc(E, w), ae, oe, se, ce, le, L, ue, de, R, z, B, fe, pe, me, he, ge, _e, ve, V, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re;
			if (P._startClamp = P._endClamp = !1, P._dir = w, m *= 45, P.scroller = E, P.scroll = x ? x.time.bind(x) : I, ce = I(), Gc && I.rec == null && (I.rec = ce), P.vars = t, n ||= t.animation, "refreshPriority" in t && (Nc = 1, t.refreshPriority === -9999 && (Eu = P)), D.tweenScroll = D.tweenScroll || {
				top: Hu(E, ac),
				left: Hu(E, ic)
			}, P.tweenTo = ae = D.tweenScroll[w.p], P.scrubDuration = function(e) {
				Me = _l(e) && e, Me ? je ? je.duration(e) : je = Z.to(n, {
					ease: "expo",
					totalProgress: "+=0",
					inherit: !1,
					duration: Me,
					paused: !0,
					onComplete: function() {
						return h && h(P);
					}
				}) : (je && je.progress(1).kill(), je = 0);
			}, n && (n.vars.lazy = !1, n._initted && !P.isReverted || n.vars.immediateRender !== !1 && t.immediateRender !== !1 && n.duration() && n.render(0, !0, !0), P.animation = n.pause(), n.scrollTrigger = P, P.scrubDuration(l), ke = 0, o ||= n.vars.id), v && ((!vl(v) || v.push) && (v = { snapTo: v }), "scrollBehavior" in yc.style && Z.set(O ? [yc, vc] : E, { scrollBehavior: "auto" }), X.forEach(function(e) {
				return gl(e) && e.target === (O ? _c.scrollingElement || vc : E) && (e.smooth = !1);
			}), se = gl(v.snapTo) ? v.snapTo : v.snapTo === "labels" ? Ul(n) : v.snapTo === "labelsDirectional" ? Gl(n) : v.directional === !1 ? Z.utils.snap(v.snapTo) : function(e, t) {
				return Wl(v.snapTo)(e, Yc() - re < 500 ? 0 : t.direction);
			}, Ne = v.duration || {
				min: .1,
				max: 2
			}, Ne = vl(Ne) ? Cc(Ne.min, Ne.max) : Cc(Ne, Ne), Pe = Z.delayedCall(v.delay || Me / 2 || .1, function() {
				var e = I(), t = Yc() - re < 500, r = ae.tween;
				if ((t || Math.abs(P.getVelocity()) < 10) && !r && !Dc && ne !== e) {
					var i = (e - L) / me, a = n && !T ? n.totalProgress() : i, o = t ? 0 : (a - Ae) / (Yc() - wc) * 1e3 || 0, s = Z.utils.clamp(-i, 1 - i, xl(o / 2) * o / .185), c = i + (v.inertia === !1 ? 0 : s), l, u, d = v, f = d.onStart, p = d.onInterrupt, m = d.onComplete;
					if (l = se(c, P), _l(l) || (l = c), u = Math.max(0, Math.round(L + l * me)), e <= ue && e >= L && u !== e) {
						if (r && !r._initted && r.data <= xl(u - e)) return;
						v.inertia === !1 && (s = l - i), ae(u, {
							duration: Ne(xl(Math.max(xl(c - a), xl(l - a)) * .185 / o / .05 || 0)),
							ease: v.ease || "power3",
							data: xl(u - e),
							onInterrupt: function() {
								return Pe.restart(!0) && p && bl(P, p);
							},
							onComplete: function() {
								P.update(), ne = I(), n && !T && (je ? je.resetTo("totalProgress", l, n._tTime / n._tDur) : n.progress(l)), ke = Ae = n && !T ? n.totalProgress() : P.progress, g && g(P), m && bl(P, m);
							}
						}, e, s * me, u - e - s * me), f && bl(P, f, ae.tween);
					}
				} else P.isActive && ne !== e && Pe.restart(!0);
			}).pause()), o && (nu[o] = P), u = P.trigger = oc(u || d !== !0 && d), Re = u && u._gsap && u._gsap.stRevert, Re &&= Re(P), d = d === !0 ? u : oc(d), hl(a) && (a = {
				targets: u,
				className: a
			}), d && (f === !1 || f === Nl || (f = !f && d.parentNode && d.parentNode.style && Ll(d.parentNode).display === "flex" ? !1 : Ml), P.pin = d, oe = Z.core.getCache(d), oe.spacer ? he = oe.pinState : (b && (b = oc(b), b && !b.nodeType && (b = b.current || b.nativeElement), oe.spacerIsNative = !!b, b && (oe.spacerState = Pu(b))), oe.spacer = ve = b || _c.createElement("div"), ve.classList.add("pin-spacer"), o && ve.classList.add("pin-spacer-" + o), oe.pinState = he = Pu(d)), t.force3D !== !1 && Z.set(d, { force3D: !0 }), P.spacer = ve = oe.spacer, Oe = Ll(d), Ce = Oe[f + w.os2], ye = Z.getProperty(d), be = Z.quickSetter(d, w.a, Il), ju(d, ve, Oe), _e = Pu(d)), M) {
				fe = vl(M) ? zl(M, Xl) : Xl, z = eu("scroller-start", o, E, w, fe, 0), B = eu("scroller-end", o, E, w, fe, 0, z), V = z["offset" + w.op.d2];
				var ze = oc(Xs(E, "content") || E);
				de = this.markerStart = eu("start", o, ze, w, fe, V, 0, x), R = this.markerEnd = eu("end", o, ze, w, fe, V, 0, x), x && (Le = Z.quickSetter([de, R], w.a, Il)), !k && !(Ks.length && Xs(E, "fixedMarkers") === !0) && (Rl(O ? yc : E), Z.set([z, B], { force3D: !0 }), Te = Z.quickSetter(z, w.a, Il), De = Z.quickSetter(B, w.a, Il));
			}
			if (x) {
				var Be = x.vars.onUpdate, Ve = x.vars.onUpdateParams;
				x.eventCallback("onUpdate", function() {
					P.update(0, 0, 1), Be && Be.apply(x, Ve || []);
				});
			}
			if (P.previous = function() {
				return Q[Q.indexOf(P) - 1];
			}, P.next = function() {
				return Q[Q.indexOf(P) + 1];
			}, P.revert = function(e, t) {
				if (!t) return P.kill(!0);
				var r = e !== !1 || !P.enabled, i = Ec;
				r !== P.isReverted && (r && (Fe = Math.max(I(), P.scroll.rec || 0), ie = P.progress, Ie = n && n.progress()), de && [
					de,
					R,
					z,
					B
				].forEach(function(e) {
					return e.style.display = r ? "none" : "block";
				}), r && (Ec = P, P.update(r)), !d || y && P.isActive || (r ? Au(d, ve, he) : ju(d, ve, Ll(d), we)), r || P.update(r), Ec = i, P.isReverted = r);
			}, P.refresh = function(r, i, a, o) {
				if (!Ec && P.enabled || i) {
					if (d && r && Zc) ql(e, "scrollEnd", uu);
					else {
						!_u && ee && ee(P), Ec = P, ae.tween && !a && (ae.tween.kill(), ae.tween = 0), je && je.pause(), p && n && (n.revert({ kill: !1 }).invalidate(), n.getChildren ? n.getChildren(!0, !0, !1).forEach(function(e) {
							return e.vars.immediateRender && e.render(0, !0, !0);
						}) : n.vars.immediateRender && n.render(0, !0, !0)), P.isReverted || P.revert(!0, !0), P._subPinOffset = !1;
						var s = F(), l = te(), m = x ? x.duration() : pl(E, w), h = me <= .01 || !me, g = 0, _ = o || 0, v = vl(a) ? a.end : t.end, b = t.endTrigger || u, S = vl(a) ? a.start : t.start || (t.start === 0 || !u ? 0 : d ? "0 0" : "0 100%"), C = P.pinnedContainer = t.pinnedContainer && oc(t.pinnedContainer, P), D = u && Math.max(0, Q.indexOf(P)) || 0, A = D, j, oe, se, fe, V, be, Ce, Te, De, Oe, ke, Ae, Me;
						for (M && vl(a) && (Ae = Z.getProperty(z, w.p), Me = Z.getProperty(B, w.p)); A-- > 0;) be = Q[A], be.end || be.refresh(0, 1) || (Ec = P), Ce = be.pin, Ce && (Ce === u || Ce === d || Ce === C) && !be.isReverted && (Oe ||= [], Oe.unshift(be), be.revert(!0, !0)), be !== Q[A] && (D--, A--);
						for (gl(S) && (S = S(P)), S = $c(S, "start", P), L = Lu(S, u, s, w, I(), de, z, P, l, N, k, m, x, P._startClamp && "_startClamp") || (d ? -.001 : 0), gl(v) && (v = v(P)), hl(v) && !v.indexOf("+=") && (~v.indexOf(" ") ? v = (hl(S) ? S.split(" ")[0] : "") + v : (g = $l(v.substr(2), s), v = hl(S) ? S : (x ? Z.utils.mapRange(0, x.duration(), x.scrollTrigger.start, x.scrollTrigger.end, L) : L) + g, b = u)), v = $c(v, "end", P), ue = Math.max(L, Lu(v || (b ? "100% 0" : m), b, s, w, I() + g, R, B, P, l, N, k, m, x, P._endClamp && "_endClamp")) || -.001, g = 0, A = D; A--;) be = Q[A] || {}, Ce = be.pin, Ce && be.start - be._pinPush <= L && !x && be.end > 0 && (j = be.end - (P._startClamp ? Math.max(0, be.start) : be.start), (Ce === u && be.start - be._pinPush < L || Ce === C) && isNaN(S) && (g += j * (1 - be.progress)), Ce === d && (_ += j));
						if (L += g, ue += g, P._startClamp && (P._startClamp += g), P._endClamp && !_u && (P._endClamp = ue || -.001, ue = Math.min(ue, pl(E, w))), me = ue - L || (L -= .01) && .001, h && (ie = Z.utils.clamp(0, 1, Z.utils.normalize(L, ue, Fe))), P._pinPush = _, de && g && (j = {}, j[w.a] = "+=" + g, C && (j[w.p] = "-=" + I()), Z.set([de, R], j)), d && !(Kc && P.end >= pl(E, w))) j = Ll(d), fe = w === ac, se = I(), xe = parseFloat(ye(w.a)) + _, !m && ue > 1 && (ke = (O ? _c.scrollingElement || vc : E).style, ke = {
							style: ke,
							value: ke["overflow" + w.a.toUpperCase()]
						}, O && Ll(yc)["overflow" + w.a.toUpperCase()] !== "scroll" && (ke.style["overflow" + w.a.toUpperCase()] = "scroll")), ju(d, ve, j), _e = Pu(d), oe = Bl(d, !0), Te = k && cc(E, fe ? ic : ac)(), f ? (we = [f + w.os2, me + _ + Il], we.t = ve, A = f === Ml ? Vl(d, w) + me + _ : 0, A && (we.push(w.d, A + Il), ve.style.flexBasis !== "auto" && (ve.style.flexBasis = A + Il)), Nu(we), C && Q.forEach(function(e) {
							e.pin === C && e.vars.pinSpacing !== !1 && (e._subPinOffset = !0);
						}), k && I(Fe)) : (A = Vl(d, w), A && ve.style.flexBasis !== "auto" && (ve.style.flexBasis = A + Il)), k && (V = {
							top: oe.top + (fe ? se - L : Te) + Il,
							left: oe.left + (fe ? Te : se - L) + Il,
							boxSizing: "border-box",
							position: "fixed"
						}, V[El] = V["max" + Pl] = Math.ceil(oe.width) + Il, V[Dl] = V["max" + Fl] = Math.ceil(oe.height) + Il, V[Nl] = V[Nl + Al] = V[Nl + Ol] = V[Nl + jl] = V[Nl + kl] = "0", V[Ml] = j[Ml], V[Ml + Al] = j[Ml + Al], V[Ml + Ol] = j[Ml + Ol], V[Ml + jl] = j[Ml + jl], V[Ml + kl] = j[Ml + kl], ge = Fu(he, V, y), _u && I(0)), n ? (De = n._initted, Pc(1), n.render(n.duration(), !0, !0), Se = ye(w.a) - xe + me + _, Ee = Math.abs(me - Se) > 1, k && Ee && ge.splice(ge.length - 2, 2), n.render(0, !0, !0), De || n.invalidate(!0), n.parent || n.totalTime(n.totalTime()), Pc(0)) : Se = me, ke && (ke.value ? ke.style["overflow" + w.a.toUpperCase()] = ke.value : ke.style.removeProperty("overflow-" + w.a));
						else if (u && I() && !x) for (oe = u.parentNode; oe && oe !== yc;) oe._pinOffset && (L -= oe._pinOffset, ue -= oe._pinOffset), oe = oe.parentNode;
						Oe && Oe.forEach(function(e) {
							return e.revert(!1, !0);
						}), P.start = L, P.end = ue, ce = le = _u ? Fe : I(), x || _u || Gc || (ce < Fe && I(Fe), P.scroll.rec = 0), P.revert(!1, !0), re = Yc(), Pe && (ne = -1, Pe.restart(!0)), Ec = 0, n && T && (n._initted || Ie) && n.progress() !== Ie && n.progress(Ie || 0, !0).render(n.time(), !0, !0), (h || ie !== P.progress || x || p || n && !n._initted) && (n && !T && (n._initted || ie || n.vars.immediateRender !== !1) && n.totalProgress(x && L < -.001 && !ie ? Z.utils.normalize(L, ue, 0) : ie, !0), P.progress = h || (ce - L) / me === ie ? 0 : ie), d && f && (ve._pinOffset = Math.round(P.progress * Se)), je && je.invalidate(), isNaN(Ae) || (Ae -= Z.getProperty(z, w.p), Me -= Z.getProperty(B, w.p), Vu(z, w, Ae), Vu(de, w, Ae - (o || 0)), Vu(B, w, Me), Vu(R, w, Me - (o || 0))), h && !_u && P.update(), c && !_u && !pe && (pe = !0, c(P), pe = !1);
					}
				}
			}, P.getVelocity = function() {
				return (I() - le) / (Yc() - wc) * 1e3 || 0;
			}, P.endAnimation = function() {
				yl(P.callbackAnimation), n && (je ? je.progress(1) : n.paused() ? T || yl(n, P.direction < 0, 1) : yl(n, n.reversed()));
			}, P.labelToScroll = function(e) {
				return n && n.labels && (L || P.refresh() || L) + n.labels[e] / n.duration() * me || 0;
			}, P.getTrailing = function(e) {
				var t = Q.indexOf(P), n = P.direction > 0 ? Q.slice(0, t).reverse() : Q.slice(t + 1);
				return (hl(e) ? n.filter(function(t) {
					return t.vars.preventOverlaps === e;
				}) : n).filter(function(e) {
					return P.direction > 0 ? e.end <= L : e.start >= ue;
				});
			}, P.update = function(e, t, r) {
				if (!x || r || e) {
					var o = _u === !0 ? Fe : P.scroll(), c = e ? 0 : (o - L) / me, u = c < 0 ? 0 : c > 1 ? 1 : c || 0, p = P.progress, h, g, b, D, O, M, N, ee;
					if (t && (le = ce, ce = x ? I() : o, v && (Ae = ke, ke = n && !T ? n.totalProgress() : u)), m && d && !Ec && !Jc && Zc && (!u && L < o + (o - le) / (Yc() - wc) * m ? u = 1e-4 : u === 1 && ue > o + (o - le) / (Yc() - wc) * m && (u = .9999)), u !== p && P.enabled) {
						if (h = P.isActive = !!u && u < 1, g = !!p && p < 1, M = h !== g, O = M || !!u != !!p, P.direction = u > p ? 1 : -1, P.progress = u, O && !Ec && (b = u && !p ? 0 : u === 1 ? 1 : p === 1 ? 2 : 3, T && (D = !M && j[b + 1] !== "none" && j[b + 1] || j[b], ee = n && (D === "complete" || D === "reset" || D in n))), C && (M || ee) && (ee || l || !n) && (gl(C) ? C(P) : P.getTrailing(C).forEach(function(e) {
							return e.endAnimation();
						})), T || (je && !Ec && !Jc ? (je._dp._time - je._start !== je._time && je.render(je._dp._time - je._start), je.resetTo ? je.resetTo("totalProgress", u, n._tTime / n._tDur) : (je.vars.totalProgress = u, je.invalidate().restart())) : n && n.totalProgress(u, !!(Ec && (re || e)))), d) {
							if (e && f && (ve.style[f + w.os2] = Ce), !k) be(al(xe + Se * u));
							else if (O) {
								if (N = !e && u > p && ue + 1 > o && o + 1 >= pl(E, w), y) {
									if (!e && (h || N)) {
										var F = Bl(d, !0), te = o - L;
										zu(d, yc, F.top + (w === ac ? te : 0) + Il, F.left + (w === ac ? 0 : te) + Il);
									} else zu(d, ve);
								}
								Nu(h || N ? ge : _e), Ee && u < 1 && h || be(xe + (u === 1 && !N ? Se : 0));
							}
						}
						v && !ae.tween && !Ec && !Jc && Pe.restart(!0), a && (M || _ && u && (u < 1 || !qc)) && Sc(a.targets).forEach(function(e) {
							return e.classList[h || _ ? "add" : "remove"](a.className);
						}), i && !T && !e && i(P), O && !Ec ? (T && (ee && (D === "complete" ? n.pause().totalProgress(1) : D === "reset" ? n.restart(!0).pause() : D === "restart" ? n.restart(!0) : n[D]()), i && i(P)), (M || !qc) && (s && M && bl(P, s), A[b] && bl(P, A[b]), _ && (u === 1 ? P.kill(!1, 1) : A[b] = 0), M || (b = u === 1 ? 1 : 3, A[b] && bl(P, A[b]))), S && !h && Math.abs(P.getVelocity()) > (_l(S) ? S : 2500) && (yl(P.callbackAnimation), je ? je.progress(1) : yl(n, D === "reverse" ? 1 : !u, 1))) : T && i && !Ec && i(P);
					}
					if (De) {
						var ne = x ? o / x.duration() * (x._caScrollDist || 0) : o;
						Te(ne + +!!z._isFlipped), De(ne);
					}
					Le && Le(-o / x.duration() * (x._caScrollDist || 0));
				}
			}, P.enable = function(t, n) {
				P.enabled || (P.enabled = !0, ql(E, "resize", su), O || ql(E, "scroll", au), ee && ql(e, "refreshInit", ee), t !== !1 && (P.progress = ie = 0, ce = le = ne = I()), n !== !1 && P.refresh());
			}, P.getTween = function(e) {
				return e && ae ? ae.tween : je;
			}, P.setPositions = function(e, t, n, r) {
				if (x) {
					var i = x.scrollTrigger, a = x.duration(), o = i.end - i.start;
					e = i.start + o * e / a, t = i.start + o * t / a;
				}
				P.refresh(!1, !1, {
					start: el(e, n && !!P._startClamp),
					end: el(t, n && !!P._endClamp)
				}, r), P.update();
			}, P.adjustPinSpacing = function(e) {
				if (we && e) {
					var t = we.indexOf(w.d) + 1;
					we[t] = parseFloat(we[t]) + e + Il, we[1] = parseFloat(we[1]) + e + Il, Nu(we);
				}
			}, P.disable = function(t, n) {
				if (t !== !1 && P.revert(!0, !0), P.enabled && (P.enabled = P.isActive = !1, n || je && je.pause(), Fe = 0, oe && (oe.uncache = 1), ee && Jl(e, "refreshInit", ee), Pe && (Pe.pause(), ae.tween && ae.tween.kill() && (ae.tween = 0)), !O)) {
					for (var r = Q.length; r--;) if (Q[r].scroller === E && Q[r] !== P) return;
					Jl(E, "resize", su), O || Jl(E, "scroll", au);
				}
			}, P.kill = function(e, r) {
				P.disable(e, r), je && !r && je.kill(), o && delete nu[o];
				var i = Q.indexOf(P);
				i >= 0 && Q.splice(i, 1), i === kc && Tu > 0 && kc--, i = 0, Q.forEach(function(e) {
					return e.scroller === P.scroller && (i = 1);
				}), i || _u || Gc || (P.scroll.rec = 0), n && (n.scrollTrigger = null, e && n.revert({ kill: !1 }), r || n.kill()), de && [
					de,
					R,
					z,
					B
				].forEach(function(e) {
					return e.parentNode && e.parentNode.removeChild(e);
				}), Eu === P && (Eu = 0), d && (oe && (oe.uncache = 1), i = 0, Q.forEach(function(e) {
					return e.pin === d && i++;
				}), i || (oe.spacer = 0)), t.onKill && t.onKill(P);
			}, Q.push(P), P.enable(!1, !1), Re && Re(P), n && n.add && !me) {
				var He = P.update;
				P.update = function() {
					P.update = He, X.cache++, L || ue || P.refresh();
				}, Z.delayedCall(.01, P.update), me = .01, L = ue = 0;
			} else P.refresh();
			d && bu();
		}
	}, e.register = function(t) {
		return hc ||= (Z = t || sl(), ol() && window.document && e.enable(), Qc), hc;
	}, e.defaults = function(e) {
		if (e) for (var t in e) Zl[t] = e[t];
		return Zl;
	}, e.disable = function(e, t) {
		Qc = 0, Q.forEach(function(n) {
			return n[t ? "kill" : "disable"](e);
		}), Jl(gc, "wheel", au), Jl(_c, "scroll", au), clearInterval(Tc), Jl(_c, "touchcancel", il), Jl(yc, "touchstart", il), Kl(Jl, _c, "pointerdown,touchstart,mousedown", nl), Kl(Jl, _c, "pointerup,touchend,mouseup", rl), xc.kill(), ml(Jl);
		for (var n = 0; n < X.length; n += 3) Yl(Jl, X[n], X[n + 1]), Yl(Jl, X[n], X[n + 2]);
	}, e.enable = function() {
		if (gc = window, _c = document, vc = _c.documentElement, yc = _c.body, Z) {
			if (Sc = Z.utils.toArray, Cc = Z.utils.clamp, Vc = Z.core.context || il, Pc = Z.core.suppressOverwrites || il, Hc = gc.history.scrollRestoration || "auto", wu = gc.pageYOffset || 0, Z.core.globals("ScrollTrigger", e), yc) {
				Qc = 1, Uc = document.createElement("div"), Uc.style.height = "100vh", Uc.style.position = "absolute", xu(), tl(), mc.register(Z), e.isTouch = mc.isTouch, Bc = mc.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Lc = mc.isTouch === 1, ql(gc, "wheel", au), bc = [
					gc,
					_c,
					vc,
					yc
				], Z.matchMedia ? (e.matchMedia = function(e) {
					var t = Z.matchMedia(), n;
					for (n in e) t.add(n, e[n]);
					return t;
				}, Z.addEventListener("matchMediaInit", function() {
					mu(), hu();
				}), Z.addEventListener("matchMediaRevert", function() {
					return pu();
				}), Z.addEventListener("matchMedia", function() {
					Cu(0, 1), du("matchMedia");
				}), Z.matchMedia().add("(orientation: portrait)", function() {
					return ou(), ou;
				})) : console.warn("Requires GSAP 3.11.0 or later"), ou(), ql(_c, "scroll", au);
				var t = yc.hasAttribute("style"), n = yc.style, r = n.borderTopStyle, i = Z.core.Animation.prototype, a, o;
				for (i.revert || Object.defineProperty(i, "revert", { value: function() {
					return this.time(-.01, !0);
				} }), n.borderTopStyle = "solid", a = Bl(yc), ac.m = Math.round(a.top + ac.sc()) || 0, ic.m = Math.round(a.left + ic.sc()) || 0, r ? n.borderTopStyle = r : n.removeProperty("border-top-style"), t || (yc.setAttribute("style", ""), yc.removeAttribute("style")), Tc = setInterval(iu, 250), Z.delayedCall(.5, function() {
					return Jc = 0;
				}), ql(_c, "touchcancel", il), ql(yc, "touchstart", il), Kl(ql, _c, "pointerdown,touchstart,mousedown", nl), Kl(ql, _c, "pointerup,touchend,mouseup", rl), Oc = Z.utils.checkPrefix("transform"), ku.push(Oc), hc = Yc(), xc = Z.delayedCall(.2, Cu).pause(), Mc = [
					_c,
					"visibilitychange",
					function() {
						var e = gc.innerWidth, t = gc.innerHeight;
						_c.hidden ? (Ac = e, jc = t) : (Ac !== e || jc !== t) && su();
					},
					_c,
					"DOMContentLoaded",
					Cu,
					gc,
					"load",
					Cu,
					gc,
					"resize",
					su
				], ml(ql), Q.forEach(function(e) {
					return e.enable(0, 1);
				}), o = 0; o < X.length; o += 3) Yl(Jl, X[o], X[o + 1]), Yl(Jl, X[o], X[o + 2]);
			} else _c && _c.addEventListener("DOMContentLoaded", function t() {
				e.enable(), _c.removeEventListener("DOMContentLoaded", t);
			});
		}
	}, e.config = function(t) {
		"limitCallbacks" in t && (qc = !!t.limitCallbacks);
		var n = t.syncInterval;
		n && clearInterval(Tc) || (Tc = n) && setInterval(iu, n), "ignoreMobileResize" in t && (Lc = e.isTouch === 1 && t.ignoreMobileResize), "autoRefreshEvents" in t && (ml(Jl) || ml(ql, t.autoRefreshEvents || "none"), Fc = (t.autoRefreshEvents + "").indexOf("resize") === -1);
	}, e.scrollerProxy = function(e, t) {
		var n = oc(e), r = X.indexOf(n), i = cl(n);
		~r && X.splice(r, i ? 6 : 2), t && (i ? Ks.unshift(gc, t, yc, t, vc, t) : Ks.unshift(n, t));
	}, e.clearMatchMedia = function(e) {
		Q.forEach(function(t) {
			return t._ctx && t._ctx.query === e && t._ctx.kill(!0, !0);
		});
	}, e.isInViewport = function(e, t, n) {
		var r = (hl(e) ? oc(e) : e).getBoundingClientRect(), i = r[n ? El : Dl] * t || 0;
		return n ? r.right - i > 0 && r.left + i < gc.innerWidth : r.bottom - i > 0 && r.top + i < gc.innerHeight;
	}, e.positionInViewport = function(e, t, n) {
		hl(e) && (e = oc(e));
		var r = e.getBoundingClientRect(), i = r[n ? El : Dl], a = t == null ? i / 2 : t in Ql ? Ql[t] * i : ~t.indexOf("%") ? parseFloat(t) * i / 100 : parseFloat(t) || 0;
		return n ? (r.left + a) / gc.innerWidth : (r.top + a) / gc.innerHeight;
	}, e.killAll = function(e) {
		if (Q.slice(0).forEach(function(e) {
			return e.vars.id !== "ScrollSmoother" && e.kill();
		}), e !== !0) {
			var t = cu.killAll || [];
			cu = {}, t.forEach(function(e) {
				return e();
			});
		}
	}, e;
}();
$.version = "3.15.1", $.saveStyles = function(e) {
	return e ? Sc(e).forEach(function(e) {
		if (e && e.style) {
			var t = fu.indexOf(e);
			t >= 0 && fu.splice(t, 5), fu.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), Z.core.getCache(e), Vc());
		}
	}) : fu;
}, $.revert = function(e, t) {
	return hu(!e, t);
}, $.create = function(e, t) {
	return new $(e, t);
}, $.refresh = function(e) {
	return e ? su(!0) : (hc || $.register()) && Cu(!0);
}, $.update = function(e) {
	return ++X.cache && Du(e === !0 ? 2 : 0);
}, $.clearScrollMemory = gu, $.maxScroll = function(e, t) {
	return pl(e, t ? ic : ac);
}, $.getScrollFunc = function(e, t) {
	return cc(oc(e), t ? ic : ac);
}, $.getById = function(e) {
	return nu[e];
}, $.getAll = function() {
	return Q.filter(function(e) {
		return e.vars.id !== "ScrollSmoother";
	});
}, $.isScrolling = function() {
	return !!Zc;
}, $.snapDirectional = Wl, $.addEventListener = function(e, t) {
	var n = cu[e] || (cu[e] = []);
	~n.indexOf(t) || n.push(t);
}, $.removeEventListener = function(e, t) {
	var n = cu[e], r = n && n.indexOf(t);
	r >= 0 && n.splice(r, 1);
}, $.batch = function(e, t) {
	var n = [], r = {}, i = t.interval || .016, a = t.batchMax || 1e9, o = function(e, t) {
		var n = [], r = [], o = Z.delayedCall(i, function() {
			t(n, r), n = [], r = [];
		}).pause();
		return function(e) {
			n.length || o.restart(!0), n.push(e.trigger), r.push(e), a <= n.length && o.progress(1);
		};
	}, s;
	for (s in t) r[s] = s.substr(0, 2) === "on" && gl(t[s]) && s !== "onRefreshInit" ? o(s, t[s]) : t[s];
	return gl(a) && (a = a(), ql($, "refresh", function() {
		return a = t.batchMax();
	})), Sc(e).forEach(function(e) {
		var t = {};
		for (s in r) t[s] = r[s];
		t.trigger = e, n.push($.create(t));
	}), n;
};
var Uu = function(e, t, n, r) {
	return t > r ? e(r) : t < 0 && e(0), n > r ? (r - t) / (n - t) : n < 0 ? t / (t - n) : 1;
}, Wu = function e(t, n) {
	n === !0 ? t.style.removeProperty("touch-action") : t.style.touchAction = n === !0 ? "auto" : n ? "pan-" + n + (mc.isTouch ? " pinch-zoom" : "") : "none", t === vc && e(yc, n);
}, Gu = {
	auto: 1,
	scroll: 1
}, Ku = function(e) {
	var t = e.event, n = e.target, r = e.axis, i = (t.changedTouches ? t.changedTouches[0] : t).target, a = i._gsap || Z.core.getCache(i), o = Yc(), s;
	if (!a._isScrollT || o - a._isScrollT > 2e3) {
		for (; i && i !== yc && (i.scrollHeight <= i.clientHeight && i.scrollWidth <= i.clientWidth || !(Gu[(s = Ll(i)).overflowY] || Gu[s.overflowX]));) i = i.parentNode;
		a._isScroll = i && i !== n && !cl(i) && (Gu[(s = Ll(i)).overflowY] || Gu[s.overflowX]), a._isScrollT = o;
	}
	(a._isScroll || r === "x") && (t.stopPropagation(), t._gsapAllow = !0);
}, qu = function(e, t, n, r) {
	return mc.create({
		target: e,
		capture: !0,
		debounce: !1,
		lockAxis: !0,
		type: t,
		onWheel: r &&= Ku,
		onPress: r,
		onDrag: r,
		onScroll: r,
		onEnable: function() {
			return n && ql(_c, mc.eventTypes[0], Xu, !1, !0);
		},
		onDisable: function() {
			return Jl(_c, mc.eventTypes[0], Xu, !0);
		}
	});
}, Ju = /(input|label|select|textarea)/i, Yu, Xu = function(e) {
	var t = Ju.test(e.target.tagName);
	(t || Yu) && (e._gsapAllow = !0, Yu = t);
}, Zu = function(e) {
	vl(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
	var t = e, n = t.normalizeScrollX, r = t.momentum, i = t.allowNestedScroll, a = t.onRelease, o, s, c = oc(e.target) || vc, l = Z.core.globals().ScrollSmoother, u = l && l.get(), d = Bc && (e.content && oc(e.content) || u && e.content !== !1 && !u.smooth() && u.content()), f = cc(c, ac), p = cc(c, ic), m = 1, h = (mc.isTouch && gc.visualViewport ? gc.visualViewport.scale * gc.visualViewport.width : gc.outerWidth) / gc.innerWidth, g = 0, _ = gl(r) ? function() {
		return r(o);
	} : function() {
		return r || 2.8;
	}, v, y, b = qu(c, e.type, !0, i), x = function() {
		return y = !1;
	}, S = il, C = il, w = function() {
		s = pl(c, ac), C = Cc(+!!Bc, s), n && (S = Cc(0, pl(c, ic))), v = vu;
	}, T = function() {
		d._gsap.y = al(parseFloat(d._gsap.y) + f.offset) + "px", d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(d._gsap.y) + ", 0, 1)", f.offset = f.cacheID = 0;
	}, E = function() {
		if (y) {
			requestAnimationFrame(x);
			var e = al(o.deltaY / 2), t = C(f.v - e);
			if (d && t !== f.v + f.offset) {
				f.offset = t - f.v;
				var n = al((parseFloat(d && d._gsap.y) || 0) - f.offset);
				d.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + n + ", 0, 1)", d._gsap.y = n + "px", f.cacheID = X.cache, Du();
			}
			return !0;
		}
		f.offset && T(), y = !0;
	}, D, O, k, A, j = function() {
		w(), D.isActive() && D.vars.scrollY > s && (f() > s ? D.progress(1) && f(s) : D.resetTo("scrollY", s));
	};
	return d && Z.set(d, { y: "+=0" }), e.ignoreCheck = function(e) {
		return Bc && e.type === "touchmove" && E(e) || m > 1.05 && e.type !== "touchstart" || o.isGesturing || e.touches && e.touches.length > 1;
	}, e.onPress = function() {
		y = !1;
		var e = m;
		m = al((gc.visualViewport && gc.visualViewport.scale || 1) / h), D.pause(), e !== m && Wu(c, m > 1.01 || !n && "x"), O = p(), k = f(), w(), v = vu;
	}, e.onRelease = e.onGestureStart = function(e, t) {
		if (f.offset && T(), !t) A.restart(!0);
		else {
			X.cache++;
			var r = _(), i, o;
			n && (i = p(), o = i + r * .05 * -e.velocityX / .227, r *= Uu(p, i, o, pl(c, ic)), D.vars.scrollX = S(o)), i = f(), o = i + r * .05 * -e.velocityY / .227, r *= Uu(f, i, o, pl(c, ac)), D.vars.scrollY = C(o), D.invalidate().duration(r).play(.01), (Bc && D.vars.scrollY >= s || i >= s - 1) && Z.to({}, {
				onUpdate: j,
				duration: r
			});
		}
		a && a(e);
	}, e.onWheel = function() {
		D._ts && D.pause(), Yc() - g > 1e3 && (v = 0, g = Yc());
	}, e.onChange = function(e, t, r, i, a) {
		if (vu !== v && w(), t && n && p(S(i[2] === t ? O + (e.startX - e.x) : p() + t - i[1])), r) {
			f.offset && T();
			var o = a[2] === r, s = o ? k + e.startY - e.y : f() + r - a[1], c = C(s);
			o && s !== c && (k += c - s), f(c);
		}
		(r || t) && Du();
	}, e.onEnable = function() {
		Wu(c, !n && "x"), $.addEventListener("refresh", j), ql(gc, "resize", j), f.smooth &&= (f.target.style.scrollBehavior = "auto", p.smooth = !1), b.enable();
	}, e.onDisable = function() {
		Wu(c, !0), Jl(gc, "resize", j), $.removeEventListener("refresh", j), b.kill();
	}, e.lockAxis = e.lockAxis !== !1, o = new mc(e), o.iOS = Bc, Bc && !f() && f(1), Bc && Z.ticker.add(il), A = o._dc, D = Z.to(o, {
		ease: "power4",
		paused: !0,
		inherit: !1,
		scrollX: n ? "+=0.1" : "+=0",
		scrollY: "+=0.1",
		modifiers: { scrollY: Bu(f, f(), function() {
			return D.pause();
		}) },
		onUpdate: Du,
		onComplete: A.vars.onComplete
	}), o;
};
// components/ui/timeline-01-utils/timeline.tsx
$.sort = function(e) {
	if (gl(e)) return Q.sort(e);
	var t = gc.pageYOffset || 0;
	return $.getAll().forEach(function(e) {
		return e._sortY = e.trigger ? t + e.trigger.getBoundingClientRect().top : e.start + gc.innerHeight;
	}), Q.sort(e || function(e, t) {
		return (e.vars.refreshPriority || 0) * -1e6 + (e.vars.containerAnimation ? 1e6 : e._sortY) - ((t.vars.containerAnimation ? 1e6 : t._sortY) + (t.vars.refreshPriority || 0) * -1e6);
	});
}, $.observe = function(e) {
	return new mc(e);
}, $.normalizeScroll = function(e) {
	if (e === void 0) return Ic;
	if (e === !0 && Ic) return Ic.enable();
	if (e === !1) Ic && Ic.kill(), Ic = e;
	else {
		var t = e instanceof mc ? e : Zu(e);
		return Ic && Ic.target === t.target && Ic.kill(), cl(t.target) && (Ic = t), t;
	}
}, $.core = {
	_getVelocityProp: lc,
	_inputObserver: qu,
	_scrollers: X,
	_proxies: Ks,
	bridge: {
		ss: function() {
			Zc || du("scrollStart"), Zc = Yc();
		},
		ref: function() {
			return Ec;
		}
	}
}, sl() && Z.registerPlugin($), Y.registerPlugin($);
function Qu({ items: e }) {
	let t = (0, _.useRef)(null), n = (0, _.useRef)(null);
	return (0, _.useEffect)(() => {
		let e = t.current, r = n.current;
		if (!e || !r) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
			Y.set(r, { scaleY: 1 });
			return;
		}
		let i = Y.context(() => {
			Y.fromTo(r, { scaleY: 0 }, {
				scaleY: 1,
				ease: "none",
				scrollTrigger: {
					trigger: e,
					start: "top 75%",
					end: "bottom 70%",
					scrub: .7
				}
			}), e.querySelectorAll("[data-tl-item]").forEach((e) => {
				Y.fromTo(e, {
					y: 26,
					autoAlpha: 0
				}, {
					y: 0,
					autoAlpha: 1,
					duration: .8,
					ease: "power3.out",
					scrollTrigger: {
						trigger: e,
						start: "top 86%",
						once: !0
					}
				});
			});
		}, e);
		return () => i.revert();
	}, []), /* @__PURE__ */ (0, x.jsxs)("div", {
		ref: t,
		className: "tl-wrap",
		children: [/* @__PURE__ */ (0, x.jsx)("div", {
			className: "tl-rail",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, x.jsx)("div", {
				ref: n,
				className: "tl-rail-fill"
			})
		}), e.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("article", {
			"data-tl-item": !0,
			className: "tl-row",
			children: [/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "tl-date-col",
				children: [/* @__PURE__ */ (0, x.jsx)("span", {
					className: "tl-dot",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, x.jsx)("span", {
					className: "tl-date",
					children: e.date
				})]
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "tl-content",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "tl-copy",
					children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: e.title }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.description })]
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "tl-media",
					children: /* @__PURE__ */ (0, x.jsx)("img", {
						src: e.image,
						alt: e.title,
						width: 640,
						height: 480,
						loading: "lazy"
					})
				})]
			})]
		}, t))]
	});
}
// components/ui/timeline-01.tsx
var $u = [
	{
		title: "Share your brief",
		description: "Pick your celebration date and pickup time, servings, preferred flavor, design idea or reference link, and approximate budget in our 3-step form.",
		date: "Step 01",
		image: "/assets/images/process-bake.png"
	},
	{
		title: "Baked & finished fresh",
		description: "Once confirmed directly on WhatsApp, your cake is baked to order in our home kitchen and custom decorated around your theme or photo.",
		date: "Step 02",
		image: "/assets/images/process-decorate.png"
	},
	{
		title: "Pickup in Ongole",
		description: "Carefully packed chilled and boxed for safe collection. Please allow at least 24 hours’ advance notice for every custom order.",
		date: "Step 03",
		image: "/assets/images/process-pack.png"
	}
];
function ed() {
	return /* @__PURE__ */ (0, x.jsx)("section", {
		className: "tl-block",
		children: /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "tl-frame",
			children: [/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "tl-head",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "tl-head-copy",
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "badge",
							children: "How it works"
						}),
						/* @__PURE__ */ (0, x.jsx)("h2", { children: "Made around your date." }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "From your first WhatsApp brief to chilled pickup in Ongole—every custom cake follows a calm, fresh three-step process." })
					]
				}), /* @__PURE__ */ (0, x.jsx)("a", {
					className: "text-link",
					href: "how-it-works.html",
					children: "Explore full step deck →"
				})]
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				className: "tl-body",
				children: /* @__PURE__ */ (0, x.jsx)(Qu, { items: $u })
			})]
		})
	});
}
// components/ui/tile-transition.tsx
var td = "cubic-bezier(0.76, 0, 0.24, 1)";
function nd({ ref: e, tiles: t = 12, color: n = "#171717", duration: r = 520, className: i = "" }) {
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
				easing: td,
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
				easing: td,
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
var rd = "bakebyte-tile-transition", id = {
	"index.html": "Home",
	"cake-gallery.html": "Cake Gallery",
	"how-it-works.html": "How It Works",
	"customization.html": "Plan a Cake",
	"privacy.html": "Privacy",
	"menu.html": "Cake Gallery",
	"about.html": "How It Works",
	"faq.html": "FAQs",
	"contact.html": "Plan a Cake"
};
function ad(e) {
	return id[e.split("?")[0].split("#")[0].split("/").pop() || "index.html"] || "BAKE BYTE";
}
function od() {
	let e = (0, _.useRef)(null);
	return (0, _.useEffect)(() => {
		let t = matchMedia("(prefers-reduced-motion: reduce)").matches;
		try {
			let n = sessionStorage.getItem(rd);
			if (n) {
				if (sessionStorage.removeItem(rd), t) document.documentElement.classList.remove("is-tile-entering");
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
			let a = ad(i.pathname), o = t.clientX, s = t.clientY;
			e.current?.run(() => {
				try {
					sessionStorage.setItem(rd, JSON.stringify({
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
	}, []), /* @__PURE__ */ (0, x.jsx)(nd, {
		ref: e,
		tiles: 12,
		duration: 480,
		color: "#171717"
	});
}
// node_modules/gsap/utils/paths.js
var sd = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, cd = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, ld = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi, ud = /(^[#\.][a-z]|[a-y][a-z])/i, dd = Math.PI / 180, fd = 180 / Math.PI, pd = Math.sin, md = Math.cos, hd = Math.abs, gd = Math.sqrt, _d = Math.atan2, vd = 1e8, yd = function(e) {
	return typeof e == "string";
}, bd = function(e) {
	return typeof e == "number";
}, xd = function(e) {
	return e === void 0;
}, Sd = {}, Cd = {}, wd = 1e5, Td = function(e) {
	return Math.round((e + vd) % 1 * wd) / wd || (e < 0 ? 0 : 1);
}, Ed = function(e) {
	return Math.round(e * wd) / wd || 0;
}, Dd = function(e) {
	return Math.round(e * 1e10) / 1e10 || 0;
}, Od = function(e) {
	return e.closed = Math.abs(e[0] - e[e.length - 2]) < .001 && Math.abs(e[1] - e[e.length - 1]) < .001;
}, kd = function(e, t, n, r) {
	var i = e[t], a = r === 1 ? 6 : Gd(i, n, r);
	if ((a || !r) && a + n + 2 < i.length) return e.splice(t, 0, i.slice(0, n + a + 2)), i.splice(0, n + a), 1;
}, Ad = function(e, t, n) {
	var r = e.length, i = ~~(n * r);
	if (e[i] > t) {
		for (; --i && e[i] > t;);
		i < 0 && (i = 0);
	} else for (; e[++i] < t && i < r;);
	return i < r ? i : r - 1;
}, jd = function(e, t) {
	var n = e.length;
	for (t || e.reverse(); n--;) e[n].reversed || Id(e[n]);
}, Md = function(e, t) {
	return t.totalLength = e.totalLength, e.samples ? (t.samples = e.samples.slice(0), t.lookup = e.lookup.slice(0), t.minLength = e.minLength, t.resolution = e.resolution) : e.totalPoints && (t.totalPoints = e.totalPoints), t;
}, Nd = function(e, t) {
	var n = e.length, r = e[n - 1] || [], i = r.length;
	n && t[0] === r[i - 2] && t[1] === r[i - 1] && (t = r.concat(t.slice(2)), n--), e[n] = t;
};
function Pd(e) {
	e = yd(e) && ud.test(e) && document.querySelector(e) || e;
	var t = e.getAttribute ? e : 0, n;
	return t && (e = e.getAttribute("d")) ? (t._gsPath ||= {}, n = t._gsPath[e], n && !n._dirty ? n : t._gsPath[e] = Xd(e)) : e ? yd(e) ? Xd(e) : bd(e[0]) ? [e] : e : console.warn("Expecting a <path> element or an SVG path data string");
}
function Fd(e) {
	for (var t = [], n = 0; n < e.length; n++) t[n] = Md(e[n], e[n].slice(0));
	return Md(e, t);
}
function Id(e) {
	var t = 0, n;
	for (e.reverse(); t < e.length; t += 2) n = e[t], e[t] = e[t + 1], e[t + 1] = n;
	e.reversed = !e.reversed;
}
var Ld = function(e, t) {
	var n = document.createElementNS("http://www.w3.org/2000/svg", "path"), r = [].slice.call(e.attributes), i = r.length, a;
	for (t = "," + t + ","; --i > -1;) a = r[i].nodeName.toLowerCase(), t.indexOf("," + a + ",") < 0 && n.setAttributeNS(null, a, r[i].nodeValue);
	return n;
}, Rd = {
	rect: "rx,ry,x,y,width,height",
	circle: "r,cx,cy",
	ellipse: "rx,ry,cx,cy",
	line: "x1,x2,y1,y2"
}, zd = function(e, t) {
	for (var n = t ? t.split(",") : [], r = {}, i = n.length; --i > -1;) r[n[i]] = +e.getAttribute(n[i]) || 0;
	return r;
};
function Bd(e, t) {
	var n = e.tagName.toLowerCase(), r = .552284749831, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
	return n === "path" || !e.getBBox ? e : (l = Ld(e, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"), T = zd(e, Rd[n]), n === "rect" ? (s = T.rx, c = T.ry || s, a = T.x, o = T.y, p = T.width - s * 2, m = T.height - c * 2, s || c ? (h = a + s * (1 - r), g = a + s, _ = g + p, v = _ + s * r, y = _ + s, b = o + c * (1 - r), x = o + c, S = x + m, C = S + c * r, w = S + c, i = "M" + y + "," + x + " V" + S + " C" + [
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
	].join(",") + "z") : n === "line" ? i = "M" + T.x1 + "," + T.y1 + " L" + T.x2 + "," + T.y2 : (n === "polyline" || n === "polygon") && (f = (e.getAttribute("points") + "").match(cd) || [], a = f.shift(), o = f.shift(), i = "M" + a + "," + o + " L" + f.join(","), n === "polygon" && (i += "," + a + "," + o + "z")), l.setAttribute("d", $d(l._gsRawPath = Xd(i))), t && e.parentNode && (e.parentNode.insertBefore(l, e), e.parentNode.removeChild(e)), l);
}
function Vd(e, t, n) {
	var r = e[t], i = e[t + 2], a = e[t + 4], o;
	return r += (i - r) * n, i += (a - i) * n, r += (i - r) * n, o = i + (a + (e[t + 6] - a) * n - i) * n - r, r = e[t + 1], i = e[t + 3], a = e[t + 5], r += (i - r) * n, i += (a - i) * n, r += (i - r) * n, Ed(_d(i + (a + (e[t + 7] - a) * n - i) * n - r, o) * fd);
}
function Hd(e, t, n) {
	n = xd(n) ? 1 : Dd(n) || 0, t = Dd(t) || 0;
	var r = Math.max(0, ~~(hd(n - t) - 1e-8)), i = Fd(e);
	if (t > n && (t = 1 - t, n = 1 - n, jd(i), i.totalLength = 0), t < 0 || n < 0) {
		var a = Math.abs(~~Math.min(t, n)) + 1;
		t += a, n += a;
	}
	i.totalLength || Wd(i);
	var o = n > 1, s = Kd(i, t, Sd, !0), c = Kd(i, n, Cd), l = c.segment, u = s.segment, d = c.segIndex, f = s.segIndex, p = c.i, m = s.i, h = f === d, g = p === m && h, _, v, y, b, x, S, C, w;
	if (o || r) {
		for (_ = d < f || h && p < m || g && c.t < s.t, kd(i, f, m, s.t) && (f++, _ || (d++, g ? (c.t = (c.t - s.t) / (1 - s.t), p = 0) : h && (p -= m))), Math.abs(1 - (n - t)) < 1e-5 ? d = f - 1 : !c.t && d ? d-- : kd(i, d, p, c.t) && _ && f++, s.t === 1 && (f = (f + 1) % i.length), x = [], S = i.length, C = 1 + S * r, w = f, C += (S - f + d) % S, b = 0; b < C; b++) Nd(x, i[w++ % S]);
		i = x;
	} else if (y = c.t === 1 ? 6 : Gd(l, p, c.t), t !== n) for (v = Gd(u, m, g ? s.t / c.t : s.t), h && (y += v), l.splice(p + y + 2), (v || m) && u.splice(0, m + v), b = i.length; b--;) (b < f || b > d) && i.splice(b, 1);
	else l.angle = Vd(l, p + y, 0), p += y, s = l[p], c = l[p + 1], l.length = l.totalLength = 0, l.totalPoints = i.totalPoints = 8, l.push(s, c, s, c, s, c, s, c);
	return i.totalLength = 0, i;
}
function Ud(e, t, n) {
	t ||= 0, e.samples || (e.samples = [], e.lookup = []);
	var r = ~~e.resolution || 12, i = 1 / r, a = n ? t + n * 6 + 1 : e.length, o = e[t], s = e[t + 1], c = t ? t / 6 * r : 0, l = e.samples, u = e.lookup, d = (t ? e.minLength : vd) || vd, f = l[c + n * r - 1], p = t ? l[c - 1] : 0, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
	for (l.length = u.length = 0, h = t + 2; h < a; h += 6) {
		if (g = e[h + 4] - o, _ = e[h + 2] - o, v = e[h] - o, x = e[h + 5] - s, S = e[h + 3] - s, C = e[h + 1] - s, y = b = w = T = 0, hd(g) < .01 && hd(x) < .01 && hd(v) + hd(C) < .01) e.length > 8 && (e.splice(h, 6), h -= 6, a -= 6);
		else for (m = 1; m <= r; m++) D = i * m, E = 1 - D, y = b - (b = (D * D * g + 3 * E * (D * _ + E * v)) * D), w = T - (T = (D * D * x + 3 * E * (D * S + E * C)) * D), k = gd(w * w + y * y), k < d && (d = k), p += k, l[c++] = p;
		o += g, s += x;
	}
	if (f) for (f -= p; c < l.length; c++) l[c] += f;
	if (l.length && d) {
		if (e.totalLength = A = l[l.length - 1] || 0, e.minLength = d, A / d < 9999) for (k = O = 0, m = 0; m < A; m += d) u[k++] = l[O] < m ? ++O : O;
	} else e.totalLength = l[0] = 0;
	return t ? p - l[t / 2 - 1] : p;
}
function Wd(e, t) {
	for (var n, r, i = n = r = 0; i < e.length; i++) e[i].resolution = ~~t || 12, n += Ud(e[i]), r += e[i].length;
	return e.totalPoints = r, e.totalLength = n, e;
}
function Gd(e, t, n) {
	if (n <= 0 || n >= 1) return 0;
	var r = e[t], i = e[t + 1], a = e[t + 2], o = e[t + 3], s = e[t + 4], c = e[t + 5], l = e[t + 6], u = e[t + 7], d = r + (a - r) * n, f = a + (s - a) * n, p = i + (o - i) * n, m = o + (c - o) * n, h = d + (f - d) * n, g = p + (m - p) * n, _ = s + (l - s) * n, v = c + (u - c) * n;
	return f += (_ - f) * n, m += (v - m) * n, e.splice(t + 2, 4, Ed(d), Ed(p), Ed(h), Ed(g), Ed(h + (f - h) * n), Ed(g + (m - g) * n), Ed(f), Ed(m), Ed(_), Ed(v)), e.samples && e.samples.splice(t / 6 * e.resolution | 0, 0, 0, 0, 0, 0, 0, 0), 6;
}
function Kd(e, t, n, r) {
	n ||= {}, e.totalLength || Wd(e), (t < 0 || t > 1) && (t = Td(t));
	var i = 0, a = e[0], o, s, c, l, u, d, f;
	if (!t) f = d = i = 0, a = e[0];
	else if (t === 1) f = 1, i = e.length - 1, a = e[i], d = a.length - 8;
	else {
		if (e.length > 1) {
			for (c = e.totalLength * t, u = d = 0; (u += e[d++].totalLength) < c;) i = d;
			a = e[i], l = u - a.totalLength, t = (c - l) / (u - l) || 0;
		}
		o = a.samples, s = a.resolution, c = a.totalLength * t, d = a.lookup.length ? a.lookup[~~(c / a.minLength)] || 0 : Ad(o, c, t), l = d ? o[d - 1] : 0, u = o[d], u < c && (l = u, u = o[++d]), f = 1 / s * ((c - l) / (u - l) + d % s), d = ~~(d / s) * 6, r && f === 1 && (d + 6 < a.length ? (d += 6, f = 0) : i + 1 < e.length && (d = f = 0, a = e[++i]));
	}
	return n.t = f, n.i = d, n.path = e, n.segment = a, n.segIndex = i, n;
}
function qd(e, t, n, r) {
	var i = e[0], a = r || {}, o, s, c, l, u, d, f, p, m;
	if ((t < 0 || t > 1) && (t = Td(t)), i.lookup || Wd(e), e.length > 1) {
		for (c = e.totalLength * t, u = d = 0; (u += e[d++].totalLength) < c;) i = e[d];
		l = u - i.totalLength, t = (c - l) / (u - l) || 0;
	}
	return o = i.samples, s = i.resolution, c = i.totalLength * t, d = i.lookup.length ? i.lookup[t < 1 ? ~~(c / i.minLength) : i.lookup.length - 1] || 0 : Ad(o, c, t), l = d ? o[d - 1] : 0, u = o[d], u < c && (l = u, u = o[++d]), f = 1 / s * ((c - l) / (u - l) + d % s) || 0, m = 1 - f, d = ~~(d / s) * 6, p = i[d], a.x = Ed((f * f * (i[d + 6] - p) + 3 * m * (f * (i[d + 4] - p) + m * (i[d + 2] - p))) * f + p), a.y = Ed((f * f * (i[d + 7] - (p = i[d + 1])) + 3 * m * (f * (i[d + 5] - p) + m * (i[d + 3] - p))) * f + p), n && (a.angle = i.totalLength ? Vd(i, d, f >= 1 ? 1 - 1e-9 : f || 1e-9) : i.angle || 0), a;
}
function Jd(e, t, n, r, i, a, o) {
	for (var s = e.length, c, l, u, d, f; --s > -1;) for (c = e[s], l = c.length, u = 0; u < l; u += 2) d = c[u], f = c[u + 1], c[u] = d * t + f * r + a, c[u + 1] = d * n + f * i + o;
	return e._dirty = 1, e;
}
function Yd(e, t, n, r, i, a, o, s, c) {
	if (e !== s || t !== c) {
		n = hd(n), r = hd(r);
		var l = i % 360 * dd, u = md(l), d = pd(l), f = Math.PI, p = f * 2, m = (e - s) / 2, h = (t - c) / 2, g = u * m + d * h, _ = -d * m + u * h, v = g * g, y = _ * _, b = v / (n * n) + y / (r * r);
		b > 1 && (n = gd(b) * n, r = gd(b) * r);
		var x = n * n, S = r * r, C = (x * S - x * y - S * v) / (x * y + S * v);
		C < 0 && (C = 0);
		var w = (a === o ? -1 : 1) * gd(C), T = w * (n * _ / r), E = w * -(r * g / n), D = (e + s) / 2, O = (t + c) / 2, k = D + (u * T - d * E), A = O + (d * T + u * E), j = (g - T) / n, M = (_ - E) / r, N = (-g - T) / n, P = (-_ - E) / r, ee = j * j + M * M, F = (M < 0 ? -1 : 1) * Math.acos(j / gd(ee)), te = (j * P - M * N < 0 ? -1 : 1) * Math.acos((j * N + M * P) / gd(ee * (N * N + P * P)));
		isNaN(te) && (te = f), !o && te > 0 ? te -= p : o && te < 0 && (te += p), F %= p, te %= p;
		for (var ne = Math.ceil(hd(te) / (p / 4)), re = [], ie = te / ne, I = 4 / 3 * pd(ie / 2) / (1 + md(ie / 2)), ae = u * n, oe = d * n, se = d * -r, ce = u * r, le = 0; le < ne; le++) i = F + le * ie, g = md(i), _ = pd(i), j = md(i += ie), M = pd(i), re.push(g - I * _, _ + I * g, j + I * M, M - I * j, j, M);
		for (le = 0; le < re.length; le += 2) g = re[le], _ = re[le + 1], re[le] = g * ae + _ * se + k, re[le + 1] = g * oe + _ * ce + A;
		return re[le - 2] = s, re[le - 1] = c, re;
	}
}
function Xd(e) {
	var t = (e + "").replace(ld, function(e) {
		var t = +e;
		return t < 1e-4 && t > -1e-4 ? 0 : t;
	}).match(sd) || [], n = [], r = 0, i = 0, a = 2 / 3, o = t.length, s = 0, c = "ERROR: malformed path: " + e, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w = function(e, t, n, r) {
		v = (n - e) / 3, y = (r - t) / 3, h.push(e + v, t + y, n - v, r - y, n, r);
	};
	if (!e || !isNaN(t[0]) || isNaN(t[1])) return console.log(c), n;
	for (l = 0; l < o; l++) if (x = p, isNaN(t[l]) ? (p = t[l].toUpperCase(), m = p !== t[l]) : l--, d = +t[l + 1], f = +t[l + 2], m && (d += r, f += i), l || (g = d, _ = f), p === "M") h && (h.length < 8 ? --n.length : s += h.length, Od(h)), r = g = d, i = _ = f, h = [d, f], n.push(h), l += 2, p = "L";
	else if (p === "C") h ||= [0, 0], m || (r = i = 0), h.push(d, f, r + t[l + 3] * 1, i + t[l + 4] * 1, r += +t[l + 5], i += +t[l + 6]), l += 6;
	else if (p === "S") v = r, y = i, (x === "C" || x === "S") && (v += r - h[h.length - 4], y += i - h[h.length - 3]), m || (r = i = 0), h.push(v, y, d, f, r += +t[l + 3], i += +t[l + 4]), l += 4;
	else if (p === "Q") v = r + (d - r) * a, y = i + (f - i) * a, m || (r = i = 0), r += +t[l + 3], i += +t[l + 4], h.push(v, y, r + (d - r) * a, i + (f - i) * a, r, i), l += 4;
	else if (p === "T") v = r - h[h.length - 4], y = i - h[h.length - 3], h.push(r + v, i + y, d + (r + v * 1.5 - d) * a, f + (i + y * 1.5 - f) * a, r = d, i = f), l += 2;
	else if (p === "H") w(r, i, r = d, i), l += 1;
	else if (p === "V") w(r, i, r, i = d + (m ? i - r : 0)), l += 1;
	else if (p === "L" || p === "Z") p === "Z" && (d = g, f = _, h.closed = !0), (p === "L" || hd(r - d) > .5 || hd(i - f) > .5) && (w(r, i, d, f), p === "L" && (l += 2)), r = d, i = f;
	else if (p === "A") {
		if (S = t[l + 4], C = t[l + 5], v = t[l + 6], y = t[l + 7], u = 7, S.length > 1 && (S.length < 3 ? (y = v, v = C, u--) : (y = C, v = S.substr(2), u -= 2), C = S.charAt(1), S = S.charAt(0)), b = Yd(r, i, +t[l + 1], +t[l + 2], +t[l + 3], +S, +C, (m ? r : 0) + v * 1, (m ? i : 0) + y * 1), l += u, b) for (u = 0; u < b.length; u++) h.push(b[u]);
		r = h[h.length - 2], i = h[h.length - 1];
	} else console.log(c);
	return l = h.length, l < 6 ? (n.pop(), l = 0) : Od(h), n.totalPoints = s + l, n;
}
function Zd(e, t) {
	t === void 0 && (t = 1);
	for (var n = e[0], r = 0, i = [n, r], a = 2; a < e.length; a += 2) i.push(n, r, e[a], r = (e[a] - n) * t / 2, n = e[a], -r);
	return i;
}
function Qd(e, t) {
	hd(e[0] - e[2]) < 1e-4 && hd(e[1] - e[3]) < 1e-4 && (e = e.slice(2));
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
	for (d && (e.push(a, o), a = r, o = i, r = e[n - 2], i = e[n - 1], e.unshift(r, i), n += 4, u = [0, 0].concat(u)), t = t || t === 0 ? +t : 1, m = 2; m < n; m += 2) f = r, p = i, r = a, i = o, a = +e[m + 2], o = +e[m + 3], (r !== a || i !== o) && (h = c, g = l, c = a - r, l = o - i, u[m] ? s.push(r - (r - f) / 4, i - (i - p) / 4, r, i, r + (a - r) / 4, i + (o - i) / 4) : (_ = gd(h * h + g * g), v = gd(c * c + l * l), y = gd((c / v + h / _) ** 2 + (l / v + g / _) ** 2), b = (_ + v) * t * .25 / y, x = r - (r - f) * (_ ? b / _ : 0), S = r + (a - r) * (v ? b / v : 0), C = r - (x + ((S - x) * (_ * 3 / (_ + v) + .5) / 4 || 0)), w = i - (i - p) * (_ ? b / _ : 0), T = i + (o - i) * (v ? b / v : 0), E = i - (w + ((T - w) * (_ * 3 / (_ + v) + .5) / 4 || 0)), s.push(Ed(x + C), Ed(w + E), Ed(r), Ed(i), Ed(S + C), Ed(T + E))));
	return r !== a || i !== o || s.length < 4 ? s.push(Ed(a), Ed(o), Ed(a), Ed(o)) : s.length -= 2, s.length === 2 ? s.push(r, i, r, i, r, i) : d && (s.splice(0, 6), s.length -= 6), s.closed = d, s;
}
function $d(e) {
	bd(e[0]) && (e = [e]);
	for (var t = "", n = e.length, r, i = 0, a, o; i < n; i++) {
		for (o = e[i], t += "M" + Ed(o[0]) + "," + Ed(o[1]) + " C", r = o.length, a = 2; a < r; a++) t += Ed(o[a++]) + "," + Ed(o[a++]) + " " + Ed(o[a++]) + "," + Ed(o[a++]) + " " + Ed(o[a++]) + "," + Ed(o[a]) + " ";
		o.closed && (t += "z");
	}
	return t;
}
// node_modules/gsap/utils/matrix.js
var ef, tf, nf, rf, af, of, sf, cf, lf = "transform", uf = lf + "Origin", df, ff = function(e) {
	var t = e.ownerDocument || e;
	for (!(lf in e.style) && ("msTransform" in e.style) && (lf = "msTransform", uf = lf + "Origin"); t.parentNode && (t = t.parentNode););
	if (tf = window, sf = new Tf(), t) {
		ef = t, nf = t.documentElement, rf = t.body, cf = ef.createElementNS("http://www.w3.org/2000/svg", "g"), cf.style.transform = "none";
		var n = t.createElement("div"), r = t.createElement("div"), i = t && (t.body || t.firstElementChild);
		i && i.appendChild && (i.appendChild(n), n.appendChild(r), n.style.position = "static", n.style.transform = "translate3d(0,0,1px)", df = r.offsetParent !== n, i.removeChild(n));
	}
	return t;
}, pf = function(e) {
	for (var t, n; e && e !== rf;) n = e._gsap, n && n.uncache && n.get(e, "x"), n && !n.scaleX && !n.scaleY && n.renderTransform && (n.scaleX = n.scaleY = 1e-4, n.renderTransform(1, n), t ? t.push(n) : t = [n]), e = e.parentNode;
	return t;
}, mf = [], hf = [], gf = function() {
	return tf.pageYOffset || ef.scrollTop || nf.scrollTop || rf.scrollTop || 0;
}, _f = function() {
	return tf.pageXOffset || ef.scrollLeft || nf.scrollLeft || rf.scrollLeft || 0;
}, vf = function(e) {
	return e.ownerSVGElement || ((e.tagName + "").toLowerCase() === "svg" ? e : null);
}, yf = function e(t) {
	if (tf.getComputedStyle(t).position === "fixed") return !0;
	if (t = t.parentNode, t && t.nodeType === 1) return e(t);
}, bf = function e(t, n) {
	if (t.parentNode && (ef || ff(t))) {
		var r = vf(t), i = r ? r.getAttribute("xmlns") || "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", a = r ? n ? "rect" : "g" : "div", o = n === 2 ? 100 : 0, s = n === 3 ? 100 : 0, c = {
			position: "absolute",
			display: "block",
			pointerEvents: "none",
			margin: "0",
			padding: "0"
		}, l = ef.createElementNS ? ef.createElementNS(i.replace(/^https/, "http"), a) : ef.createElement(a);
		return n && (r ? (of ||= e(t), l.setAttribute("width", .01), l.setAttribute("height", .01), l.setAttribute("transform", "translate(" + o + "," + s + ")"), l.setAttribute("fill", "transparent"), of.appendChild(l)) : (af || (af = e(t), Object.assign(af.style, c)), Object.assign(l.style, c, {
			width: "0.1px",
			height: "0.1px",
			top: s + "px",
			left: o + "px"
		}), af.appendChild(l))), l;
	}
	throw "Need document and parent.";
}, xf = function(e) {
	for (var t = new Tf(), n = 0; n < e.numberOfItems; n++) t.multiply(e.getItem(n).matrix);
	return t;
}, Sf = function(e) {
	var t = e.getCTM(), n;
	return t || (n = e.style[lf], e.style[lf] = "none", e.appendChild(cf), t = cf.getCTM(), e.removeChild(cf), n ? e.style[lf] = n : e.style.removeProperty(lf.replace(/([A-Z])/g, "-$1").toLowerCase())), t || sf.clone();
}, Cf = function(e, t) {
	var n = vf(e), r = e === n, i = n ? mf : hf, a = e.parentNode, o = a && !n && a.shadowRoot && a.shadowRoot.appendChild ? a.shadowRoot : a, s, c, l, u, d, f;
	if (e === tf) return e;
	if (i.length || i.push(bf(e, 1), bf(e, 2), bf(e, 3)), s = n ? of : af, n) r ? (l = Sf(e), u = -l.e / l.a, d = -l.f / l.d, c = sf) : e.getBBox ? (l = e.getBBox(), c = e.transform ? e.transform.baseVal : {}, c = c.numberOfItems ? c.numberOfItems > 1 ? xf(c) : c.getItem(0).matrix : sf, u = c.a * l.x + c.c * l.y, d = c.b * l.x + c.d * l.y) : (c = new Tf(), u = d = 0), t && e.tagName.toLowerCase() === "g" && (u = d = 0), (r || !e.getBoundingClientRect().width ? n : a).appendChild(s), s.setAttribute("transform", "matrix(" + c.a + "," + c.b + "," + c.c + "," + c.d + "," + (c.e + u) + "," + (c.f + d) + ")");
	else {
		if (u = d = 0, df) for (c = e.offsetParent, l = e; (l &&= l.parentNode) && l !== c && l.parentNode;) (tf.getComputedStyle(l)[lf] + "").length > 4 && (u = l.offsetLeft, d = l.offsetTop, l = 0);
		if (f = tf.getComputedStyle(e), f.position !== "absolute" && f.position !== "fixed") for (c = e.offsetParent; a && a !== c;) u += a.scrollLeft || 0, d += a.scrollTop || 0, a = a.parentNode;
		l = s.style, l.top = e.offsetTop - d + "px", l.left = e.offsetLeft - u + "px", l[lf] = f[lf], l[uf] = f[uf], l.position = f.position === "fixed" ? "fixed" : "absolute", o.appendChild(s);
	}
	return s;
}, wf = function(e, t, n, r, i, a, o) {
	return e.a = t, e.b = n, e.c = r, e.d = i, e.e = a, e.f = o, e;
}, Tf = /*#__PURE__*/ function() {
	function e(e, t, n, r, i, a) {
		e === void 0 && (e = 1), t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 1), i === void 0 && (i = 0), a === void 0 && (a = 0), wf(this, e, t, n, r, i, a);
	}
	var t = e.prototype;
	return t.inverse = function() {
		var e = this.a, t = this.b, n = this.c, r = this.d, i = this.e, a = this.f, o = e * r - t * n || 1e-10;
		return wf(this, r / o, -t / o, -n / o, e / o, (n * a - r * i) / o, -(e * a - t * i) / o);
	}, t.multiply = function(e) {
		var t = this.a, n = this.b, r = this.c, i = this.d, a = this.e, o = this.f, s = e.a, c = e.c, l = e.b, u = e.d, d = e.e, f = e.f;
		return wf(this, s * t + l * r, s * n + l * i, c * t + u * r, c * n + u * i, a + d * t + f * r, o + d * n + f * i);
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
function Ef(e, t, n, r) {
	if (!e || !e.parentNode || (ef || ff(e)).documentElement === e) return new Tf();
	var i = pf(e), a = vf(e) ? mf : hf, o = Cf(e, n), s = a[0].getBoundingClientRect(), c = a[1].getBoundingClientRect(), l = a[2].getBoundingClientRect(), u = o.parentNode, d = !r && yf(e), f = new Tf((c.left - s.left) / 100, (c.top - s.top) / 100, (l.left - s.left) / 100, (l.top - s.top) / 100, s.left + (d ? 0 : _f()), s.top + (d ? 0 : gf()));
	if (u.removeChild(o), i) for (s = i.length; s--;) c = i[s], c.scaleX = c.scaleY = 0, c.renderTransform(1, c);
	return t ? f.inverse() : f;
}
// node_modules/gsap/MotionPathPlugin.js
var Df = "x,translateX,left,marginLeft,xPercent".split(","), Of = "y,translateY,top,marginTop,yPercent".split(","), kf = Math.PI / 180, Af, jf, Mf, Nf, Pf, Ff, If = function() {
	return Af || typeof window < "u" && (Af = window.gsap) && Af.registerPlugin && Af;
}, Lf = function(e, t, n, r) {
	for (var i = t.length, a = r === 2 ? 0 : r, o = 0; o < i; o++) e[a] = parseFloat(t[o][n]), r === 2 && (e[a + 1] = 0), a += 2;
	return e;
}, Rf = function(e, t, n) {
	return parseFloat(e._gsap.get(e, t, n || "px")) || 0;
}, zf = function(e) {
	for (var t = e[0], n = e[1], r = 2; r < e.length; r += 2) t = e[r] += t, n = e[r + 1] += n;
}, Bf = function(e, t, n, r, i, a, o, s, c) {
	return o.type === "cubic" ? t = [t] : (o.fromCurrent !== !1 && t.unshift(Rf(n, r, s), i ? Rf(n, i, c) : 0), o.relative && zf(t), t = [(i ? Qd : Zd)(t, o.curviness)]), t = a(Gf(t, n, o)), Kf(e, n, r, t, "x", s), i && Kf(e, n, i, t, "y", c), Wd(t, o.resolution || (o.curviness === 0 ? 20 : 12));
}, Vf = function(e) {
	return e;
}, Hf = /[-+\.]*\d+\.?(?:e-|e\+)?\d*/g, Uf = function(e, t, n) {
	var r = Ef(e), i = 0, a = 0, o;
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
}, Wf = function(e, t, n, r) {
	var i = Ef(e.parentNode, !0, !0), a = i.clone().multiply(Ef(t)), o = Uf(e, n, i), s = Uf(t, r, i), c = s.x, l = s.y, u;
	return a.e = a.f = 0, r === "auto" && t.getTotalLength && t.tagName.toLowerCase() === "path" && (u = t.getAttribute("d").match(Hf) || [], u = a.apply({
		x: +u[0],
		y: +u[1]
	}), c += u.x, l += u.y), u && (u = a.apply(t.getBBox()), c -= u.x, l -= u.y), a.e = c - o.x, a.f = l - o.y, a;
}, Gf = function(e, t, n) {
	var r = n.align, i = n.matrix, a = n.offsetX, o = n.offsetY, s = n.alignOrigin, c = e[0][0], l = e[0][1], u = Rf(t, "x"), d = Rf(t, "y"), f, p, m;
	return !e || !e.length ? Pd("M0,0L0,0") : (r && (r === "self" || (f = Nf(r)[0] || t) === t ? Jd(e, 1, 0, 0, 1, u - c, d - l) : (s && s[2] !== !1 ? Af.set(t, { transformOrigin: s[0] * 100 + "% " + s[1] * 100 + "%" }) : s = [Rf(t, "xPercent") / -100, Rf(t, "yPercent") / -100], p = Wf(t, f, s, "auto"), m = p.apply({
		x: c,
		y: l
	}), Jd(e, p.a, p.b, p.c, p.d, u + p.e - (m.x - p.e), d + p.f - (m.y - p.f)))), i ? Jd(e, i.a, i.b, i.c, i.d, i.e, i.f) : (a || o) && Jd(e, 1, 0, 0, 1, a || 0, o || 0), e);
}, Kf = function(e, t, n, r, i, a) {
	var o = t._gsap, s = o.harness, c = s && s.aliases && s.aliases[n], l = c && c.indexOf(",") < 0 ? c : n, u = e._pt = new jf(e._pt, t, l, 0, 0, Vf, 0, o.set(t, l, e));
	u.u = Mf(o.get(t, l, a)) || 0, u.path = r, u.pp = i, e._props.push(l);
}, qf = function(e, t) {
	return function(n) {
		return e || t !== 1 ? Hd(n, e, t) : n;
	};
}, Jf = {
	version: "3.15.1",
	name: "motionPath",
	register: function(e, t, n) {
		Af = e, Mf = Af.utils.getUnit, Nf = Af.utils.toArray, Pf = Af.core.getStyleSaver, Ff = Af.core.reverting || function() {}, jf = n;
	},
	init: function(e, t, n) {
		if (!Af) return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"), !1;
		(typeof t != "object" || t.style || !t.path) && (t = { path: t });
		var r = [], i = t, a = i.path, o = i.autoRotate, s = i.unitX, c = i.unitY, l = i.x, u = i.y, d = a[0], f = qf(t.start, "end" in t ? t.end : 1), p, m;
		if (this.rawPaths = r, this.target = e, this.tween = n, this.styles = Pf && Pf(e, "transform"), (this.rotate = o || o === 0) && (this.rOffset = parseFloat(o) || 0, this.radians = !!t.useRadians, this.rProp = t.rotation || "rotation", this.rSet = e._gsap.set(e, this.rProp, this), this.ru = Mf(e._gsap.get(e, this.rProp)) || 0), Array.isArray(a) && !("closed" in a) && typeof d != "number") {
			for (m in d) !l && ~Df.indexOf(m) ? l = m : !u && ~Of.indexOf(m) && (u = m);
			for (m in l && u ? r.push(Bf(this, Lf(Lf([], a, l, 0), a, u, 1), e, l, u, f, t, s || Mf(a[0][l]), c || Mf(a[0][u]))) : l = u = 0, d) m !== l && m !== u && r.push(Bf(this, Lf([], a, m, 2), e, m, 0, f, t, Mf(a[0][m])));
		} else p = f(Gf(Pd(t.path), e, t)), Wd(p, t.resolution), r.push(p), Kf(this, e, t.x || "x", p, "x", t.unitX || "px"), Kf(this, e, t.y || "y", p, "y", t.unitY || "px");
		n.vars.immediateRender && this.render(n.progress(), this);
	},
	render: function(e, t) {
		var n = t.rawPaths, r = n.length, i = t._pt;
		if (t.tween._time || !Ff()) {
			for (e > 1 ? e = 1 : e < 0 && (e = 0); r--;) qd(n[r], e, !r && t.rotate, n[r]);
			for (; i;) i.set(i.t, i.p, i.path[i.pp] + i.u, i.d, e), i = i._next;
			t.rotate && t.rSet(t.target, t.rProp, n[0].angle * (t.radians ? kf : 1) + t.rOffset + t.ru, t, e);
		} else t.styles.revert();
	},
	getLength: function(e) {
		return Wd(Pd(e)).totalLength;
	},
	sliceRawPath: Hd,
	getRawPath: Pd,
	pointsToSegment: Qd,
	stringToRawPath: Xd,
	rawPathToString: $d,
	transformRawPath: Jd,
	getGlobalMatrix: Ef,
	getPositionOnPath: qd,
	cacheRawPathMeasurements: Wd,
	convertToPath: function(e, t) {
		return Nf(e).map(function(e) {
			return Bd(e, t !== !1);
		});
	},
	convertCoordinates: function(e, t, n) {
		var r = Ef(t, !0, !0).multiply(Ef(e));
		return n ? r.apply(n) : r;
	},
	getAlignMatrix: Wf,
	getRelativePosition: function(e, t, n, r) {
		var i = Wf(e, t, n, r);
		return {
			x: i.e,
			y: i.f
		};
	},
	arrayToRawPath: function(e, t) {
		t ||= {};
		var n = Lf(Lf([], e, t.x || "x", 0), e, t.y || "y", 1);
		return t.relative && zf(n), [t.type === "cubic" ? n : Qd(n, t.curviness)];
	}
};
If() && Af.registerPlugin(Jf);
// node_modules/lenis/dist/lenis.mjs
var Yf = "1.3.29";
function Xf(e, t, n) {
	return Math.max(e, Math.min(t, n));
}
function Zf(e, t, n) {
	return (1 - n) * e + n * t;
}
function Qf(e, t, n, r) {
	return Zf(e, t, 1 - Math.exp(-n * r));
}
function $f(e, t) {
	return (e % t + t) % t;
}
var ep = .5, tp = class {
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
			let n = Xf(0, this.currentTime / this.duration, 1);
			t = n >= 1;
			let r = t ? 1 : this.easing(n);
			this.value = this.from + (this.to - this.from) * r;
		} else this.lerp ? (this.value = Qf(this.value, this.to, this.lerp * 60, e), Math.abs(this.to - this.value) < ep && (this.value = this.to, t = !0)) : (this.value = this.to, t = !0);
		t && this.stop(), this.onUpdate?.(this.value, t);
	}
	stop() {
		this.isRunning = !1;
	}
	fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
		this.from = this.value = e, this.to = t, this.lerp = n, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a?.(), this.onUpdate = o;
	}
};
function np(e, t) {
	let n;
	return function(...r) {
		clearTimeout(n), n = setTimeout(() => {
			n = void 0, e.apply(this, r);
		}, t);
	};
}
var rp = class {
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
		this.wrapper = e, this.content = t, n && (this.debouncedResize = np(this.resize, r), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize();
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
}, ip = class {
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
}, ap = 100 / 6, op = { passive: !1 };
function sp(e, t) {
	return e === 1 ? ap : e === 2 ? t : 1;
}
var cp = class {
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
	emitter = new ip();
	constructor(e, t = {
		wheelMultiplier: 1,
		touchMultiplier: 1
	}) {
		this.element = e, this.options = t, window.addEventListener("resize", this.onWindowResize), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, op), this.element.addEventListener("touchstart", this.onTouchStart, op), this.element.addEventListener("touchmove", this.onTouchMove, op), this.element.addEventListener("touchend", this.onTouchEnd, op);
	}
	on(e, t) {
		return this.emitter.on(e, t);
	}
	destroy() {
		this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize), this.element.removeEventListener("wheel", this.onWheel, op), this.element.removeEventListener("touchstart", this.onTouchStart, op), this.element.removeEventListener("touchmove", this.onTouchMove, op), this.element.removeEventListener("touchend", this.onTouchEnd, op);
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
		let { deltaX: t, deltaY: n, deltaMode: r } = e, i = sp(r, this.window.width), a = sp(r, this.window.height);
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
}, lp = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)), up = /* @__PURE__ */ new WeakMap(), dp = class e {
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
	animate = new tp();
	emitter = new ip();
	dimensions;
	virtualScroll;
	static get(e) {
		return up.get(e);
	}
	constructor({ wrapper: e = window, content: t = document.documentElement, eventsTarget: n = e, smoothWheel: r = !0, syncTouch: i = !1, syncTouchLerp: a = .075, touchInertiaExponent: o = 1.7, duration: s, easing: c, lerp: l = .1, infinite: u = !1, orientation: d = "vertical", gestureOrientation: f = d === "horizontal" ? "both" : "vertical", touchMultiplier: p = 1, wheelMultiplier: m = 1, autoResize: h = !0, prevent: g, virtualScroll: _, overscroll: v = !0, autoRaf: y = !1, anchors: b = !1, autoToggle: x = !1, allowNestedScroll: S = !1, __experimental__naiveDimensions: C = !1, naiveDimensions: w = C, stopInertiaOnNavigate: T = !1, respectReducedMotion: E = !0 } = {}) {
		window.lenisVersion = Yf, window.lenis || (window.lenis = {}), window.lenis.version = Yf, d === "horizontal" && (window.lenis.horizontal = !0), i === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), e && e !== document.documentElement || (e = window), typeof s == "number" && typeof c != "function" ? c = lp : typeof c == "function" && typeof s != "number" && (s = 1), this.options = {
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
		}, this.dimensions = new rp(e, t, { autoResize: h }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: !0 }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown), this.virtualScroll = new cp(n, {
			touchMultiplier: p,
			wheelMultiplier: m
		}), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener("transitionend", this.onTransitionEnd)), up.set(this.rootElement, this), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
	}
	destroy() {
		for (let e of this.nestedInstances) e.destroy();
		this.nestedInstances.clear(), up.get(this.rootElement) === this && up.delete(this.rootElement), this.emitter.destroy(), this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, { capture: !0 }), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick), this.options.autoToggle && this.rootElement.removeEventListener("transitionend", this.onTransitionEnd), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId);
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
			} else f = Xf(0, f, this.limit);
			f === this.targetScroll ? (c?.(this), l?.(this)) : (this.userData = d ?? {}, n ? (this.animatedScroll = this.targetScroll = f, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), l?.(this), this.userData = {}, requestAnimationFrame(() => {
				this.dispatchScrollendEvent();
			})) : (i || (this.targetScroll = f), typeof o == "number" && typeof s != "function" ? s = lp : typeof s == "function" && typeof o != "number" && (o = 1), this.animate.fromTo(this.animatedScroll, f, {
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
		return !(up.has(e) || e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement || e.isContentEditable);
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
		return this.options.infinite ? $f(this.animatedScroll, this.limit) : this.animatedScroll;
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
Y.registerPlugin($, Jf), Y.defaults({
	ease: "power3.out",
	duration: .85
});
var fp = "bakebyte-arc-splash-v1";
function pp(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function mp(e) {
	if (e.dataset.maskedRevealReady === "true") return;
	let t = (e.textContent || "").trim().replace(/\s+/g, " ");
	t && (e.setAttribute("aria-label", t), e.innerHTML = t.split(/(\s+)/).map((e) => e.trim() ? `<span class="word-mask" aria-hidden="true"><span class="word">${pp(e)}</span></span>` : e).join(""), e.dataset.maskedRevealReady = "true", e.classList.add("is-split"));
}
function hp(e, t, n = !1) {
	let r = window.matchMedia("(prefers-reduced-motion: reduce)").matches, i = document.querySelector(".brand-logo"), a = document.querySelector(".brand"), o = !1;
	try {
		o = !!sessionStorage.getItem(fp);
	} catch {
		o = !1;
	}
	if (r || o && !n) return document.documentElement.classList.remove("is-splash-pending"), e.hidden = !0, t(), () => {};
	let s = e.querySelector(".splash-logo"), c = e.querySelector(".splash-ring circle.arc"), l = e.querySelectorAll(".splash-word"), u = e.querySelector(".splash-tagline"), d = e.querySelector(".splash-progress > span"), f = e.querySelector(".splash-backdrop"), p = e.querySelector(".splash-skip");
	if (!s || !i) return document.documentElement.classList.remove("is-splash-pending"), e.hidden = !0, t(), () => {};
	let m = !1, h = null, g = 0, _ = () => {
		if (!m) {
			m = !0, window.clearTimeout(g), h?.kill(), e.hidden = !0, a && Y.set(a, { clearProps: "opacity" }), i && Y.set(i, { clearProps: "opacity" }), Y.set(s, { clearProps: "transform,opacity" }), f && Y.set(f, { clearProps: "opacity" });
			try {
				sessionStorage.setItem(fp, "1");
			} catch {}
			document.body.style.overflow = "", t();
		}
	};
	e.hidden = !1, document.documentElement.classList.remove("is-splash-pending"), document.body.style.overflow = "hidden", i && Y.set(i, { opacity: 0 }), f && Y.set(f, { opacity: 1 }), Y.set(s, {
		x: 0,
		y: 0,
		scale: .84,
		opacity: 0,
		rotation: -3
	}), Y.set(l, {
		yPercent: 110,
		opacity: 0
	}), u && Y.set(u, {
		y: 12,
		opacity: 0
	}), d && Y.set(d, { scaleX: 0 }), p && Y.set(p, { opacity: 1 });
	let v = 465;
	if (c) {
		let e = Number(c.getAttribute("r") || 74);
		v = 2 * Math.PI * e, Y.set(c, {
			strokeDasharray: v,
			strokeDashoffset: v,
			opacity: 1
		});
	}
	let y = () => _();
	p?.addEventListener("click", y), g = window.setTimeout(_, 4800);
	let b = Y.timeline({ onComplete: () => {
		if (m) return;
		let e = s.getBoundingClientRect(), t = i.getBoundingClientRect(), n = e.left + e.width / 2, r = e.top + e.height / 2, a = t.left + t.width / 2, o = t.top + t.height / 2, g = a - n, v = o - r, y = t.width / Math.max(e.width, 1), b = g * .12 + 120, x = v * .55, S = Y.timeline({ onComplete: _ });
		h = S, S.to([
			l,
			u,
			d?.parentElement,
			c?.parentElement,
			p
		].filter(Boolean), {
			opacity: 0,
			duration: .28,
			ease: "power2.out"
		}, 0), f && S.to(f, {
			opacity: 0,
			duration: .72,
			ease: "power2.inOut"
		}, .18), S.to(s, {
			duration: .92,
			ease: "power3.inOut",
			scale: y,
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
						x: g,
						y: v
					}
				],
				curviness: 1.35,
				autoRotate: !1
			}
		}, .04), S.to(i, {
			opacity: 1,
			duration: .16,
			ease: "none"
		}, .84);
	} });
	return h = b, b.to(s, {
		opacity: 1,
		scale: 1,
		rotation: 0,
		duration: .68,
		ease: "power4.out"
	}), c && b.to(c, {
		strokeDashoffset: 0,
		duration: .92,
		ease: "power3.inOut"
	}, .08), b.to(l, {
		yPercent: 0,
		opacity: 1,
		duration: .66,
		stagger: .1,
		ease: "power4.out"
	}, .26), u && b.to(u, {
		y: 0,
		opacity: 1,
		duration: .55,
		ease: "power3.out"
	}, .45), d && b.to(d, {
		scaleX: 1,
		duration: .95,
		ease: "power2.inOut"
	}, .18), b.to({}, { duration: .24 }), () => {
		window.clearTimeout(g), p?.removeEventListener("click", y), h?.kill(), document.body.style.overflow = "";
	};
}
function gp() {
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
		t.matches ? Y.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
			autoAlpha: 1,
			clearProps: "all"
		}) : (document.querySelectorAll("[data-masked-reveal]").forEach((e) => {
			mp(e);
			let t = e.querySelectorAll(".word"), n = !!e.closest(".hero");
			Y.set(e, { autoAlpha: 1 }), n ? Y.fromTo(t, {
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
			}) : Y.fromTo(t, {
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
		}), Y.utils.toArray("[data-reveal-group]").forEach((e) => {
			let t = e.querySelectorAll("[data-reveal-item]");
			t.length && Y.fromTo(t, {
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
		}), Y.utils.toArray("[data-reveal]").forEach((e) => {
			let t = !!e.closest(".hero"), n = Number(e.dataset.revealDelay || 0);
			t ? Y.fromTo(e, {
				y: 20,
				autoAlpha: 0
			}, {
				y: 0,
				autoAlpha: 1,
				duration: .78,
				delay: n,
				ease: "power3.out",
				onComplete: () => e.classList.add("is-revealed")
			}) : Y.fromTo(e, {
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
		}), Y.utils.toArray("[data-image-reveal]").forEach((e) => {
			let t = e.querySelector("img"), n = !!e.closest(".hero"), r = Y.timeline(n ? { delay: .1 } : { scrollTrigger: {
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
		}), Y.utils.toArray("[data-parallax-image]").forEach((e) => {
			let t = e.closest("[data-parallax-section]") || e.parentElement || e;
			Y.to(e, {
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
			let n = Number(t.dataset.magnetic || .15), r = Y.quickTo(t, "x", {
				duration: .4,
				ease: "power3.out"
			}), i = Y.quickTo(t, "y", {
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
		}), $.refresh());
	};
	t.matches || (i = new dp({
		lerp: .08,
		smoothWheel: !0,
		wheelMultiplier: .9,
		anchors: !0
	}), i.on("scroll", $.update), a = (e) => i?.raf(e * 1e3), Y.ticker.add(a), Y.ticker.lagSmoothing(0));
	let s = document.querySelector(".splash-screen"), c = !1, l = () => {
		c || (c = !0, o());
	};
	s ? e.push(hp(s, l, !1)) : l();
	let u = document.querySelector("[data-replay-splash]");
	if (u && s) {
		let t = () => {
			window.scrollTo({
				top: 0,
				behavior: "auto"
			}), hp(s, () => $.refresh(), !0);
		};
		u.addEventListener("click", t), e.push(() => u.removeEventListener("click", t));
	}
	document.fonts && document.fonts.ready && document.fonts.ready.then(() => $.refresh());
	let d = (e) => {
		e.matches && (a && Y.ticker.remove(a), i?.destroy(), i = null, $.getAll().forEach((e) => e.kill(!0)), Y.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
			autoAlpha: 1,
			clearProps: "all"
		}), s && (s.hidden = !0));
	};
	t.addEventListener("change", d);
	let f = (e) => {
		e.persisted || (a && Y.ticker.remove(a), i?.destroy(), $.getAll().forEach((e) => e.kill()));
	};
	return window.addEventListener("pagehide", f), e.push(() => {
		t.removeEventListener("change", d), window.removeEventListener("pagehide", f), a && Y.ticker.remove(a), i?.destroy(), $.getAll().forEach((e) => e.kill());
	}), () => {
		e.forEach((e) => e());
	};
}
// src/main.tsx
var _p = document.querySelector("#tile-transition-root");
_p || (_p = document.createElement("div"), _p.id = "tile-transition-root", document.body.appendChild(_p)), (0, v.createRoot)(_p).render(/* @__PURE__ */ (0, x.jsx)(od, {}));
var vp = document.querySelector("#best-designs-stream-root");
vp && (0, v.createRoot)(vp).render(/* @__PURE__ */ (0, x.jsx)(mn, {}));
var yp = document.querySelector("#home-timeline-root");
yp && (0, v.createRoot)(yp).render(/* @__PURE__ */ (0, x.jsx)(ed, {}));
var bp = document.querySelector("#step-stack-root");
bp && (0, v.createRoot)(bp).render(/* @__PURE__ */ (0, x.jsx)(Cn, {}));
var xp = document.querySelector("#gallery-root");
xp && (0, v.createRoot)(xp).render(/* @__PURE__ */ (0, x.jsx)(C, {}));
var Sp = document.querySelector("#collections-root");
Sp && (0, v.createRoot)(Sp).render(/* @__PURE__ */ (0, x.jsx)(ln, {}));
var Cp = document.querySelector("#inquiry-root");
Cp && (0, v.createRoot)(Cp).render(/* @__PURE__ */ (0, x.jsx)(Jt, {}));
var wp = gp();
window.addEventListener("pagehide", (e) => {
	e.persisted || wp();
});
