import InnerContentOfFeatureCards from "@/components/Features/InnerContentOfFeatureCards"

const FeatureCards = () => {
    return (
        <div className="features flex md:flex-row flex-col justify-center md:items-start items-center mt-20 pb-20">
            <div className="feature_card lg:px-8 md:px-4 px-8 w-[300px] bg-white rounded-md md:text-xl md:text-start text-center font-bold text-lg">
                <InnerContentOfFeatureCards
                    img='icon-detailed-records.svg'
                    title='Powerful Analytics'
                    desc='Understand how your links perform with real-time tracking and a comprehensive analytics dashboard.'
                />
            </div>

            <div className="line w-6 h-[6px] bg-primary md:mt-32 md:rotate-0 rotate-90 mt-[10px]" />

            <div className="feature_card lg:px-8 md:px-4 px-8 w-[300px] bg-white rounded-md md:text-xl md:text-start text-center font-bold text-lg mt-[42px]">
                <InnerContentOfFeatureCards
                    img='icon-brand-recognition.svg'
                    title='Stronger Brand Presence'
                    desc='Make every link represent your brand. Custom branded URLs build trust and increase recognition with every click.'
                />
            </div>

            <div className="line w-6 h-[6px] bg-primary md:mt-36 md:rotate-0 rotate-90 mt-[10px]" />

            <div className="feature_card lg:px-8 md:px-4 px-8 w-[300px] bg-white rounded-md md:text-start text-center font-bold md:mt-24 mt-[42px]">
                <InnerContentOfFeatureCards
                    img='icon-in-depth-insights.svg'
                    title='In-Depth Insights'
                    desc='See who\u2019s clicking, when they\u2019re engaging, and where your traffic comes from—so you can make smarter marketing decisions.'
                />
            </div>

            <div className="line w-6 h-[6px] bg-primary md:mt-44 md:rotate-0 rotate-90 mt-[10px]" />

            <div className="feature_card lg:px-8 md:px-4 px-8 w-[300px] bg-white rounded-md md:text-start text-center font-bold md:mt-36 mt-[42px]">
                <InnerContentOfFeatureCards
                    img='icon-fully-customizable.svg'
                    title='Complete Customization'
                    desc='Create fully customizable links that match your brand identity and improve visibility across platforms.'
                />
            </div>

        </div>
    )
}

export default FeatureCards