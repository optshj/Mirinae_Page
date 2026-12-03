import type { Metadata } from 'next'
import { DesktopCalendarGuidePage } from '@/pages/Desktop-Calendar-Guide'

const url = 'https://www.mirinae.today/guide/windows-desktop-calendar'
const title = '바탕화면 달력 띄우는 법 | 윈도우 달력 위젯 미리내'
const description =
    '윈도우 바탕화면 달력을 3단계로 설정하는 방법을 알려드려요. 작업 표시줄을 누르지 않아도 구글 캘린더 일정이 늘 보이는 무료 윈도우 달력 위젯, 미리내로 PC 달력을 만들어 보세요.'

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: url
    },
    openGraph: {
        title,
        description,
        url,
        siteName: '미리내 캘린더',
        locale: 'ko_KR',
        type: 'article',
        images: [
            {
                url: 'https://www.mirinae.today/ogImage.webp',
                alt: '윈도우 바탕화면 달력 위젯 미리내',
                width: 1200,
                height: 630
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ['https://www.mirinae.today/ogImage.webp']
    }
}

export default DesktopCalendarGuidePage
