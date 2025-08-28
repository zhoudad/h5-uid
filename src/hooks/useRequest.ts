import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import type { Response } from '@/types/common'

// 定义接口返回数据的通用结构
interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// 定义Hook的配置选项
interface RequestOptions {
  baseURL?: string
  timeout?: number
  token?: string | null
}

export function useRequest(options: RequestOptions = {}) {
  const {
    baseURL = import.meta.env.VITE_API_BASE_URL || '',
    timeout = 10000,
    token = null,
  } = options

  // 创建axios实例
  const instance: AxiosInstance = axios.create({
    baseURL,
    timeout,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // 请求拦截器 - 添加Token
  instance.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers = config.headers || {}
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => {
      return Promise.reject(error)
    },
  )

  // 响应拦截器 - 统一处理错误
  instance.interceptors.response.use(
    (response: AxiosResponse<ApiResponse>) => {
      // 这里可以根据你的后端返回结构进行调整
      if (response.data.code !== 0) {
        return Promise.reject(response.data.message)
      }
      return response.data.data
    },
    (error) => {
      // 统一错误处理
      const errorMessage = error.response?.data?.message || error.message
      return Promise.reject(errorMessage)
    },
  )

  // 封装常用HTTP方法
  const get = async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return instance.get(url, config)
  }

  const post = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return instance.post(url, data, config)
  }

  const put = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return instance.put(url, data, config)
  }

  const del = async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return instance.delete(url, config)
  }

  // 暴露方法和状态
  return {
    instance,
    get,
    post,
    put,
    del,
  }
}
