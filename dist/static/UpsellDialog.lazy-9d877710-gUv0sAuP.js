import{Bc as e,Jc as d,Jo as n,Jv as r,Uc as i,Zv as a,fu as o,jx as s,la as c,ob as l,ub as u}from"./sanity-BB5yQaYW.js";import{t}from"./UpsellDescriptionSerializer-4ac6658b-C8DLW8Sm.js";var f=s(),p=u(),m=a(e).withConfig({displayName:`StyledButton`,componentId:`sc-rev4e1-0`})(({theme:e})=>{let{space:d}=r(e);return`
      position: absolute;
      top: ${d[3]}px;
      right: ${d[3]}px;
      z-index: 20;
      background: transparent;
      border-radius: 9999px;
      box-shadow: none;
      color: ${o.hex};
      --card-fg-color: ${o.hex};
      :hover {
        --card-fg-color: ${o.hex};
      }
    `}),h=a.img.withConfig({displayName:`Image`,componentId:`sc-rev4e1-1`})`object-fit:cover;width:100%;height:100%;height:200px;`;function g(e){let r=f.c(29),{data:a,open:o,onClose:s,onPrimaryClick:u,onSecondaryClick:g,interpolation:_}=e,v;if(!a||!(o===void 0||o))return null;r[0]!==a.secondaryButton||r[1]!==g?(v=a.secondaryButton?.text?{text:a.secondaryButton.text,mode:`bleed`,tone:`default`,iconRight:n,...a.secondaryButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:a.secondaryButton.url},onClick:g}:void 0,r[0]=a.secondaryButton,r[1]=g,r[2]=v):v=r[2];let y=a.ctaButton?.text,b,x,S,C,w;r[3]===a.ctaButton.url?b=r[4]:(b=a.ctaButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:a.ctaButton.url},r[3]=a.ctaButton.url,r[4]=b),r[5]!==u||r[6]!==y||r[7]!==b?(x={text:y,mode:`default`,tone:`default`,...b,onClick:u},r[5]=u,r[6]=y,r[7]=b,r[8]=x):x=r[8],r[9]!==v||r[10]!==x?(S={cancelButton:v,confirmButton:x},r[9]=v,r[10]=x,r[11]=S):S=r[11],r[12]===s?C=r[13]:(C=p.jsx(m,{icon:l,mode:`bleed`,tone:`default`,onClick:s,tabIndex:-1,tooltipProps:null}),r[12]=s,r[13]=C),r[14]===a.image?w=r[15]:(w=a.image&&p.jsx(h,{src:a.image.asset.url,alt:a.image.asset.altText??``}),r[14]=a.image,r[15]=w);let T=a.image?2:0,E=a.image?0:4,D,O,k;return r[16]!==a.descriptionText||r[17]!==_?(D=p.jsx(d,{gap:4,paddingBottom:2,flexDirection:`column`,children:p.jsx(t,{blocks:a.descriptionText,interpolation:_})}),r[16]=a.descriptionText,r[17]=_,r[18]=D):D=r[18],r[19]!==D||r[20]!==T||r[21]!==E?(O=p.jsx(i,{padding:3,marginTop:T,paddingTop:E,children:D}),r[19]=D,r[20]=T,r[21]=E,r[22]=O):O=r[22],r[23]!==s||r[24]!==O||r[25]!==S||r[26]!==C||r[27]!==w?(k=p.jsxs(c,{id:`upsell-dialog`,onClose:s,onClickOutside:s,__unstable_hideCloseButton:!0,bodyHeight:`100%`,padding:!1,zOffset:800,footer:S,children:[C,w,O]}),r[23]=s,r[24]=O,r[25]=S,r[26]=C,r[27]=w,r[28]=k):k=r[28],k}export{g as default};