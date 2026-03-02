import { useState } from 'react'
import './index.css'
import { products, categories, banners, navItems } from './data'
import type { Product } from './data'

// ── Cart Context ──────────────────────────────────────────────────────────────
type CartItem = { product: Product; qty: number }
const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([])
  const add = (p: Product) => setCart(c => {
    const ex = c.find(i => i.product.id === p.id)
    return ex ? c.map(i => i.product.id === p.id ? {...i, qty: i.qty+1} : i) : [...c, {product:p, qty:1}]
  })
  const remove = (id: number) => setCart(c => c.filter(i => i.product.id !== id))
  const update = (id: number, qty: number) => {
    if (qty < 1) remove(id)
    else setCart(c => c.map(i => i.product.id === id ? {...i, qty} : i))
  }
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)
  return { cart, add, remove, update, total, count }
}

// ── Product Card ─────────────────────────────────────────────────────────────
const ProductCard = ({ p, onDetail, onAdd }: { p: Product; onDetail: ()=>void; onAdd: ()=>void }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm active:scale-95 transition-transform cursor-pointer" onClick={onDetail}>
    <div className="w-full h-40 flex items-center justify-center text-6xl" style={{background:p.bg}}>{p.emoji}</div>
    <div className="p-2">
      <div className="text-xs text-gray-800 leading-snug line-clamp-2 mb-1 h-8">{p.title}</div>
      <div className="flex flex-wrap gap-1 mb-1">
        {p.tags.slice(0,2).map(t => <span key={t} className="text-[10px] bg-orange-50 text-orange-500 px-1 rounded">{t}</span>)}
      </div>
      <div className="flex items-end justify-between mt-1">
        <div>
          <span className="text-red-500 font-bold text-sm">¥{p.price}</span>
          <span className="text-gray-400 text-xs line-through ml-1">¥{p.originalPrice}</span>
        </div>
        <button className="w-6 h-6 bg-orange-500 rounded-full text-white text-lg leading-none flex items-center justify-center shadow active:bg-orange-600"
          onClick={e => { e.stopPropagation(); onAdd() }}>+</button>
      </div>
      <div className="text-[10px] text-gray-400 mt-1">已售{p.sales > 9999 ? (p.sales/10000).toFixed(1)+'万' : p.sales}件</div>
    </div>
  </div>
)

