import { useState } from "react";
import { Link } from "wouter";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

const labels = {
  fullName: "الاسم بالكامل", phone: "رقم الهاتف / واتساب", email: "بريد Gmail", age: "العمر (18+)",
  educationalStage: "المرحلة التعليمية", readingHabits: "عاداتك القرائية", interests: "اهتماماتك القرائية والموضوعات المفضلة",
  recentBook: "آخر كتاب قرأته", favoriteAuthor: "كاتبك المفضل", participationReadiness: "استعدادك للمشاركة بانتظام",
  readingLanguage: "لغة القراءة المفضلة", expectedBenefits: "ما الذي تتوقع أن تستفيده من النادي؟",
  availability: "الأيام والأوقات المناسبة للقاءات", referralSource: "كيف عرفت بالنادي؟",
};
const initial = { fullName:"", phone:"", email:"", age:18, educationalStage:"", readingHabits:"", interests:"", recentBook:"", favoriteAuthor:"", participationReadiness:"مستعد", readingLanguage:"العربية", expectedBenefits:"", volunteerInterest:false, availability:"", referralSource:"", agreedToRules:false, website:"" };

export function RegisterPage(){
  const [form,setForm]=useState(initial); const [sent,setSent]=useState(false);
  const submit=trpc.registration.submit.useMutation({onSuccess:()=>setSent(true),onError:e=>toast.error(e.message)});
  if(sent)return <PortalShell title="وصل طلبك" subtitle="تم استلام طلب التسجيل. سيراجعه فريق النادي، ويمكنك متابعة الروابط المجتمعية من الصفحة الرئيسية."/>;
  const field=(name:keyof typeof labels, multi=false)=><label className="portal-field" key={name}><span>{labels[name]} *</span>{multi?<textarea required value={String(form[name])} onChange={e=>setForm({...form,[name]:e.target.value})}/>:<input required={name!="recentBook"&&name!="favoriteAuthor"} type={name==="email"?"email":name==="age"?"number":"text"} min={name==="age"?18:undefined} value={String(form[name])} onChange={e=>setForm({...form,[name]:name==="age"?Number(e.target.value):e.target.value})}/>}</label>;
  return <PortalShell title="طلب عضوية New Book Club" subtitle="نرحب بالمبتدئين. التسجيل الداخلي متاح للبالغين 18 سنة فأكثر." back><form className="portal-form" onSubmit={e=>{e.preventDefault();submit.mutate(form)}}>
    {field("fullName")}{field("phone")}{field("email")}{field("age")}
    <label className="portal-field"><span>{labels.educationalStage} *</span><select required value={form.educationalStage} onChange={e=>setForm({...form,educationalStage:e.target.value})}><option value="">اختاري</option><option>ثانوي (18+)</option><option>جامعة</option><option>خريج</option><option>أخرى</option></select></label>
    {field("readingHabits",true)}{field("interests",true)}{field("recentBook")}{field("favoriteAuthor")}
    <label className="portal-field"><span>{labels.participationReadiness} *</span><select value={form.participationReadiness} onChange={e=>setForm({...form,participationReadiness:e.target.value})}><option>مستعد</option><option>أحتاج معرفة التفاصيل أولًا</option></select></label>
    <label className="portal-field"><span>{labels.readingLanguage} *</span><select value={form.readingLanguage} onChange={e=>setForm({...form,readingLanguage:e.target.value})}><option>العربية</option><option>الإنجليزية</option><option>العربية والإنجليزية</option></select></label>
    {field("expectedBenefits",true)}<label className="portal-check"><input type="checkbox" checked={form.volunteerInterest} onChange={e=>setForm({...form,volunteerInterest:e.target.checked})}/> أرغب في التطوع ضمن فريق النادي</label>{field("availability",true)}{field("referralSource")}
    <label className="portal-check"><input type="checkbox" required checked={form.agreedToRules} onChange={e=>setForm({...form,agreedToRules:e.target.checked})}/> أوافق على قواعد النادي وسياسة الخصوصية واحتفاظ بياناتي حسب سياسة النادي (90 يومًا للحالات غير المقبولة وبعد انتهاء العضوية)</label>
    <input className="portal-honeypot" aria-hidden="true" tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>setForm({...form,website:e.target.value})}/>
    <button className="button button-primary" disabled={submit.isPending}>{submit.isPending?"جارٍ الإرسال…":"إرسال طلب التسجيل"}</button>
    <p className="portal-note">تُتاح بيانات الطلب لفريق الإدارة المصرح فقط. الأسئلة مطابقة لمحاور نموذج النادي المقدم، مع قصر التسجيل الداخلي حاليًا على 18+.</p>
  </form></PortalShell>;
}

