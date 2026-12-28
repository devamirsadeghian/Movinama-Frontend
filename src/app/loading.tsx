import Loader from "@/components/ui/Loader";

export default function Loading() {
    return <Loader fullScreen text="در حال بارگذاری MOVINAMA..." />;
}


/*

export default function FilmsPage() {
  const {
    data: films,
    isLoading,
    isError,
  } = useGetMoviesQuery();

  if (isLoading) {
    return <Loader text="در حال دریافت فیلم‌ها..." />;
  }

  if (isError) {
    return (
      <p className="py-20 text-center text-red-500">
        دریافت اطلاعات با خطا مواجه شد!
      </p>
    );
  }

  return (
    <div>
      {films?.map((Tab) => (
        <div key={Tab.id}>
          {Tab.title}
        </div>
      ))}
    </div>
  );
}

 */