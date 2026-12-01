import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = {
  admin: "/admin",
  dashboard: "/dashboard",
  login: "/login",
};

const getUser = async (request) => {
  const cookie = request.headers.get("cookie");
  const xsrfToken = request.cookies.get("XSRF-TOKEN")?.value;

  if (!cookie) return null;

  const frontendUrl =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/me`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Cookie: cookie,
          Origin: frontendUrl,
          Referer: frontendUrl,
          ...(xsrfToken && {
            "X-XSRF-TOKEN": decodeURIComponent(xsrfToken),
          }),
        },
        cache: "no-store",
      },
    );
    console.log(response);
    if (response.status === 401 || response.status === 403) return null;

    if (!response.ok) {
      console.error("Auth check failed:", response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Proxy auth error:", error);
    return null;
  }
};

export const proxy = async (request) => {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith(PROTECTED_PREFIXES.admin);
  const isDashboardRoute = pathname.startsWith(PROTECTED_PREFIXES.dashboard);
  const isLoginRoute = pathname.startsWith(PROTECTED_PREFIXES.login);

  // مسیرهای عمومی نیازی به احراز هویت ندارند
  if (!isAdminRoute && !isDashboardRoute && !isLoginRoute) {
    return NextResponse.next();
  }

  const user = await getUser(request);
  console.log("---------------------", user, isLoginRoute);
  const isVerifiedAdmin = Boolean(user?.is_admin && user?.mobile_verified_at);

  // Login
  if (isLoginRoute) {
    if (!user) return NextResponse.next();

    return NextResponse.redirect(
      new URL(isVerifiedAdmin ? "/admin" : "/dashboard", request.url),
    );
  }

  // Admin
  if (isAdminRoute) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (!isVerifiedAdmin) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
  }

  // Dashboard
  if (isDashboardRoute) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (isVerifiedAdmin) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    return NextResponse.next();
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/login", "/login/:path*"],
};
