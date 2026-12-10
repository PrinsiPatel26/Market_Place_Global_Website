import { useState } from 'react'
import { BadgeCheck, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { t } = useTranslation()
  const [liked, setLiked] = useState(false)
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}><img className="product-image" src={product.image} alt={product.name} loading="lazy" /></Link>
      <div className="product-body">
        <div className="product-kicker"><span>{product.category}</span>{product.verified && <span><BadgeCheck size={13} /> {t('common.verified')}</span>}</div>
        <Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="seller">{product.flag} {product.company} · {product.country}</div>
        <div className="product-meta">
          <div><span>Available</span><strong>{product.quantity}</strong></div>
          <div><span>MOQ</span><strong>{product.moq}</strong></div>
        </div>
        <strong style={{display:'block',marginTop:12,color:'var(--green)'}}>{product.price}</strong>
        <div className="product-actions">
          <button className="btn btn-primary" onClick={() => toast.success('Enquiry form opened in demo mode')}>{t('common.sendEnquiry')}</button>
          <button className={`btn-icon wishlist ${liked?'active':''}`} aria-label={t('common.wishlist')} onClick={() => {setLiked(!liked); toast.success(liked?'Removed from wishlist':'Added to wishlist')}}><Heart size={18} fill={liked?'currentColor':'none'} /></button>
        </div>
      </div>
    </article>
  )
}
