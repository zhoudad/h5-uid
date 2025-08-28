/**
 * 是否加载js-sdk
 * @returns
 */
export const initWxMp = () => {
  return new Promise<boolean>((resolve) => {
    if (window.wx?.miniProgram) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://res.wx.qq.com/open/js/jweixin-1.6.0.js'
    script.onload = () => resolve(!!window.wx?.miniProgram)
    script.onerror = () => resolve(false)
    document.head.appendChild(script)
  })
}
