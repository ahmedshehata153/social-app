import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function useRouting(key, api, header) {
  const { isLoading, isError, error, data } = useQuery({
    queryKey: key,
    queryFn: getData,
    select: (data) => data.data,
  });

  function getData() {
    return axios.get(api, header);
  }
  return { isLoading, isError, error, data };
}
