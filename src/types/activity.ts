/**
 * 返回数据
 *
 * ActivityDetailUserVo
 */
export interface ActivityDetailUserVo {
  /**
   * 活动id
   */
  activityId?: string
  /**
   * 活动名称
   */
  activityName?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityType?: string
  /**
   * 活动类型描述  1-拉新 2-红包 3-寄件
   */
  activityTypeDetail?: string
  /**
   * 活动结束时间
   */
  endTime?: string
  /**
   * 红包活动信息
   */
  envelopeCouponDOList?: ActivityEnvelopeCouponDO[]
  /**
   * 前端额外信息
   */
  extraInfo?: string
  /**
   * 是否开启 0-关闭 1-开启
   */
  flagOpen?: string
  /**
   * 是否结束了 0-未 1-已结束
   */
  flagOver?: string
  /**
   * 0-未参与 1-已参与 -1不能参与
   */
  joinStatus?: string
  newCouponAlready?: number
  newCouponNext?: number
  /**
   * ***参与之后的数据
   */
  newUserAlready?: number
  newUserNext?: number
  /**
   * 图片列表
   */
  picUrlList?: string
  /**
   * 拉新和寄件活动阶梯信息
   */
  stairsItemDOList?: ActivityStairsItemDO[]
  /**
   * 活动开始时间
   */
  startTime?: string
  [property: string]: any
}

/**
 * 红包活动优惠券配置 DO
 *
 * ActivityEnvelopeCouponDO
 */
export interface ActivityEnvelopeCouponDO {
  /**
   * 活动id
   */
  activityId?: string
  /**
   * 活动名称
   */
  activityName?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityType?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityTypeDetail?: string
  couponEndTime?: string
  /**
   * 优惠卷id
   */
  couponId?: string
  /**
   * 优惠卷名称
   */
  couponName?: string
  couponStartTime?: string
  /**
   * 优惠卷类型
   */
  couponType?: string
  /**
   * 优惠卷类型
   */
  couponTypeDetail?: string
  createTime?: string
  /**
   * id
   */
  id?: number
  updateTime?: string
  /**
   * 价值
   */
  value?: number
  /**
   * 满减 满多少
   */
  valueExtra?: number
  [property: string]: any
}

/**
 * 活动阶梯配置 拉新和寄件 DO
 *
 * ActivityStairsItemDO
 */
export interface ActivityStairsItemDO {
  /**
   * 活动id
   */
  activityId?: string
  /**
   * 活动名称
   */
  activityName?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityType?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityTypeDetail?: string
  /**
   * 备注
   */
  comment?: string
  couponEndTime?: string
  /**
   * 优惠卷id
   */
  couponId?: string
  /**
   * 优惠卷名称
   */
  couponName?: string
  couponStartTime?: string
  /**
   * 优惠卷类型
   */
  couponType?: string
  /**
   * 优惠卷类型
   */
  couponTypeDetail?: string
  createTime?: string
  /**
   * id
   */
  id?: number
  /**
   * 拉新使用 邀请类型 1-近注册 2-注册且下单
   */
  inviteType?: string
  /**
   * 拉新使用 邀请类型 1-近注册 2-注册且下单
   */
  inviteTypeDetail?: string
  /**
   * 物流状态
   */
  logisticsStatus?: string
  /**
   * 物流状态
   */
  logisticsStatusDetail?: string
  /**
   * 阶梯数量 邀请几人或者下几单
   */
  num?: number
  orderPriceLimit?: number
  /**
   * 订单规则 1-下单 2-物流状态
   */
  orderRule?: string
  /**
   * 订单规则 1-下单 2-物流状态
   */
  orderRuleDetail?: string
  /**
   * 奖励数量
   */
  rewardNum?: number
  /**
   * 奖励类型 1-优惠券
   */
  rewardType?: string
  /**
   * 奖励类型 1-优惠券
   */
  rewardTypeDetail?: string
  updateTime?: string
  /**
   * 价值
   */
  value?: number
  /**
   * 满减 满多少
   */
  valueExtra?: number
  [property: string]: any
}

/**
 * 拉新活动参与人员 DO
 *
 * ActivityJoinUserDO
 */
export interface ActivityJoinUserDO {
  /**
   * 用户id
   */
  accountId?: string
  /**
   * 活动id
   */
  activityId?: string
  /**
   * 活动名称
   */
  activityName?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityType?: string
  /**
   * 活动类型  1-拉新 2-红包 3-寄件
   */
  activityTypeDetail?: string
  completeNum?: number
  /**
   * 优惠券id
   */
  couponId?: string
  /**
   * 优惠券名称
   */
  couponName?: string
  createTime?: string
  /**
   * 结束时间
   */
  endTime?: string
  getCouponNum?: number
  /**
   * id
   */
  id?: number
  /**
   * 邀请用户数 拉新
   */
  inviteNum?: number
  /**
   * 下单人数 拉新
   */
  makeOrderNum?: number
  miniProgramId?: string
  miniProgramName?: string
  /**
   * 下单次数 拉新和寄件共用
   */
  orderNum?: number
  /**
   * 领取红包用户id
   */
  receiveAccountId?: string
  /**
   * 领取红包用户名
   */
  receiveUserName?: string
  /**
   * 达成阶梯 拉新和寄件共用
   */
  rewardNum?: number
  /**
   * 开始时间
   */
  startTime?: string
  updateTime?: string
  /**
   * 用户名
   */
  userName?: string
  [property: string]: any
}
