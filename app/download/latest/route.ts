const RELEASES_PAGE = 'https://github.com/optshj/Mirinae/releases/latest'

// 브라우저가 GitHub API를 직접 부르면 IP당 시간당 60회 한도(공용 IP에서 403)에 걸리므로 서버에서 10분 캐시 후 리다이렉트
export async function GET() {
    try {
        const res = await fetch('https://api.github.com/repos/optshj/Mirinae/releases/latest', { next: { revalidate: 600 } })
        if (res.ok) {
            const { assets } = await res.json()
            const exe = assets.find((asset: { name: string }) => asset.name.endsWith('.exe'))
            if (exe) return Response.redirect(exe.browser_download_url, 302)
        }
        console.error('최신 릴리스 .exe 조회 실패:', res.status)
    } catch (error) {
        console.error('GitHub API 호출 중 오류 발생:', error)
    }
    return Response.redirect(RELEASES_PAGE, 302)
}
