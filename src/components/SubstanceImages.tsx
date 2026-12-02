import { Atom, Images } from 'lucide-react'
import { chemicalText } from './ChemicalEquation'
import { Dialog } from './Dialog'
import { FormulaText } from './FormulaText'
import { atomCounts } from '../lib/chemicalComposition'
import { chemistryGallery } from '../data/chemistry/gallery'
import { elementPhotos } from '../data/chemistry/elementPhotos'
import type { Substance } from '../data/chemistry/substances'

interface ImageInfo { file:string; alt:string; caption:string; author:string; license:string; licenseUrl?:string; source:string }
type GalleryKey = keyof typeof chemistryGallery
const galleryOverrides:Partial<Record<string,readonly GalleryKey[]>> = {
  carbon:['graphite','diamond'],
  'copper-sulfate-hydrate':['copper-sulfate'],
  'calcium-bicarbonate':['scale'],
  pet:['bottle'],
  methane:['camera-stove'],
}
const elementNumbers:Partial<Record<string,number>> = {
  hydrogen:1, oxygen:8, aluminium:13, silicon:14, phosphorus:15, sulfur:16, chlorine:17, argon:18,
  neon:10, magnesium:12, iron:26, copper:29, zinc:30, silver:47, iodine:53, gold:79,
}

export function substancePhotos(id:string):ImageInfo[] {
  const gallery=galleryOverrides[id]??(Object.hasOwn(chemistryGallery,id)?[id as GalleryKey]:[])
  if (gallery.length) return gallery.map(key=>chemistryGallery[key])
  const n=elementNumbers[id]
  const photo=n===undefined?undefined:elementPhotos[n]
  if (!photo) return []
  const [file,caption,author,license,licenseUrl,source]=photo
  return [{file:'chemistry/elements/'+file,alt:caption,caption,author,license,licenseUrl,source}]
}

function Composition({formula,name,material}:{formula:string;name:string;material:boolean}) {
  const counts=Object.entries(atomCounts(formula))
  const repeated=formula.endsWith(')n')
  return <figure className="chem-composition">
    <figcaption>{name}{material?'主要成分组成示意':repeated?'重复单元组成示意':'化学式组成示意'}</figcaption>
    <div className="chem-atom-counts" role="img" aria-label={counts.map(([element,count])=>element+' '+count+' 个').join('，')}>
      {counts.map(([symbol,count])=><div key={symbol}><b>{symbol}</b><small>{count} 个</small></div>)}
    </div>
    <p>{repeated?'数字对应一个重复单元，n 表示重复次数。':'每块表示一种元素，数字表示化学式中对应的原子数。'}</p>
  </figure>
}

export function SubstanceImageButton({substance,open}:{substance:Substance;open:()=>void}) {
  const [id,,formula,name]=substance
  const photo=substancePhotos(id)[0]
  return <button type="button" className="chem-substance-image" onClick={open} aria-label={'查看'+name+'图片'}>
    {photo?<img src={import.meta.env.BASE_URL+photo.file} alt={photo.alt} loading="lazy" decoding="async" width="240" height="120"/>
      :<span className="chem-composition-preview"><Atom size={28} aria-hidden="true"/><FormulaText>{chemicalText(formula)}</FormulaText></span>}
    <span className="chem-substance-image-label"><Images size={15} aria-hidden="true"/>{photo?'查看图片':'查看组成图'}</span>
  </button>
}

export function SubstanceImageDialog({substance,close}:{substance:Substance;close:()=>void}) {
  const [id,category,formula,name]=substance
  const photos=substancePhotos(id)
  return <Dialog title={name+'的图片'} close={close}>
    <p><FormulaText>{chemicalText(formula)}</FormulaText></p>
    {photos.length>0&&<div className="chem-substance-gallery">{photos.map(photo=><figure className="photo-figure photo-expanded" key={photo.file}>
      <img src={import.meta.env.BASE_URL+photo.file} alt={name+'。'+photo.alt} decoding="async"/>
      <figcaption>{photo.caption}
        <small className="photo-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.author} · 原图</a>
          {photo.licenseUrl?<a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>:<span>{photo.license}</span>}
        </small>
      </figcaption>
    </figure>)}</div>}
    <Composition formula={formula} name={name} material={category==='生活材料'}/>
  </Dialog>
}
