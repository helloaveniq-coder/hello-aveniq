export default function Page() {
    return (
        <main className='min-h-screen bg-white text-zinc-900'>
            <section className='max-w-6xl mx-auto px-6 py-24'>
                <div className='inline-block rounded-full border px-4 py-1 text-sm mb-6'>Aveniq Labs</div>
                <h1 className='text-5xl md:text-7xl font-bold tracking-tight leading-tight'>
                    AI-Powered Digital Products for Growing Businesses
                </h1>
                <p className='mt-6 text-lg text-zinc-600 max-w-2xl'>
                    UX/UI 디자인, 프론트엔드 개발, SaaS 구축, 업무 자동화를 한 번에 제공합니다.
                </p>
                <div className='mt-10 flex gap-4'>
                    <a href='#contact' className='px-6 py-3 rounded-2xl bg-black text-white'>
                        무료 상담 신청
                    </a>
                    <a href='#services' className='px-6 py-3 rounded-2xl border'>
                        서비스 보기
                    </a>
                </div>
            </section>
            <section id='services' className='max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6'>
                {['랜딩페이지 제작', '관리자 시스템 구축', 'AI 업무 자동화'].map((t, i) => (
                    <div key={i} className='p-6 rounded-3xl border shadow-sm'>
                        <h3 className='text-xl font-semibold'>{t}</h3>
                        <p className='mt-3 text-zinc-600'>비즈니스 성장을 위한 실전형 구축 서비스</p>
                    </div>
                ))}
            </section>
            <section className='max-w-6xl mx-auto px-6 py-16'>
                <h2 className='text-3xl font-bold'>왜 Aveniq Labs인가?</h2>
                <div className='grid md:grid-cols-3 gap-6 mt-8'>
                    {['디자인+개발+AI 통합', '빠른 MVP 제작', '매출 중심 개선'].map((t, i) => (
                        <div key={i} className='p-6 bg-zinc-50 rounded-3xl'>
                            {t}
                        </div>
                    ))}
                </div>
            </section>
            <section id='contact' className='max-w-4xl mx-auto px-6 py-20'>
                <div className='p-8 rounded-3xl border'>
                    <h2 className='text-3xl font-bold'>문의하기</h2>
                    <p className='mt-2 text-zinc-600'>hello@getaveniq.com 또는 아래 버튼으로 상담 요청</p>
                    <a
                        href='mailto:hello@getaveniq.com'
                        className='inline-block mt-6 px-6 py-3 rounded-2xl bg-black text-white'
                    >
                        이메일 보내기
                    </a>
                </div>
            </section>
        </main>
    );
}