export function AdminPage(){
  const auth=useAuth(); const isAdmin=trpc.auth.siteAdmin.useQuery(undefined,{enabled:!!auth.user});
  const apps=trpc.admin.applications.useQuery(undefined,{enabled:isAdmin.data===true}); const posts=trpc.admin.forumPosts.useQuery(undefined,{enabled:isAdmin.data===true}); const values=trpc.content.publicValues.useQuery(); const utils=trpc.useUtils();
  const status=trpc.admin.setApplicationStatus.useMutation({onSuccess:()=>utils.admin.applications.invalidate(),onError:e=>toast.error(e.message)});
  const end=trpc.admin.endMembership.useMutation({onSuccess:()=>utils.admin.applications.invalidate()}); const del=trpc.admin.deleteApplication.useMutation({onSuccess:()=>utils.admin.applications.invalidate()});
  const mod=trpc.admin.moderateForumPost.useMutation({onSuccess:()=>utils.admin.forumPosts.invalidate()}); const delPost=trpc.admin.deleteForumPost.useMutation({onSuccess:()=>utils.admin.forumPosts.invalidate()});
  const save=trpc.content.save.useMutation({onSuccess:()=>{utils.content.publicValues.invalidate();toast.success("تم حفظ المحتوى")},onError:e=>toast.error(e.message)});
  const [key,setKey]=useState("homepage"); const [value,setValue]=useState("{\n  \"heroBodyAr\": \"\",\n  \"heroBodyEn\": \"\",\n  \"joinBodyAr\": \"\",\n  \"joinBodyEn\": \"\",\n  \"googleFormLink\": \"\",\n  \"facebookLink\": \"\",\n  \"whatsappLink\": \"\",\n  \"supportLink\": \"\",\n  \"books\": []\n}");
  if(!auth.user)return <PortalShell title="منطقة الإدارة" subtitle="سجّلي الدخول بحساب Manus المرتبط بأحد عناوين الإدارة المصرّح بها."><button className="button button-primary" onClick={()=>startLogin()}>تسجيل الدخول</button></PortalShell>;
  if(isAdmin.data===false)return <PortalShell title="لا يوجد صلاحية إدارة" subtitle="هذا الحساب غير موجود في قائمة مسؤولي الموقع." back/>;
  return <PortalShell title="إدارة New Book Club" subtitle="طلبات العضوية والمحتوى والمنتدى — التغييرات تحفظ من لوحة الموقع." back><section className="portal-section"><h2>طلبات العضوية ({apps.data?.length??0})</h2>{apps.data?.map(a=><article className="portal-row" key={a.id}><b>{a.fullName}</b><span>{a.email} · {a.phone} · {a.age}+ · {a.educationalStage}</span><span>الحالة: {a.status} · أُرسل: {new Date(a.createdAt).toLocaleDateString()}</span><p>عادات القراءة: {a.readingHabits}</p><p>الاهتمامات: {a.interests}</p><p>آخر كتاب: {a.recentBook||"—"} · الكاتب المفضل: {a.favoriteAuthor||"—"}</p><p>الاستعداد: {a.participationReadiness} · اللغة: {a.readingLanguage} · متطوع: {a.volunteerInterest?"نعم":"لا"}</p><p>الفوائد المتوقعة: {a.expectedBenefits}</p><p>المواعيد: {a.availability} · مصدر التعرف: {a.referralSource}</p><div className="portal-actions"><button onClick={()=>status.mutate({id:a.id,status:"accepted"})}>قبول</button><button onClick={()=>status.mutate({id:a.id,status:"rejected"})}>رفض</button>{a.status==="accepted"&&<button onClick={()=>end.mutate({id:a.id})}>إنهاء العضوية</button>}<button onClick={()=>del.mutate({id:a.id})}>حذف الآن</button></div></article>)}</section>
  <section className="portal-section"><h2>تعديل المحتوى والروابط والكتب</h2><select value={key} onChange={e=>{setKey(e.target.value);setValue(values.data?.[e.target.value]??"{}")}}><option value="homepage">الصفحة الرئيسية (JSON)</option>{Object.keys(values.data??{}).map(k=><option key={k} value={k}>{k}</option>)}</select><textarea className="portal-json" value={value} onChange={e=>setValue(e.target.value)}/><button className="button button-primary" onClick={()=>save.mutate({key,value})}>حفظ محتوى JSON</button><p className="portal-note">يتم التحقق من JSON قبل الحفظ. مفاتيح homepage تتيح تحرير العناوين والوصف والروابط وقائمة الكتب.</p></section>
  <section className="portal-section"><h2>إشراف المنتدى</h2>{posts.data?.map(p=><article className="portal-row" key={p.id}><b>{p.title}</b><p>{p.body}</p><span>{p.status}</span><div className="portal-actions"><button onClick={()=>mod.mutate({id:p.id,status:"published"})}>نشر</button><button onClick={()=>mod.mutate({id:p.id,status:"hidden"})}>إخفاء</button><button onClick={()=>delPost.mutate({id:p.id})}>حذف</button></div></article>)}</section></PortalShell>;
}

