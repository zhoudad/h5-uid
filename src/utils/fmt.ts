import dayjs from 'dayjs'

/**
 * 格式化时间
 * @param time
 * @param fmt
 * @returns
 */
export function fmtTime(time?: string, fmt?: string) {
  if (time) {
    if (fmt) {
      return dayjs(time).format(fmt)
    }
    return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
  }
  return '**'
}

/**
 * 手机号脱敏处理
 * @param phone 手机号字符串
 * @param options 脱敏选项
 * @returns 脱敏后的手机号
 */
export function maskPhoneNumber(
  phone?: string,
  options: {
    /** 脱敏字符 默认 '*' */
    maskChar?: string
    /** 是否保留国家区号 默认 false */
    keepCountryCode?: boolean
    /** 显示前几位 默认 3 */
    prefixLength?: number
    /** 显示后几位 默认 4 */
    suffixLength?: number
  } = {},
): string {
  const { maskChar = '*', keepCountryCode = false, prefixLength = 3, suffixLength = 4 } = options

  // 验证输入
  if (!phone || typeof phone !== 'string') {
    return ''
  }

  // 提取国家码和本地号码
  let countryCode = ''
  let localNumber = phone.trim()

  // 处理带国家码的情况 (+86 13800138000)
  if (keepCountryCode && localNumber.startsWith('+')) {
    const spaceIndex = localNumber.indexOf(' ')
    if (spaceIndex > 0) {
      countryCode = localNumber.substring(0, spaceIndex + 1)
      localNumber = localNumber.substring(spaceIndex + 1)
    }
  }

  // 移除非数字字符
  const digitsOnly = localNumber.replace(/\D/g, '')

  // 验证手机号长度 (中国手机号11位)
  if (digitsOnly.length !== 11) {
    return phone // 返回原始值或根据需求抛出错误
  }

  // 计算脱敏部分
  const prefix = digitsOnly.substring(0, prefixLength)
  const suffix = digitsOnly.substring(digitsOnly.length - suffixLength)
  const maskedLength = digitsOnly.length - prefixLength - suffixLength
  const maskedPart = maskChar.repeat(maskedLength > 0 ? maskedLength : 0)

  return `${countryCode}${prefix}${maskedPart}${suffix}`
}
