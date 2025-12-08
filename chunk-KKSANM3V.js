import{b as v,d as k,e as x,f as E}from"./chunk-JWATJP34.js";import"./chunk-AFEPUNK3.js";import{Ca as d,Ob as g,Sa as s,Ta as n,Ua as t,_a as o,gb as e,ob as p,ra as c,ya as r}from"./chunk-62ZA7DPJ.js";var S=()=>({exact:!0}),C=class m{constructor(u,i){this.router=u;this.route=i}navigateToHome(){this.router.navigate(["/"])}navigateWithParams(){this.router.navigate(["/routing","user","123"])}navigateWithQueryParams(){this.router.navigate(["/routing"],{queryParams:{page:1,sort:"name"}})}static \u0275fac=function(i){return new(i||m)(r(k),r(v))};static \u0275cmp=d({type:m,selectors:[["app-routing-demo"]],decls:67,vars:2,consts:[[1,"demo-section"],[1,"explanation"],[1,"demo-box"],[1,"button-group"],[3,"click"],[1,"nav-links"],["routerLink","/","routerLinkActive","active",3,"routerLinkActiveOptions"],["routerLink","/components","routerLinkActive","active"],["routerLink","/services","routerLinkActive","active"],["routerLink","/routing","routerLinkActive","active"],[1,"note"],[1,"code-example"]],template:function(i,a){i&1&&(n(0,"div",0)(1,"h2"),e(2,"Demo nawigacji"),t(),n(3,"div",1)(4,"h3"),e(5,"Co to jest nawigacja w Angularze?"),t(),n(6,"p"),e(7,"Angular Router umo\u017Cliwia nawigacj\u0119 mi\u0119dzy widokami na podstawie zmian URL. Obs\u0142uguje on:"),t(),n(8,"ul")(9,"li")(10,"strong"),e(11,"Route Configuration"),t(),e(12," - Define routes and their components"),t(),n(13,"li")(14,"strong"),e(15,"Route Parameters"),t(),e(16," - Pass data via URL parameters"),t(),n(17,"li")(18,"strong"),e(19,"Query Parameters"),t(),e(20," - Optional parameters in the URL"),t(),n(21,"li")(22,"strong"),e(23,"Lazy Loading"),t(),e(24," - Load modules/components on demand"),t(),n(25,"li")(26,"strong"),e(27,"Route Guards"),t(),e(28," - Control access to routes"),t()()(),n(29,"div",2)(30,"h3"),e(31,"Metody nawigacji"),t(),n(32,"div",3)(33,"button",4),o("click",function(){return a.navigateToHome()}),e(34,"Przejd\u017A do strony g\u0142\xF3wnej"),t(),n(35,"button",4),o("click",function(){return a.navigateWithParams()}),e(36,"Nawiguj z parametrami"),t(),n(37,"button",4),o("click",function(){return a.navigateWithQueryParams()}),e(38,"Nawiguj z parametrami rz\u0105dania"),t()()(),n(39,"div",2)(40,"h3"),e(41,"Dyrektywa RouterLink"),t(),n(42,"p"),e(43,"U\u017Cyj dyrektywy "),n(44,"code"),e(45,"routerLink"),t(),e(46," do deklaratywnej nawigacji:"),t(),n(47,"div",5)(48,"a",6),e(49,"Strona g\u0142\xF3wna"),t(),n(50,"a",7),e(51,"Komponenty"),t(),n(52,"a",8),e(53,"Serwisy"),t(),n(54,"a",9),e(55,"Nawigacja"),t()(),n(56,"p",10),e(57,"Atrybut "),n(58,"code"),e(59,'routerLinkActive="active"'),t(),e(60," dodaje klas\u0119 CSS 'active' do aktywnego linku"),t()(),n(61,"div",11)(62,"h3"),e(63,"Przyk\u0142ad kodu"),t(),n(64,"pre")(65,"code"),e(66,`// Route Configuration
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'user/:id', component: UserComponent },
  { 
    path: 'admin', 
    loadComponent: () => import('./admin.component')
  }
];

// Programmatic Navigation
constructor(private router: Router) {}

navigate() {
  this.router.navigate(['/user', '123']);
}

// Template Navigation
<a routerLink="/user/123">User 123</a>`),t()()()()),i&2&&(c(48),s("routerLinkActiveOptions",p(1,S)))},dependencies:[g,x,E],styles:[".nav-links[_ngcontent-%COMP%]{display:flex;gap:1rem;flex-wrap:wrap;margin-top:1rem}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{padding:.75rem 1.5rem;background:#667eea;color:#fff;text-decoration:none;border-radius:4px;transition:background .3s}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{background:#764ba2}.nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]{background:#28a745;font-weight:700}"]})};export{C as RoutingDemoComponent};
