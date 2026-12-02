"use client";

import AvailablePlans from "@/components/billing/AvailablePlans";
import BillingHeader from "@/components/billing/BillingHeader";
import CurrentPlanCard from "@/components/billing/CurrentPlanCard";
import PaymentHistory from "@/components/billing/PaymentHistory";
import TeamUsageCard from "@/components/billing/TeamUsageCard";

import { type Billing, getBilling, getPayments, Payment } from "@/lib/api/billing";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export default function BillingPage() {
  const { user, loading, error: userError } = useCurrentUser();

  const [billingInformation, setBillingInformation] = useState<Billing | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = user?.role === "Admin";

  async function loadBilling() {
    try {
      setError(null);

      const getbilling = await getBilling();
      setBillingInformation(getbilling);

      const getpayments = await getPayments();
      setPayments(getpayments);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to load billing";

      setError(message);
      toast.error(message);
    }
  }

  useEffect(() => {
    if (isAdmin) {
      void loadBilling();
    }
  }, [isAdmin]);

  if (loading) {
    return <BillingSkeleton />;
  }

  if (userError || !user) {
    return (
      <div className="page-d">
        <BillingHeader />
        <p className="text-destructive">
          Unable to load your account information.
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="page-d">
        <BillingHeader />

        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <ShieldAlert className="size-12 text-muted-foreground" />

            <h2 className="text-xl font-semibold">
              Admin access required
            </h2>

            <p className="max-w-md text-sm text-muted-foreground">
              Only organization administrators can access and manage
              billing. Please contact your organization administrator
              to request admin access.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-d">
        <BillingHeader />

        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12">
            <p className="text-destructive">{error}</p>

            <Button onClick={loadBilling} variant="outline">
              Try again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!billingInformation) {
    return <BillingSkeleton />;
  }

  return (
    <div className="page-d">
      <BillingHeader />

      <div className="grid gap-4 md:grid-cols-2">
        <CurrentPlanCard
          billinginfo={billingInformation}
          onCancelledPlan={loadBilling}
        />

        <TeamUsageCard billinginfo={billingInformation} />
      </div>

      <AvailablePlans
        billinginfo={billingInformation}
        onPlanChanged={loadBilling}
      />

      <PaymentHistory payments={payments} />
    </div>
  );
}

function BillingSkeleton() {
  return (
    <div className="page-d space-y-6">
      <BillingHeader />

      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Skeleton className="h-72 w-full rounded-xl" />
        <Skeleton className="h-72 w-full rounded-xl" />
        <Skeleton className="h-72 w-full rounded-xl" />
      </div>

      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );
}