import API, { isAxiosError } from 'axios'
import type { AxiosResponse } from 'axios'
import { resolveUrl } from '../utils/environmentResolvers'
import getRequestConfig from '../utils/requestConfigResolver'
import type { User, UserToken, RegisterRequest, ErrorResponse, Credentials } from '@mystash/shared'

const backendUrl = resolveUrl()
const baseUrl = backendUrl + '/api'

const getUser = async (): Promise<User> => {
  const response: AxiosResponse<User> = await API.get(
    `${baseUrl}/user`,
    getRequestConfig()
  )
  return response.data
}

const register = async (information: RegisterRequest): Promise<User | ErrorResponse> => {
  const response = await API.post(`${baseUrl}/register`, information)
  return response.data
}

const login = async (credentials: Credentials): Promise<UserToken> => {
  const response: AxiosResponse<UserToken> = await API.post(
    `${baseUrl}/login`,
    credentials
  )
  return response.data
}

const githubVerify = async (attempt: { code: string; state: string; nonce: string }): Promise<UserToken> => {
  const response: AxiosResponse<UserToken> = await API.post(
    `${baseUrl}/login/github/verify`,
    attempt
  )
  return response.data
}

const editUserSettings = async (settings: Record<string, unknown>): Promise<User> => {
  const response: AxiosResponse<User> = await API.put(
    `${baseUrl}/user/settings`,
    settings,
    getRequestConfig()
  )
  return response.data
}

const logout = async (): Promise<void> => {
  try {
    await API.post(`${baseUrl}/logout`, {}, getRequestConfig())
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error
  }
}

const loginService = { logout, getUser, register, login, githubVerify, editUserSettings }
export default loginService
