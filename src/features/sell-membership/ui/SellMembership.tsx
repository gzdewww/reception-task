import { useState } from "react";
import { FiShoppingBag } from "react-icons/fi";
import {
  getClientMembershipStatus,
  purchaseMembership,
  selectClientById,
} from "@/entities/client";
import { selectPlans } from "@/entities/plan";
import { formatDate } from "@/shared/lib/date";
import { useAppDispatch, useAppSelector } from "@/shared/lib/redux";
import { Select } from "@/shared/ui/select";
import { Button } from "@/shared/ui/button";
import styles from "./SellMembership.module.scss";

interface SellMembershipProps {
  clientId: number;
}

export default function SellMembership({ clientId }: SellMembershipProps) {
  const selectId = `plan-${clientId}`;
  const dispatch = useAppDispatch();
  const client = useAppSelector((state) => selectClientById(state, clientId));
  const plans = useAppSelector(selectPlans);
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);

  const handlePlanChange = (title: string) => {
    const plan = plans.find((plan) => plan.title === title);
    setSelectedPlanId(plan?.id ?? null);
  };

  const handlePurchase = () => {
    if (!selectedPlan) return;

    dispatch(
      purchaseMembership({
        clientId,
        date: formatDate(new Date()),
        planId: selectedPlan.id,
        days: selectedPlan.days,
        visits: selectedPlan.visits,
      }),
    );
    setSelectedPlanId(null);
  };

  if (!client || getClientMembershipStatus(client) === "active") return null;

  return (
    <div className={styles.purchase}>
      <label className={styles.label} htmlFor={selectId}>
        Новый абонемент
      </label>
      <div className={styles.controls}>
        <Select
          id={selectId}
          className={styles.select}
          options={plans.map((plan) => plan.title)}
          value={selectedPlan?.title ?? ""}
          onChange={(event) => handlePlanChange(event.currentTarget.value)}
          placeholder="Выберите план"
          disabled={plans.length === 0}
        />
        <Button
          icon={FiShoppingBag}
          disabled={!selectedPlan}
          onClick={handlePurchase}
        >
          Продать
        </Button>
      </div>
      {selectedPlan && (
        <dl className={styles.summary} aria-live="polite">
          <div>
            <dt>Цена</dt>
            <dd>
              {new Intl.NumberFormat("ru-RU", {
                style: "currency",
                currency: "RUB",
                maximumFractionDigits: 0,
              }).format(selectedPlan.price)}
            </dd>
          </div>
          <div>
            <dt>Срок, дней</dt>
            <dd>{selectedPlan.days}</dd>
          </div>
          <div>
            <dt>Занятия</dt>
            <dd>{selectedPlan.visits ?? "Безлимит"}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}
