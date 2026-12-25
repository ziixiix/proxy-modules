// Reddit 去广告脚本版: 处理 jq 版处理不了的冷启动第一屏响应
// 深层检测: 数组元素子树里只要含广告标记就整条删, 不依赖固定层级
const AD_MARKS = [
  '"adPayload":{', '"adPayload":"',
  '"__typename":"AdPost"', '"__typename":"PromotedPost"', '"__typename":"SponsoredPost"',
  '"__typename":"AdMetadataCell"', '"__typename":"AdAppInstallCell"',
  '"isCreatedFromAdsUi":true', '"isAdPost":true',
  '"isPromoted":true', '"isPromotedUserPostAd":true', '"isPromotedCommunityPostAd":true'
];
function isAd(item) {
  if (!item || typeof item !== 'object') return false;
  const s = JSON.stringify(item);
  return AD_MARKS.some(m => s.includes(m));
}
function clean(node) {
  if (Array.isArray(node)) {
    return node.map(clean).filter(item => !isAd(item));
  }
  if (node && typeof node === 'object') {
    for (const k of Object.keys(node)) node[k] = clean(node[k]);
    if (node.isNsfw === true) node.isNsfw = false;
    if (node.isNsfwMediaBlocked === true) node.isNsfwMediaBlocked = false;
    if (node.isNsfwContentShown === false) node.isNsfwContentShown = true;
    if (Array.isArray(node.commentsPageAds)) node.commentsPageAds = [];
    if (Array.isArray(node.adPosts)) node.adPosts = [];
    return node;
  }
  return node;
}
try {
  const obj = JSON.parse($response.body);
  $done({ body: JSON.stringify(clean(obj)) });
} catch (e) {
  // 非 JSON(分片/流式)先原样放行, 不弄坏信息流
  $done({});
}
