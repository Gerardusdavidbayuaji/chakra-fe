import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { INSTALLMENTS_QUERY_KEY, listAllInstallments } from "@/utils/apis/installments";
import { getPremium, listPremiums, PREMIUMS_QUERY_KEY, type ListPremiumsParams } from "@/utils/apis/premiums";

export const usePremiums = (params?: ListPremiumsParams) =>
  useQuery({
    queryKey: [...PREMIUMS_QUERY_KEY, "list", params ?? {}],
    queryFn: () => listPremiums(params),
    placeholderData: keepPreviousData,
  });

export const usePremium = (id: string | undefined) =>
  useQuery({
    queryKey: [...PREMIUMS_QUERY_KEY, "detail", id],
    queryFn: () => getPremium(id!),
    enabled: !!id,
  });

export const usePremiumInstallments = (premiumId: string | undefined) =>
  useQuery({
    queryKey: [...INSTALLMENTS_QUERY_KEY, "by-premium", premiumId],
    queryFn: () => listAllInstallments(premiumId!),
    enabled: !!premiumId,
  });
