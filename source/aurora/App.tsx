import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Circle, Chrome, Github, Eye, EyeOff, Check } from "lucide-react";
import "./index.css";
const h=React.createElement;
export default function App(){
const [phase,setPhase]=useState(0),[login,setLogin]=useState(false),[notice,setNotice]=useState("");
const reduced=useReducedMotion(),videoRef=useRef(null);
useEffect(()=>{const v=videoRef.current;if(!v)return;const sync=()=>{if(reduced||document.hidden||innerWidth<1024)v.pause();else v.play().catch(()=>{})};sync();document.addEventListener("visibilitychange",sync);window.addEventListener("resize",sync);return()=>{document.removeEventListener("visibilitychange",sync);window.removeEventListener("resize",sync)}},[reduced]);
const item={hidden:{opacity:0,y:10},shown:{opacity:1,y:0,transition:{duration:reduced?0:.5}}};
const steps=["Register your identity","Configure your studio","Finalize your profile"];
function submit(e){e.preventDefault();setNotice("");if(login){setNotice("This is a portfolio demo. No account has been authenticated.");return}setPhase(p=>Math.min(3,p+1))}
function changeLogin(){setPhase(0);setLogin(x=>!x);setNotice("")}
return h("main",{className:"aurora-main"},
h("aside",{className:"hero"},
h("video",{ref:videoRef,muted:true,loop:true,playsInline:true,autoPlay:!reduced,preload:"none","aria-hidden":true},h("source",{src:"https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4",type:"video/mp4"})),
h(motion.div,{className:"hero-content",initial:reduced?false:"hidden",animate:"shown",variants:{hidden:{opacity:0},shown:{opacity:1,transition:{staggerChildren:.15,delayChildren:.2}}}},
h(motion.div,{className:"brand",variants:item},h(Circle,{size:19,fill:"white"}),"Aurora"),
h(motion.div,{variants:item,className:"hero-heading"},h("h1",null,"Join Aurora"),h("p",null,"Follow these 3 quick phases to activate your space.")),
h(motion.div,{variants:item,className:"steps"},steps.map((text,i)=>h(StepItem,{key:text,number:i+1,text,active:i===Math.min(phase,2),done:phase>i}))))),
h("section",{className:"form-side"},
h(motion.div,{className:"form-content",initial:reduced?false:{opacity:0},animate:{opacity:1},transition:{duration:reduced?0:.8,ease:"easeOut"}},
h("a",{className:"back",href:"/showcase.html"},"← UI/UX Showcase"),
h("header",null,h("h2",null,phase===3?"Welcome to Aurora":login?"Log in":phase===1?"Configure your studio":phase===2?"Finalize your profile":"Create New Profile"),h("p",null,phase===3?"Your demo profile is ready.":phase===0?"Input your basic details to begin the journey.":phase===1?"Give your creative workspace a name.":"Choose how your profile will appear.")),
phase===3?h("div",{className:"success"},h(Check,{size:36}),h("p",null,"Demo complete. No account or personal information was saved."),h("button",{className:"submit",onClick:()=>setPhase(0)},"Start again")):
h(React.Fragment,null,phase===0&&h(React.Fragment,null,h("div",{className:"socials"},h(SocialButton,{icon:Chrome,label:"Google",onClick:()=>setNotice("Google sign-in is a visual demo, not connected to OAuth.")}),h(SocialButton,{icon:Github,label:"Github",onClick:()=>setNotice("Github sign-in is a visual demo, not connected to OAuth.")})),h("div",{className:"divider"},h("span",null,"Or"))),
h("form",{onSubmit:submit,key:login?"login":phase},
phase===0?h(React.Fragment,null,!login&&h("div",{className:"field-row"},h(InputGroup,{label:"First Name",placeholder:"Jane",type:"text"}),h(InputGroup,{label:"Last Name",placeholder:"Doe",type:"text"})),h(InputGroup,{label:"Email",placeholder:"name@example.com",type:"email"}),h(InputGroup,{label:"Password",placeholder:"Enter password",type:"password"})):phase===1?h(InputGroup,{label:"Studio name",placeholder:"My studio",type:"text"}):h(InputGroup,{label:"Display name",placeholder:"Your display name",type:"text"}),
h("button",{type:"submit",className:"submit"},login?"Log in":phase===0?"Create Account":phase===1?"Continue":"Finish profile")),
h("p",{className:"form-footer"},phase>0?h("button",{onClick:()=>setPhase(p=>p-1)},"← Previous step"):h(React.Fragment,null,login?"New to Aurora? ":"Member of the team? ",h("button",{onClick:changeLogin},login?"Create account":"Log in")))),
notice&&h("p",{className:"notice",role:"status"},notice),
h("p",{className:"demo-note"},"Interactive design demo · no data is transmitted."))))
}
function StepItem({number,text,active=false,done=false}){return h("div",{className:"step"+(active?" active":"")},h("span",null,done?"✓":number),text)}
function SocialButton({icon:Icon,label,onClick}){return h("button",{type:"button",className:"social",onClick},h(Icon,{size:18}),label)}
function InputGroup({label,placeholder,type}){const [show,setShow]=useState(false);return h("label",{className:"field"},h("span",null,label),h("span",{className:"input-wrap"},h("input",{type:type==="password"&&show?"text":type,placeholder,required:true,minLength:type==="password"?8:undefined,autoComplete:type==="password"?"new-password":type==="email"?"email":"off"}),type==="password"&&h("button",{type:"button",className:"eye",onClick:()=>setShow(x=>!x),"aria-label":show?"Hide password":"Show password"},h(show?EyeOff:Eye,{size:18}))),type==="password"&&h("small",null,"Requires at least 8 symbols."))}
