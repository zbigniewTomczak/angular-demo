import{b as d,d as p,e as g}from"./chunk-WU3B5FBS.js";import"./chunk-YLDFNGTG.js";import{Ca as u,Ob as c,Ta as n,Ua as t,_a as o,gb as e,ya as a}from"./chunk-U2FZTEXH.js";var v=class m{constructor(l,i){this.router=l;this.route=i}navigateToHome(){this.router.navigate(["/"])}navigateWithParams(){this.router.navigate(["/routing","user","123"])}navigateWithQueryParams(){this.router.navigate(["/routing"],{queryParams:{page:1,sort:"name"}})}static \u0275fac=function(i){return new(i||m)(a(p),a(d))};static \u0275cmp=u({type:m,selectors:[["app-routing-demo"]],decls:64,vars:0,consts:[[1,"demo-section"],[1,"explanation"],[1,"demo-box"],[1,"button-group"],[3,"click"],[1,"nav-links"],["routerLink","/","routerLinkActive","active"],["routerLink","/components","routerLinkActive","active"],["routerLink","/services","routerLinkActive","active"],["routerLink","/forms","routerLinkActive","active"],[1,"note"],[1,"code-example"]],template:function(i,r){i&1&&(n(0,"div",0)(1,"h2"),e(2,"Routing Demo"),t(),n(3,"div",1)(4,"h3"),e(5,"What is Angular Routing?"),t(),n(6,"p"),e(7,"Angular Router enables navigation between views based on URL changes. It supports:"),t(),n(8,"ul")(9,"li")(10,"strong"),e(11,"Route Configuration"),t(),e(12," - Define routes and their components"),t(),n(13,"li")(14,"strong"),e(15,"Route Parameters"),t(),e(16," - Pass data via URL parameters"),t(),n(17,"li")(18,"strong"),e(19,"Query Parameters"),t(),e(20," - Optional parameters in the URL"),t(),n(21,"li")(22,"strong"),e(23,"Lazy Loading"),t(),e(24," - Load modules/components on demand"),t(),n(25,"li")(26,"strong"),e(27,"Route Guards"),t(),e(28," - Control access to routes"),t()()(),n(29,"div",2)(30,"h3"),e(31,"Navigation Methods"),t(),n(32,"div",3)(33,"button",4),o("click",function(){return r.navigateToHome()}),e(34,"Navigate to Home"),t(),n(35,"button",4),o("click",function(){return r.navigateWithParams()}),e(36,"Navigate with Params"),t(),n(37,"button",4),o("click",function(){return r.navigateWithQueryParams()}),e(38,"Navigate with Query Params"),t()()(),n(39,"div",2)(40,"h3"),e(41,"RouterLink Directive"),t(),n(42,"p"),e(43,"Use "),n(44,"code"),e(45,"routerLink"),t(),e(46," directive for declarative navigation:"),t(),n(47,"div",5)(48,"a",6),e(49,"Home"),t(),n(50,"a",7),e(51,"Components"),t(),n(52,"a",8),e(53,"Services"),t(),n(54,"a",9),e(55,"Forms"),t()(),n(56,"p",10),e(57,"routerLinkActive adds 'active' class to the active link"),t()(),n(58,"div",11)(59,"h3"),e(60,"Code Example"),t(),n(61,"pre")(62,"code"),e(63,`// Route Configuration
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
<a routerLink="/user/123">User 123</a>`),t()()()())},dependencies:[c,g],styles:[".nav-links[_ngcontent-%COMP%]{display:flex;gap:1rem;flex-wrap:wrap;margin-top:1rem}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{padding:.75rem 1.5rem;background:#667eea;color:#fff;text-decoration:none;border-radius:4px;transition:background .3s}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{background:#764ba2}.nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]{background:#28a745;font-weight:700}"]})};export{v as RoutingDemoComponent};
