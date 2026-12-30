(function(){
  "use strict";

  function colors(){
    var light=document.documentElement.classList.contains("light-mode");
    return {
      accent: light ? "#0ea5e9" : "#38bdf8",
      accent2:light ? "#7dd3fc" : "#7dd3fc",
      muted:  light ? "rgba(10,10,15,0.55)" : "rgba(245,245,245,0.5)",
      text:   light ? "#0a0a0f" : "#f5f5f5",
      rule:   light ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.1)",
      split:  light ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.05)"
    };
  }

  /* ============================================================
     [修改] 粉丝趋势图数据
     dates：日期数组（月度数据）
     fansData：月度累计粉丝数
     ============================================================ */
  var dates = [
    "2026.05", "2026.06", "2026.07", "2026.08"
  ];
  var fansData = [
    15000, 38000, 82000, 155000
  ];

  // var chartFans = {
  //   cats: ["哔哩哔哩","快手","抖音"],
  //   data: [
  //     { value:5000,  itemStyle:{color:"#38bdf8"} }, // 哔哩哔哩粉丝数
  //     { value:800,   itemStyle:{color:"#7dd3fc"} }, // 快手粉丝数
  //     { value:1200,  itemStyle:{color:"rgba(245,245,245,0.5)"} } // 抖音粉丝数
  //   ]
  // };

  var viewsChart=null; // fansChart=null;

  function renderViews(){
    var dom=document.getElementById("chart-views");
    if(!dom||typeof echarts==="undefined")return;
    var c=colors();
    if(!viewsChart) viewsChart=echarts.init(dom);
    viewsChart.setOption({
      grid:{left:40,right:20,top:20,bottom:30},
      tooltip:{trigger:"axis"},
      xAxis:{
        type:"category",data:dates,boundaryGap:false,
        axisLine:{lineStyle:{color:c.rule}},
        axisLabel:{color:c.muted,fontSize:10,formatter:null}
      },
      yAxis:{
        type:"value",
        axisLine:{show:false},
        splitLine:{lineStyle:{color:c.split}},
        axisLabel:{color:c.muted,fontSize:10}
      },
      series:[{
        name:"累计粉丝",
        type:"line",
        smooth:true,
        symbol:"circle",symbolSize:8,
        data:fansData,
        lineStyle:{color:c.accent,width:2},
        areaStyle:{
          color:new echarts.graphic.LinearGradient(0,0,0,1,[
            {offset:0,color:c.accent+"66"},
            {offset:1,color:c.accent+"00"}
          ])
        }
      }]
    });
  }

  // function renderFans(){
  //   var dom=document.getElementById("chart-fans");
  //   if(!dom||typeof echarts==="undefined")return;
  //   var c=colors();
  //   if(!fansChart) fansChart=echarts.init(dom);
  //   fansChart.setOption({
  //     grid:{left:50,right:20,top:20,bottom:30},
  //     tooltip:{trigger:"axis",axisPointer:{type:"shadow"}},
  //     xAxis:{
  //       type:"category",data:chartFans.cats,
  //       axisLine:{lineStyle:{color:c.rule}},
  //       axisLabel:{color:c.muted,fontSize:11}
  //     },
  //     yAxis:{
  //       type:"value",
  //       axisLine:{show:false},
  //       splitLine:{lineStyle:{color:c.split}},
  //       axisLabel:{color:c.muted,fontSize:10}
  //     },
  //     series:[{
  //       type:"bar",
  //       barWidth:"42%",
  //       data:chartFans.data,
  //       itemStyle:{borderRadius:[6,6,0,0]}
  //     }]
  //   });
  // }

  function resizeAll(){
    if(viewsChart)viewsChart.resize();
    // if(fansChart)fansChart.resize();
  }

  var viewsRendered=false; // fansRendered=false;
  function init(){
    var root=document.getElementById("snapContainer");
    if(!root){return;}
    var pages=root.querySelectorAll(".snap-page");
    var ob=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var idx=en.target.getAttribute("data-page");
          if(idx==="2"&&!viewsRendered){viewsRendered=true;setTimeout(renderViews,100);}
          // if(idx==="3"&&!fansRendered){fansRendered=true;setTimeout(renderFans,100);}

        }
      });
    },{root:root,threshold:0.3});
    pages.forEach(function(p){ob.observe(p);});
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",init);
  }else{init();}

  window.addEventListener("themechange",function(){
    if(viewsChart)renderViews();
    // if(fansChart)renderFans();

  });

  window.addEventListener("resize",resizeAll);
})();
