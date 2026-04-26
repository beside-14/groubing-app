import {API, AxiosError} from 'utils/axios'
import messaging from '@react-native-firebase/messaging'
import {useQuery} from 'utils/react-query'

type LoginProps = {
  email: string
  password: string
  fcmToken: string
}

type SocialType = 'APPLE' | 'KAKAO'

export const fetchEmailLogin = async (params: LoginProps) => {
  const {data} = await API.post('/api/members/login', params)
  return data
}

export const fetchFindEmail = async (params: {email: string}) => {
  const {data} = await API.post('/api/members/find-email', params)
  return data
}

export const fetchChangePassword = async (params: {id: number; password: string}) => {
  const {data} = await API.patch(`/api/members/${params.id}/password`, {password: params.password})
  return data
}

export const fetchSocialLogin = async (email: string, socialType: SocialType | undefined, id: string | number, fcmToken: string) => {
  const {data} = await API.post('/api/members/social-login', {email, socialType, id, fcmToken})
  return data
}

const fetchSocialTypes = async (): Promise<SocialType> => {
  const {data} = await API.get('/api/social-types')
  return data
}

export const useSocialTypes = () => {
  return useQuery<SocialType, AxiosError>(['social-types'], () => fetchSocialTypes())
}

export const getDeviceToken = async () => {
  const token = await messaging().getToken()
  return token
}
