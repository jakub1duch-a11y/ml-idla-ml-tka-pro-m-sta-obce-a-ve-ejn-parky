// Pure policy candidate. Not wired to a workflow, no network/AI calls.
const canonicalClosed=s=>/^(objednávka přijata|dokončeno|dodáno|uzavřeno|zrušeno)/i.test(String(s.canonicalState||'').trim());
export function decideVisualization(s) {
 const base={allowOffer:false,allowSend:false,allowPublish:false,allowProductionWrite:false,allowFreshSalesReport:false,allowSubstituteVisual:false,allowProjectTotal:false};
 if(canonicalClosed(s))return {...base,mode:'BLOCKED',reason:'Doložená objednávka nebo uzavřený případ; pouze nové samostatně odsouhlasené zadání.'};
 const required=[['inquiryId','Identita poptávky'],['bt','Kanonický BT'],['canonicalVerified','Ověřený stav a vazba na 0_BT'],['sourceRevision','Revize zadání'],['spacePhotoVerified','Ověřená fotografie místa'],['scaleVerified','Měřítko a prostor'],['productMasterVerified','Přesný produktový MASTER'],['productSlug','Přesný model'],['productMasterRevision','Revize MASTER'],['mediaRightsConfirmed','Práva k vizuálu'],['privacyCleared','Anonymizace a souhlas']];
 const missing=required.filter(([k])=>!s[k]).map(([,label])=>label);
 if(missing.length)return {...base,mode:'MISSING_INPUT',missing};
 const key=[s.bt,s.inquiryId,s.sourceRevision,s.productSlug,s.productMasterRevision,'ARCHITECTURAL_VISUAL'].join('|');
 if(s.existingKey===key)return {...base,mode:'REUSE',key};
 return {...base,mode:s.costApproved===true?'DRAFT_VISUALIZATION_ALLOWED':'RECOMMENDATION_ONLY',key,allowFreshSalesReport:s.canonicalVerified===true};
}
export function recommendationPolicy(s) {
 if(canonicalClosed(s))return {mode:'BLOCKED',alternativesAllowed:false,combinationAllowed:false,allowFreshSalesReport:false,allowOffer:false,allowSend:false,allowPublish:false,discountAuthorized:false,allowHistoricalPriceReuse:false,allowSubstituteVisual:false,allowProjectTotal:false};
 const specified=Boolean(String(s.requestedProductSlug||'').trim());
 const publicInstitution=s.verifiedPublicInstitution===true;
 return {
  mode:specified?(publicInstitution?'REQUESTED_PRODUCT_COMBINATION':'REQUESTED_PRODUCT_ONLY'):(publicInstitution?'RECOMMENDED_COMBINATION':'RECOMMENDED_ALTERNATIVES'),
  requestedProduct:specified?s.requestedProductSlug:null,
  alternativesAllowed:!specified,
  combinationAllowed:publicInstitution,
  discountEligibleForReview:publicInstitution&&s.volumeDiscountRuleVerified===true,
  discountAuthorized:false,
  referenceTemplateAllowed:s.matchingSentTemplateVerified===true,
  allowHistoricalPriceReuse:false,
  allowFreshSalesReport:s.canonicalVerified===true && Boolean(s.canonicalState),
  allowSubstituteVisual:false,
  allowProjectTotal:false,
  allowOffer:false,
  allowSend:false,
  allowPublish:false,
 };
}