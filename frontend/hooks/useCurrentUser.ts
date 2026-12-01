"use client";

import { useQuery } from "@tanstack/react-query";
import { getMe, getToken } from "@/lib/auth";

export function useCurrentUser() {

	const { data: user, isLoading, isError } = useQuery(
		{
		queryKey: ["me"],
		queryFn: getMe,
		retry: false,
		enabled: typeof window !== "undefined" && !!getToken(),
		}
	);

	const name = user?.email.split("@")[0] ?? "";
	const initials = name.slice(0, 2).toUpperCase();

	return { user: user ?? null, name, initials, loading: isLoading, error: isError };
}
