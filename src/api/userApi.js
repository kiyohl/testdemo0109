import http from '@/http/index.js';


//查询系统用户信息
export const getUserList = (data) => {
    return http.get('/user/findUserPage', { params: data })
}
//查询系统用户信息
export const findAllUser = (data) => {
    return http.get('/user/findAllUserPage', { params: data })
}

