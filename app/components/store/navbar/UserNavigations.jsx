"use client";
import { useAuth } from "@/(auth)/service/auth";
import { useCartContext } from "@/context/CartContext";
import Link from "next/link";
import React from "react";

const UserNavigations = () => {
  const { user } = useAuth();
  const { count } = useCartContext();
  return (
    <div className=" hidden md:flex ">
      {user && (
        <Link
          href="/dashboard/favorites"
          className="icon-btn relative"
          aria-label="علاقه‌مندی‌ها"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </Link>
      )}
      <Link
        href={user ? "/dashboard/cart" : "/cart"}
        className="icon-btn relative"
        aria-label="سبد خرید"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </Link>
      {user ? (
        <Link
          href="/dashboard"
          className="icon-btn hidden md:flex"
          aria-label="حساب کاربری"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </Link>
      ) : (
        <Link
          href="/login"
          className="btn hidden md:flex"
          aria-label="حساب کاربری"
        >
          ورود
        </Link>
      )}
    </div>
  );
};

export default UserNavigations;
