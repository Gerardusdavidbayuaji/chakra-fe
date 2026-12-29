import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  listUnappliedPayments,
  UNAPPLIED_PAYMENTS_QUERY_KEY,
  type ListUnappliedPaymentsParams,
} from "@/utils/apis/payments";

export const useUnappliedPayments = (params?: ListUnappliedPaymentsParams) =>
  useQuery({
    queryKey: [...UNAPPLIED_PAYMENTS_QUERY_KEY, params ?? {}],
    queryFn: () => listUnappliedPayments(params),
    placeholderData: keepPreviousData,
  });
