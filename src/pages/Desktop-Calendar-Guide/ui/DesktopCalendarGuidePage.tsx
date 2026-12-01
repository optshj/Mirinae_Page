'use client'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Footer } from '@/widgets/Footer'
import { Header } from '@/widgets/Header'
import { StarsBackground } from '@/entities/background'
import { TrayAutostartDescription } from '@/entities/decription'
import { DownloadButton } from '@/features/download'
import { FeatureVideo } from '@/shared/ui/FeatureVideo'
import { HighlightText } from '@/shared/ui/HighlightText'

const comparison = [
    { label: '여는 방법', basic: '작업 표시줄 시계를 눌러야 열리고, 다른 곳을 누르면 닫혀요', widget: '바탕화면에 늘 떠 있어서 고개만 돌리면 보여요' },
    { label: '일정 표시', basic: 'Windows 11 달력 창에는 날짜만 나오고 일정은 보이지 않아요', widget: '날짜 칸마다 일정 제목이 색깔별로 보여요' },
    { label: '일정 추가', basic: '캘린더 앱이나 브라우저를 따로 열어야 해요', widget: '날짜를 클릭하고 제목만 적으면 바로 추가돼요' },
    { label: '구글 캘린더', basic: '달력 창에서 구글 캘린더 일정을 볼 수 없어요', widget: '로그인하면 구글 캘린더와 자동으로 동기화돼요' }
]

const steps = [
    {
        title: '미리내 설치하기',
        body: '아래 다운로드 버튼으로 설치 파일을 받아 실행하면 설치가 자동으로 진행돼요. 실행할 때 "Windows의 PC 보호" 창이 뜨면 추가 정보를 누른 뒤 실행을 누르세요. 코드 서명 인증서를 준비 중이라 Windows가 처음 보는 앱으로 분류할 뿐, 바이러스가 아니에요.'
    },
    {
        title: '구글 계정으로 로그인하기',
        body: '처음 실행하면 구글 로그인 창이 열려요. 로그인하면 구글 캘린더에 있던 일정이 그대로 달력에 나타나요. 휴대폰에서 추가한 일정도 같은 계정이라 바탕화면 달력에 함께 보여요.'
    },
    {
        title: '바탕화면에 배치하고 자동 실행 켜기',
        body: '달력을 원하는 자리에 두고, 작업 표시줄 트레이의 미리내 아이콘에서 시작 설정 → 로그인 시 미리내 실행을 켜두세요. 그러면 PC를 켤 때마다 바탕화면 달력이 자동으로 떠요.',
        visual: <TrayAutostartDescription />
    }
]

const features = [
    { title: '미니뷰', body: '달력을 작게 줄여 바탕화면 한쪽에 둘 수 있어요. 날짜에 마우스를 올리면 그날 일정이 바로 보여요.', video: '/demo/캘린더축소.mp4' },
    { title: '투명도 조절', body: '배경화면이 비치는 정도를 직접 정할 수 있어요. 달력이 바탕화면 그림을 가리지 않고 자연스럽게 어우러져요.', video: '/demo/투명도.mp4' },
    { title: '요약 패널', body: '달력 아래에 오늘 일정과 다가오는 일정을 모아 보여줘요. 필요 없을 땐 접어두고 달력만 볼 수 있어요.', video: '/demo/캘린더요약보기.mp4' },
    { title: '색상 필터', body: '업무, 개인, 약속처럼 색으로 나눈 일정 중 보고 싶은 색만 골라 볼 수 있어요.', video: '/demo/색상필터.mp4' }
]

const faqs = [
    {
        question: '바탕화면 달력 미리내는 무료인가요?',
        answer: '네, 미리내는 완전히 무료예요. 결제나 광고 없이 모든 기능을 쓸 수 있어요.'
    },
    {
        question: '구글 캘린더와 어떻게 연동되나요?',
        answer: '구글 계정으로 로그인하면 구글 캘린더 일정이 자동으로 동기화돼요. 미리내에서 추가하거나 고친 일정은 구글 캘린더에 저장되고, 미리내는 일정을 별도 서버에 저장하지 않아요. 동기화를 위해 인터넷 연결이 필요해요.'
    },
    {
        question: '어떤 윈도우 버전에서 쓸 수 있나요?',
        answer: 'Windows 10 이상(Windows 10, Windows 11)에서 쓸 수 있어요. macOS 등 다른 운영체제는 아직 지원하지 않아요.'
    },
    {
        question: 'PC를 켤 때 자동으로 실행되게 할 수 있나요?',
        answer: '네. 작업 표시줄 트레이의 미리내 아이콘을 누르고 시작 설정에서 "로그인 시 미리내 실행"을 켜면, Windows를 시작할 때마다 달력이 자동으로 떠요.'
    },
    {
        question: '설치할 때 "Windows의 PC 보호" 창이 떠요. 괜찮은가요?',
        answer: '괜찮아요. 코드 서명 인증서를 준비 중이라 Windows가 처음 보는 앱으로 분류하는 것뿐이에요. 추가 정보를 누른 뒤 실행을 누르면 설치가 이어져요.'
    }
]

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
}

const h2 = 'text-2xl font-bold tracking-tight break-keep text-white sm:text-3xl'
const body = 'text-base leading-8 break-keep text-white/70 sm:text-lg'

