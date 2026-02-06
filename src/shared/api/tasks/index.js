import localAPI from './local'
import serverAPI from './server'

const isLocal = import.meta.env.VITE_STATIC_BACKEND === 'true'
console.log('Using API:', isLocal ? 'local (localStorage)' : 'server (fetch)')

const taskAPI = isLocal ? localAPI : serverAPI

export default taskAPI
