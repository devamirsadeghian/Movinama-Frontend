export interface Slide {
    image: string;
    title: string;
    subject: string;
    slug: string;
    rating: number;
}

export const slides: Slide[] = [
    {
        image: "/assets/slider/slide1.jpg",
        title: "میان‌ستاره‌ای",
        subject: "در سفری فراتر از زمان و مکان، سرنوشت بشریت را کشف کنید.",
        slug: "interstellar",
        rating: 7.3,
    },
    {
        image: "/assets/slider/slide2.jpg",
        title: "تلقین",
        subject: "به دنیای رویاها قدم بگذارید؛ جایی که مرز واقعیت و خیال از بین می‌رود.",
        slug: "inception",
        rating: 8.5,
    },
    {
        image: "/assets/slider/slide3.jpg",
        title: "شوالیه تاریکی",
        subject: "در نبردی نفس‌گیر میان عدالت و تاریکی، گاتهام را همراهی کنید.",
        slug: "the-dark-knight",
        rating: 9.2,
    },
    {
        image: "/assets/slider/slide4.jpg",
        title: "میان زمین و آسمان",
        subject: "داستانی جذاب از انتخاب، امید و ماجراجویی را تماشا کنید.",
        slug: "between-earth-and-sky",
        rating: 8.4,
    },
];