export function DesktopCalendarGuidePage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Header />
            <main className="relative">
                <StarsBackground />
                <article className="relative mx-auto max-w-3xl px-6 pt-48 pb-32 sm:pt-56">
                    <header>
                        <h1 className="text-4xl leading-tight font-semibold tracking-tighter break-keep text-balance text-white md:text-5xl">
                            윈도우 <HighlightText>바탕화면 달력</HighlightText> 띄우는 법
                        </h1>
                        <p className={`mt-8 ${body}`}>
                            바탕화면 달력은 작업 표시줄을 누르지 않아도 오늘 날짜와 일정이 바탕화면 위에 늘 떠 있는 달력이에요. 이 글에서는 윈도우 기본
                            달력으로는 안 되는 것과, 무료 바탕화면 달력 위젯 미리내를 3단계로 설치해 구글 캘린더 일정까지 띄우는 방법을 정리했어요.
                        </p>
                    </header>

                    <section className="mt-24">
                        <h2 className={h2}>윈도우 기본 달력과 바탕화면 달력 위젯의 차이</h2>
                        <p className={`mt-4 ${body}`}>
                            윈도우에도 달력은 있지만, 작업 표시줄 시계를 눌렀을 때 잠깐 열리는 작은 창이에요. 날짜를 확인하기엔 충분해도, 이번 주에 무슨
                            일정이 있는지 보려면 결국 캘린더를 따로 열어야 해요.
                        </p>
                        <div className="mt-8">
                            <table className="w-full border-collapse text-left text-sm sm:text-base">
                                <thead>
                                    <tr className="border-b border-white/15 text-white">
                                        <th scope="col" className="w-16 py-3 pr-3 font-semibold sm:w-28 sm:pr-4">
                                            <span className="sr-only">항목</span>
                                        </th>
                                        <th scope="col" className="py-3 pr-4 font-semibold">
                                            윈도우 기본 달력
                                        </th>
                                        <th scope="col" className="text-brand py-3 font-semibold">
                                            바탕화면 달력 위젯
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparison.map((row) => (
                                        <tr key={row.label} className="border-b border-white/10 align-top">
                                            <th scope="row" className="py-4 pr-3 font-semibold break-keep text-white sm:pr-4">
                                                {row.label}
                                            </th>
                                            <td className="text-text-secondary py-4 pr-4 leading-7 break-keep">{row.basic}</td>
                                            <td className="py-4 leading-7 break-keep text-white/85">{row.widget}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="mt-24">
                        <h2 className={h2}>미리내로 PC 달력 만들기, 3단계면 끝나요</h2>
                        <p className={`mt-4 ${body}`}>
                            미리내는 구글 캘린더와 동기화되는 무료 윈도우 달력 위젯이에요. 설치부터 바탕화면 배치까지 몇 분이면 충분해요.
                        </p>
                        <ol className="mt-10 flex flex-col gap-12">
                            {steps.map((step, i) => (
                                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 sm:gap-x-6">
                                    <span
                                        aria-hidden="true"
                                        className="border-brand/50 text-brand flex size-10 items-center justify-center rounded-full border text-base font-bold tabular-nums"
                                    >
                                        {i + 1}
                                    </span>
                                    <div className="pt-1.5">
                                        <h3 className="text-xl font-bold break-keep text-white">
                                            <span className="sr-only">{i + 1}단계: </span>
                                            {step.title}
                                        </h3>
                                        <p className={`mt-3 ${body}`}>{step.body}</p>
                                        {step.visual && <div className="mt-6">{step.visual}</div>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section className="mt-24">
                        <h2 className={h2}>윈도우 달력 위젯으로 쓰기 좋은 기능</h2>
                        <p className={`mt-4 ${body}`}>
                            바탕화면에 늘 떠 있는 달력은 작업을 가리지 않는 게 중요해요. 미리내는 미니뷰와 투명도, 보여줄 일정을 직접 정할 수 있어요.
                        </p>
                        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
                            {features.map((feature) => (
                                <figure key={feature.title}>
                                    <FeatureVideo src={feature.video} />
                                    <figcaption className="mt-4">
                                        <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                                        <p className="mt-2 text-base leading-7 break-keep text-white/70">{feature.body}</p>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                        <Link
                            href="/docs"
                            className="text-brand hover:text-brand-hover mt-10 inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
                        >
                            미리내의 모든 기능 보기
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    </section>

                    <section className="mt-24">
                        <h2 className={h2}>자주 묻는 질문</h2>
                        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                            {faqs.map((faq) => (
                                <details key={faq.question} className="group">
                                    <summary className="hover:text-brand flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-base leading-7 font-semibold break-keep text-white transition-colors [&::-webkit-details-marker]:hidden">
                                        {faq.question}
                                        <ChevronDown className="text-brand mt-0.5 size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                                    </summary>
                                    <p className="text-text-secondary pr-12 pb-6 text-base leading-7 break-keep">{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                    </section>

                    <section className="mt-24 flex flex-col items-start gap-6 border-t border-white/10 pt-16">
                        <h2 className={h2}>지금 바탕화면에 달력을 띄워 보세요</h2>
                        <p className={body}>무료로 설치하고, 구글 계정으로 로그인하면 오늘 일정이 바로 바탕화면에 나타나요.</p>
                        <DownloadButton />
                    </section>
                </article>
            </main>
            <Footer />
        </>
    )
}