export function ForumPage(){
  const auth=useAuth();const [title,setTitle]=useState("");const [body,setBody]=useState("");const q=trpc.forum.list.useQuery(undefined,{enabled:!!auth.user,retry:false});const utils=trpc.useUtils();
  const create=trpc.forum.create.useMutation({onSuccess:()=>{setTitle("");setBody("");utils.forum.list.invalidate();toast.success("أُرسل موضوعك للمراجعة")},onError:e=>toast.error(e.message)});
  return <PortalShell title="المنتدى العلمي والقرائي" subtitle="نقاشات نصية مبنية على القراءة والأدلة، بإشراف فريق الإدارة." back>{!auth.user?<button className="button button-primary" onClick={()=>startLogin()}>سجّل الدخول بحساب العضوية</button>:<><form className="portal-form" onSubmit={e=>{e.preventDefault();create.mutate({title,body})}}><label className="portal-field"><span>عنوان النقاش</span><input minLength={8} required value={title} onChange={e=>setTitle(e.target.value)}/></label><label className="portal-field"><span>السؤال أو الفكرة</span><textarea minLength={30} required value={body} onChange={e=>setBody(e.target.value)}/></label><button className="button button-primary">إرسال للمراجعة</button></form>{q.error?<p className="portal-note">يتطلب المنتدى عضوية مقبولة ونشطة، مع تسجيل الدخول بالبريد نفسه الموجود في الطلب المقبول.</p>:q.data?.map(p=><article className="portal-row" key={p.id}><h3>{p.title}</h3><p>{p.body}</p><small>{new Date(p.createdAt).toLocaleDateString()}</small></article>)}</>}</PortalShell>;
}

function PortalShell({title,subtitle,children,back=false}:{title:string;subtitle:string;children?:React.ReactNode;back?:boolean}){return <main className="portal-shell" dir="rtl"><header className="portal-head"><Link href="/" className="portal-brand">NEW BOOK CLUB · NEX EGYPT</Link><h1>{title}</h1><p>{subtitle}</p>{back&&<Link href="/">العودة للموقع</Link>}</header>{children}</main>}
