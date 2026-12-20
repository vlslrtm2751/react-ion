export const REPO_URL = 'https://github.com/vlslrtm2751/react-ion'

export const ELEMENTS_DIR_URL = `${REPO_URL}/tree/main/src/elements`

// 미발견 원소에는 쓰지 않는다 — 폴더가 아직 없어서 404가 된다.
export const sourceUrl = (symbol: string) => `${ELEMENTS_DIR_URL}/${symbol}`
