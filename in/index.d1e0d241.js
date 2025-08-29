import {r as e, o as n, l as t, p as o, a, b as s, c as i, d as c, e as l, t as r, g as d, w as u, f, h as g} from "./vendor.b9da44e9.js";
const h = async()=>{
    const e = window.location.host.indexOf("link.tbmiao.dpdns.org") >= 0 ? "https://lf3-config.bytetcc.com/obj/tcc-config-web/tcc-v2-data-toutiao.fe.xitu_juejin_cn_web-default" : "https://tosv-boe.byted.org/obj/tcc-config-web-boe/tcc-v2-data-toutiao.fe.xitu_juejin_cn_web-default";
    return await fetch(e).then((e=>{
        if (e.ok)
            return e.json();
        console.error("tcc config fetch error")
    }
    ))
}
;
const p = {
    setup() {
        const o = d()
          , a = e(!1)
          , s = e(!1)
          , i = new URLSearchParams(window.location.search).get("target");
        n((async()=>{
            var e;
            try {
                const t = (await h()).data.juejin_link_black_domain_list;
                if (t && i) {
                    const o = JSON.parse(t).list;
                    try {
                        const n = null == (e = decodeURIComponent(i).match(/[a-zA-Z0-9][a-zA-Z0-9-_.]+\.[a-zA-Z]+/)) ? void 0 : e[0];
                        o.includes(n) && (c.value = "#")
                    } catch (n) {
                        console.error("Invalid URL:", n)
                    }
                }
                "#" !== c.value && fetch("/api/verify", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        url: i
                    })
                }).then((e=>{
                    e.json().then((e=>{
                        console.log("test", e);
                        let n = Number(e.Risk);
                        5 !== n && 9 !== n || (c.value = "#")
                    }
                    ))
                }
                ))
            } catch (t) {
                console.error("Error setting tcc config:", t)
            }
        }
        ));
        const c = e(t(i, null, {
            bid: "2608",
            region: "cn",
            reportOnly: !1,
            logType: "js.window.location",
            mode: "black",
            blackConfig: "{}",
            configMode: "merge",
            isCloseSSRReport: !1,
            urlLimit: -1,
            isSaveValidUrl: !1
        }))
          , l = e("44px");
        return n((()=>{
            o.refs.link.getBoundingClientRect().height > 50 && (s.value = !0)
        }
        )),
        {
            isUnfold: a,
            showUnfold: s,
            targetLink: c,
            maxHeight: l,
            unfold: ()=>{
                l.value = "none",
                s.value = !1
            }
            ,
            gotoLink: ()=>{
                window.location.href = "#" === c.value ? "https://link.tbmiao.dpdns.org" : c.value
            }
        }
    }
}
  , b = u();
o("data-v-d9fe1198");
const j = {
    class: "middle-page"
}
  , v = c("img", {
    class: "logo",
    src: "https://tbmiao.dpdns.org/in/avatar.png"
}, null, -1)
  , k = {
    class: "content"
}
  , w = c("p", {
    class: "title"
}, "即将离开AUNyaの小窝，请注意账号财产安全", -1)
  , m = {
    class: "link-container"
}
  , _ = {
    key: 0,
    class: "ellipsis"
}
  , y = f(" ...");
a();
const L = b(((e,n,t,o,a,d)=>(s(),
i("div", j, [v, c("div", k, [w, c("div", m, [c("div", {
    class: "link-content",
    style: {
        maxHeight: o.maxHeight
    }
}, [o.showUnfold ? (s(),
i("span", _, [y, c("span", {
    class: "unfold",
    onClick: n[1] || (n[1] = (...e)=>o.unfold && o.unfold(e))
}, "展开")])) : l("", !0), c("p", {
    style: {
        margin: "0px"
    },
    ref: "link"
}, r("#" === o.targetLink ? "检测到非法链接，已禁止访问" : o.targetLink), 513)], 4)]), c("button", {
    class: "btn",
    onClick: n[2] || (n[2] = (...e)=>o.gotoLink && o.gotoLink(e))
}, r("#" === o.targetLink ? "返回首页" : "继续访问"), 1)])]))));
p.render = L,
p.__scopeId = "data-v-d9fe1198";
g(p).mount("#app");
