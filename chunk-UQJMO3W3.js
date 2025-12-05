import{$a as f,Ca as s,Oa as g,Ob as h,Qa as E,Ra as p,Wa as n,Xa as e,da as r,gb as t,hb as a,ra as d,ya as c,yb as C}from"./chunk-U2FZTEXH.js";function y(l,o){if(l&1&&(n(0,"div",6),t(1),e()),l&2){let i=o.$implicit;d(),a(i)}}var u=class l{constructor(o){this.cdr=o;this.addLog("Constructor called")}logs=r([]);counter=r(0);intervalId;ngOnInit(){this.addLog("ngOnInit - Component initialized"),this.intervalId=setInterval(()=>{this.counter.update(o=>o+1)},1e3)}ngAfterViewInit(){this.addLog("ngAfterViewInit - View initialized")}ngAfterViewChecked(){this.counter()%5===0&&this.addLog(`ngAfterViewChecked - View checked (counter: ${this.counter()})`)}ngOnDestroy(){this.addLog("ngOnDestroy - Component destroyed"),this.intervalId&&clearInterval(this.intervalId)}addLog(o){let i=new Date().toLocaleTimeString();this.logs.update(m=>[...m,`[${i}] ${o}`])}clearLogs(){this.logs.set([])}static \u0275fac=function(i){return new(i||l)(c(C))};static \u0275cmp=s({type:l,selectors:[["app-lifecycle-demo"]],decls:56,vars:1,consts:[[1,"demo-section"],[1,"explanation"],[1,"demo-box"],[3,"click"],[1,"logs-container"],[1,"logs"],[1,"log-item"],[1,"code-example"]],template:function(i,m){i&1&&(n(0,"div",0)(1,"h2"),t(2,"Lifecycle Hooks Demo"),e(),n(3,"div",1)(4,"h3"),t(5,"Component Lifecycle"),e(),n(6,"p"),t(7,"Angular components go through a lifecycle managed by Angular. Key hooks:"),e(),n(8,"ul")(9,"li")(10,"strong"),t(11,"ngOnInit"),e(),t(12," - Called once after first ngOnChanges"),e(),n(13,"li")(14,"strong"),t(15,"ngOnDestroy"),e(),t(16," - Called before component is destroyed"),e(),n(17,"li")(18,"strong"),t(19,"ngAfterViewInit"),e(),t(20," - Called after view is initialized"),e(),n(21,"li")(22,"strong"),t(23,"ngAfterViewChecked"),e(),t(24," - Called after every check of component's view"),e(),n(25,"li")(26,"strong"),t(27,"ngOnChanges"),e(),t(28," - Called when input properties change"),e(),n(29,"li")(30,"strong"),t(31,"ngDoCheck"),e(),t(32," - Custom change detection"),e()()(),n(33,"div",2)(34,"h3"),t(35,"Lifecycle Events"),e(),n(36,"p"),t(37,"Counter: "),n(38,"strong"),t(39),e()(),n(40,"p"),t(41,"Watch the console and logs below to see lifecycle hooks in action!"),e(),n(42,"button",3),f("click",function(){return m.clearLogs()}),t(43,"Clear Logs"),e(),n(44,"div",4)(45,"h4"),t(46,"Lifecycle Logs:"),e(),n(47,"div",5),E(48,y,2,1,"div",6,g),e()()(),n(50,"div",7)(51,"h3"),t(52,"Code Example"),e(),n(53,"pre")(54,"code"),t(55,`export class MyComponent implements OnInit, OnDestroy {
  ngOnInit() {
    // Initialize component
    // Fetch data
    // Subscribe to observables
  }
  
  ngOnDestroy() {
    // Cleanup
    // Unsubscribe from observables
    // Clear timers/intervals
  }
  
  ngAfterViewInit() {
    // Access view children
    // Initialize third-party libraries
  }
}`),e()()()()),i&2&&(d(39),a(m.counter()),d(9),p(m.logs()))},dependencies:[h],styles:[".logs-container[_ngcontent-%COMP%]{margin-top:1.5rem}.logs-container[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{color:#667eea;margin-bottom:1rem}.logs-container[_ngcontent-%COMP%]   .logs[_ngcontent-%COMP%]{max-height:300px;overflow-y:auto;background:#2d2d2d;padding:1rem;border-radius:4px}.logs-container[_ngcontent-%COMP%]   .logs[_ngcontent-%COMP%]   .log-item[_ngcontent-%COMP%]{color:#f8f8f2;font-family:Courier New,monospace;font-size:.875rem;padding:.25rem 0;border-bottom:1px solid #444}.logs-container[_ngcontent-%COMP%]   .logs[_ngcontent-%COMP%]   .log-item[_ngcontent-%COMP%]:last-child{border-bottom:none}"]})};export{u as LifecycleDemoComponent};
