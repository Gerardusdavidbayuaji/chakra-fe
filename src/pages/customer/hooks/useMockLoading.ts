import { useEffect, useState } from "react";

/** Meniru waktu muat data agar skeleton terlihat; true selama `ms` milidetik pertama. */
const useMockLoading = (ms = 600) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(timer);
  }, [ms]);

  return loading;
};

export default useMockLoading;
