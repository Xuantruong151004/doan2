import "./chunk-GLLL6ZVE.js";

// src/app/features/admin/admin.routes.ts
var adminRoutes = [
  {
    path: "",
    // Layout chính cho phần admin (có sidebar, header)
    loadComponent: () => import("./chunk-PX7TVC4U.js").then((m) => m.AdminLayoutComponent),
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-OBSPW64T.js").then((m) => m.DashboardComponent)
      },
      {
        path: "products",
        loadComponent: () => import("./chunk-IWCI7D6W.js").then((m) => m.ProductManagementComponent)
      },
      {
        path: "orders",
        loadComponent: () => import("./chunk-INPPSLQ4.js").then((m) => m.OrderManagementComponent)
      },
      {
        path: "customers",
        loadComponent: () => import("./chunk-3V4CCJXL.js").then((m) => m.CustomerManagementComponent)
      },
      {
        path: "vouchers",
        loadComponent: () => import("./chunk-2FTLBLKA.js").then((m) => m.VoucherManagementComponent)
      },
      {
        path: "reviews",
        loadComponent: () => import("./chunk-TMIGBWYT.js").then((m) => m.ReviewManagementComponent)
      },
      {
        path: "admins",
        loadComponent: () => import("./chunk-4KOMFNKU.js").then((m) => m.AdminManagementComponent)
      }
    ]
  },
  {
    path: "login",
    loadComponent: () => import("./chunk-QKSX4C27.js").then((m) => m.AdminLoginComponent)
  }
];
export {
  adminRoutes
};
//# sourceMappingURL=chunk-KHWAICH6.js.map