// ── Home Page ─────────────────────────────────────────────────────────────────
const HomePage = ({ onDetail, onAdd }: { onDetail:(p:Product)=>void; onAdd:(p:Product)=>void }) => {
  const [bannerIdx, setBannerIdx] = useState(0)
  const [search, setSearch] = useState('')
  const filtered = search ? products.filter(p => p.title.includes(search) || p.category.includes(search)) : products

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-orange-500 px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-white rounded-full px-3 py-1.5 flex items-center gap-2">
            <span className="text-gray-400 text-sm">🔍</span>
            <input className="flex-1 text-sm outline-none bg-transparent" placeholder="搜索商品、店铺"
              value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <button className="text-white text-sm font-medium px-2 whitespace-nowrap">搜索</button>
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="relative overflow-hidden h-36 mx-3 mt-3 rounded-2xl">
        {banners.map((b, i) => (
          <div key={b.id} className={`absolute inset-0 flex flex-col justify-center px-5 transition-all duration-500 ${i===bannerIdx?'opacity-100':'opacity-0'}`}
            style={{background:b.bg}}>
            <div className="text-3xl mb-1">{b.emoji}</div>
            <div className="text-white font-bold text-xl">{b.title}</div>
            <div className="text-white/80 text-sm mt-0.5">{b.subtitle}</div>
          </div>
        ))}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {banners.map((_,i)=><button key={i} onClick={()=>setBannerIdx(i)}
            className={`rounded-full transition-all ${i===bannerIdx?'w-4 h-1.5 bg-white':'w-1.5 h-1.5 bg-white/50'}`}/>)}
        </div>
      </div>

      {/* Categories */}
      <div className="mx-3 mt-3 bg-white rounded-2xl p-3">
        <div className="grid grid-cols-5 gap-y-3">
          {categories.map(c => (
            <div key={c.id} className="flex flex-col items-center gap-1 cursor-pointer active:opacity-70">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background:c.color+'22'}}>
                <span>{c.emoji}</span>
              </div>
              <span className="text-[11px] text-gray-600">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale */}
      <div className="mx-3 mt-3 bg-white rounded-2xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-red-500 text-sm">⚡ 限时秒杀</span>
          <span className="text-xs text-gray-400">距结束 02:34:51 &gt;</span>
        </div>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {products.slice(0,6).map(p => (
            <div key={p.id} className="flex-shrink-0 w-20 cursor-pointer" onClick={()=>onDetail(p)}>
              <div className="w-full h-20 rounded-xl flex items-center justify-center text-3xl" style={{background:p.bg}}>{p.emoji}</div>
              <div className="text-center text-red-500 font-bold text-sm mt-1">¥{p.price}</div>
              <div className="text-center text-gray-400 text-[10px] line-through">¥{p.originalPrice}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-3 mt-3">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-gray-800 text-sm">✨ {search ? '搜索结果' : '猜你喜欢'}</span>
          {search && <span className="text-xs text-gray-400">共{filtered.length}件商品</span>}
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400">暂无相关商品 😅</div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {filtered.map(p => <ProductCard key={p.id} p={p} onDetail={()=>onDetail(p)} onAdd={()=>onAdd(p)} />)}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Category Page ─────────────────────────────────────────────────────────────
const CategoryPage = ({ onDetail, onAdd }: { onDetail:(p:Product)=>void; onAdd:(p:Product)=>void }) => {
  const [active, setActive] = useState('手机数码')
  const cats = [...new Set(products.map(p => p.category))]
  const filtered = products.filter(p => p.category === active)
  return (
    <div className="flex h-full pb-20">
      <div className="w-20 bg-gray-50 overflow-y-auto fixed left-0 top-0 bottom-0 pt-0" style={{maxWidth:'80px'}}>
        {cats.map(c => (
          <div key={c} onClick={()=>setActive(c)}
            className={`py-3 px-2 text-xs text-center cursor-pointer border-l-2 ${active===c?'bg-white border-orange-500 text-orange-500 font-bold':'border-transparent text-gray-600'}`}>
            {c}
          </div>
        ))}
      </div>
      <div className="ml-20 flex-1 overflow-y-auto p-2">
        <h3 className="text-sm font-bold text-gray-700 mb-2 px-1">{active}</h3>
        <div className="grid grid-cols-2 gap-2">
          {filtered.map(p => <ProductCard key={p.id} p={p} onDetail={()=>onDetail(p)} onAdd={()=>onAdd(p)} />)}
        </div>
      </div>
    </div>
  )
}

// ── Cart Page ─────────────────────────────────────────────────────────────────
const CartPage = ({ cart, update, remove, total }: any) => (
  <div className="pb-32">
    <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b border-gray-100">
      <h2 className="text-lg font-bold text-gray-800">购物车 ({cart.length})</h2>
    </div>
    {cart.length === 0 ? (
      <div className="flex flex-col items-center justify-center pt-20 text-gray-400">
        <div className="text-6xl mb-4">🛒</div>
        <div className="text-sm">购物车空空如也，快去逛逛吧</div>
      </div>
    ) : (
      <>
        <div className="p-3 space-y-2">
          {cart.map(({ product: p, qty }: any) => (
            <div key={p.id} className="bg-white rounded-xl p-3 flex items-start gap-3 shadow-sm">
              <div className="w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center text-4xl" style={{background:p.bg}}>{p.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-800 line-clamp-2 mb-1">{p.title}</div>
                <div className="text-red-500 font-bold text-sm">¥{p.price}</div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-1 py-0.5">
                    <button className="w-6 h-6 text-orange-500 font-bold text-lg leading-none" onClick={()=>update(p.id,qty-1)}>−</button>
                    <span className="text-sm font-medium w-6 text-center">{qty}</span>
                    <button className="w-6 h-6 text-orange-500 font-bold text-lg leading-none" onClick={()=>update(p.id,qty+1)}>+</button>
                  </div>
                  <button className="text-xs text-gray-400" onClick={()=>remove(p.id)}>删除</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="fixed bottom-16 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <span className="text-xs text-gray-500">合计：</span>
            <span className="text-red-500 font-bold text-lg">¥{total.toFixed(2)}</span>
          </div>
          <button className="bg-orange-500 text-white px-8 py-2.5 rounded-full font-bold text-sm active:bg-orange-600">去结算</button>
        </div>
      </>
    )}
  </div>
)

// ── Product Detail ────────────────────────────────────────────────────────────
const DetailPage = ({ p, onBack, onAdd }: { p: Product; onBack:()=>void; onAdd:()=>void }) => (
  <div className="pb-24 bg-gray-50 min-h-screen">
    <div className="sticky top-0 z-10 bg-white flex items-center px-3 py-3 gap-3 shadow-sm">
      <button onClick={onBack} className="text-gray-600 text-xl">←</button>
      <span className="flex-1 text-center text-sm text-gray-600">商品详情</span>
      <span className="text-gray-600">⋯</span>
    </div>
    <div className="w-full h-72 flex items-center justify-center text-8xl" style={{background:p.bg}}>{p.emoji}</div>
    <div className="bg-white px-4 py-3 mb-2">
      <div className="flex items-end gap-2 mb-2">
        <span className="text-red-500 font-bold text-2xl">¥{p.price}</span>
        <span className="text-gray-400 text-sm line-through">¥{p.originalPrice}</span>
        <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded ml-auto">省¥{p.originalPrice-p.price}</span>
      </div>
      <div className="text-gray-900 text-sm font-medium leading-snug mb-3">{p.title}</div>
      <div className="flex gap-2 flex-wrap">
        {p.tags.map(t => <span key={t} className="text-xs bg-orange-50 text-orange-500 px-2 py-0.5 rounded-full border border-orange-200">{t}</span>)}
      </div>
    </div>
    <div className="bg-white px-4 py-3 mb-2">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-gray-800 font-bold text-sm">🏪 {p.shop}</span>
        <span className="text-xs text-gray-400 ml-auto">⭐ {p.rating}</span>
        <button className="text-xs text-orange-500 border border-orange-300 px-2 py-0.5 rounded-full">进店</button>
      </div>
      <div className="text-xs text-gray-500">已售 {p.sales.toLocaleString()} 件</div>
    </div>
    <div className="bg-white px-4 py-3 mb-2">
      <div className="text-sm font-bold text-gray-800 mb-2">📝 商品详情</div>
      <div className="text-sm text-gray-600 leading-relaxed">{p.desc}</div>
    </div>
    <div className="fixed bottom-16 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-100 px-4 py-2 flex gap-3 items-center">
      <div className="flex flex-col items-center flex-shrink-0">
        <span className="text-xl">🏠</span>
        <span className="text-[10px] text-gray-500">店铺</span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0">
        <span className="text-xl">🛒</span>
        <span className="text-[10px] text-gray-500">购物车</span>
      </div>
      <button onClick={onAdd} className="flex-1 bg-yellow-400 text-gray-900 py-2.5 rounded-full font-bold text-sm">加入购物车</button>
      <button onClick={onAdd} className="flex-1 bg-orange-500 text-white py-2.5 rounded-full font-bold text-sm">立即购买</button>
    </div>
  </div>
)

// ── Profile Page ──────────────────────────────────────────────────────────────
const ProfilePage = () => {
  const orders = [
    { icon:"💳", label:"待付款" }, { icon:"📦", label:"待发货" },
    { icon:"🚚", label:"待收货" }, { icon:"⭐", label:"待评价" }, { icon:"🔄", label:"退款/售后" }
  ]
  const services = [
    ["🎁","领券中心"], ["💰","我的钱包"], ["🏆","会员中心"], ["❤️","我的收藏"],
    ["👣","我的足迹"], ["📍","地址管理"], ["🎧","联系客服"], ["⚙️","设置"]
  ]
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      <div className="bg-orange-500 px-4 pt-6 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center text-3xl">👤</div>
          <div>
            <div className="text-white font-bold text-lg">淘宝用户</div>
            <div className="text-white/70 text-sm mt-0.5">普通会员 | 信用分 750</div>
          </div>
          <button className="ml-auto text-white/80 text-sm border border-white/30 px-3 py-1 rounded-full">设置</button>
        </div>
        <div className="flex justify-around mt-5 text-center">
          {['关注', '粉丝', '收藏', '足迹'].map((l, v) => (
            <div key={l} className="text-white">
              <div className="font-bold text-lg">{[12, 5, 38, 156][v]}</div>
              <div className="text-xs text-white/70">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white mx-3 -mt-4 rounded-2xl p-4 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-gray-800 text-sm">我的订单</span>
          <span className="text-xs text-gray-400">全部订单 &gt;</span>
        </div>
        <div className="flex justify-around">
          {orders.map(o => (
            <div key={o.label} className="flex flex-col items-center gap-1 cursor-pointer">
              <div className="text-2xl">{o.icon}</div>
              <span className="text-[11px] text-gray-600">{o.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white mx-3 rounded-2xl p-4 shadow-sm">
        <div className="grid grid-cols-4 gap-4">
          {services.map(([icon, label]) => (
            <div key={label} className="flex flex-col items-center gap-1 cursor-pointer active:opacity-70">
              <div className="text-2xl">{icon}</div>
              <span className="text-[11px] text-gray-600">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<'home'|'category'|'cart'|'profile'>('home')
  const [detail, setDetail] = useState<Product|null>(null)
  const [toast, setToast] = useState('')
  const { cart, add, remove, update, total, count } = useCart()

  const handleAdd = (p: Product) => {
    add(p)
    setToast(`已加入购物车`)
    setTimeout(() => setToast(''), 2000)
  }

  const nav = navItems

  return (
    <div className="app-container relative overflow-hidden">
      {/* Toast */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-gray-800/90 text-white text-sm px-4 py-2 rounded-full z-50 animate-bounce shadow-lg">
          ✅ {toast}
        </div>
      )}

      {/* Pages */}
      {detail ? (
        <DetailPage p={detail} onBack={()=>setDetail(null)} onAdd={()=>handleAdd(detail)} />
      ) : (
        <div className="h-screen overflow-y-auto">
          {page === 'home'     && <HomePage onDetail={setDetail} onAdd={handleAdd} />}
          {page === 'category' && <CategoryPage onDetail={setDetail} onAdd={handleAdd} />}
          {page === 'cart'     && <CartPage cart={cart} update={update} remove={remove} total={total} />}
          {page === 'profile'  && <ProfilePage />}
        </div>
      )}

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-100 flex z-20 shadow-lg">
        {nav.map(n => (
          <button key={n.id} onClick={()=>{ setDetail(null); setPage(n.id as any) }}
            className={`flex-1 flex flex-col items-center py-2 relative transition-colors ${page===n.id?'text-orange-500':'text-gray-400'}`}>
            <span className="text-xl">{n.icon}</span>
            {n.id==='cart' && count>0 && (
              <span className="absolute top-1 right-1/4 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{count>9?'9+':count}</span>
            )}
            <span className="text-[10px] mt-0.5">{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
