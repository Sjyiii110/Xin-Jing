/**
 * 心镜 - 降级回复服务
 * 当 API 不可用时提供预设回复
 */

export function getFallbackReply(_userText: string, detectedEmotions: string[]): string {
  const labels = detectedEmotions.length ? detectedEmotions.join('、') : '复杂感受'
  return `我感受到你话中的${labels}。如果这种感受有颜色，你觉得会是什么？先不急着找答案，只是感受一下。`
}
