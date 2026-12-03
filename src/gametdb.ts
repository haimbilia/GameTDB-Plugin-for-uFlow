// GameTDB media provider for uFlow. See API.md for host calls and return values.
declare function xmlText(field: string): string;
declare function xmlAttr(field: string, attribute: string): string;
declare function xmlLocalized(group: string, attr: string, value: string, field: string): string;
declare function isEnabled(key: string): boolean;
export const settings = [
    {id:"front",label:"Front covers",enabled:true},
    {id:"sleeve",label:"Full sleeves",enabled:true},
    {id:"metadata",label:"Game metadata",enabled:true}
];
export const api = 1;
export const id = "gametdb";
export const name = "GameTDB";
export const version = "1.0.0";
export const action = "Download covers & metadata (GameTDB)";
export const domains = ["art.gametdb.com", "www.gametdb.com"];
export const record = "game";
export const key = "id";
const languages: Record<string,string> = {zhs:"ZHCN",zht:"ZHTW",ja:"JA"};
const regions: Record<string,string> = {E:"US",N:"US",J:"JA",K:"KO",Q:"KO",T:"KO",W:"ZH",R:"RU",D:"DE",F:"FR",I:"IT",S:"ES",H:"NL",U:"AU"};
const regionNames: Record<string,string> = {"NTSC-U":"USA","NTSC-J":"Japan","NTSC-K":"Korea"};
function alphaNumeric(id: string): boolean {
    for(let i=0;i<id.length;i++) if(!"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".includes(id[i])) return false;
    return true;
}
export function identify(platform: string, title: string, product: string, company: string): string {
    if(platform==="wiiu"){
        const parts=product.toUpperCase().split("-");
        const code=parts[parts.length-1];
        if(code.length!==4 || company.length<2)return "";
        const result=code+company.slice(-2).toUpperCase();
        return alphaNumeric(result)?result:"";
    }
    const result=title.toUpperCase();
    return (platform==="wii" || platform==="gamecube") && result.length===6 && alphaNumeric(result)?result:"";
}
export function artwork(platform: string, id: string, kind: string, language: string): string[] {
    if(!isEnabled(kind))return [];
    const wiiu=platform==="wiiu";
    const folder=kind==="front"?(wiiu?"coverHQ":"cover"):"coverfullHQ";
    const locale=languages[language] || language.toUpperCase();
    const order=[regions[id[3]] || (locale==="ZHCN" || locale==="ZHTW"?"ZH":locale), "EN","US","JA","OTHER"];
    const urls: string[]=[];
    for(const region of order){
        const url="https://art.gametdb.com/"+(wiiu?"wiiu":"wii")+"/"+folder+"/"+region+"/"+id+(wiiu?".jpg":".png");
        if(!urls.includes(url))urls.push(url);
    }
    return urls;
}
export function database(platform: string): string {
    if(!isEnabled("metadata"))return "";
    return "https://www.gametdb.com/"+(platform==="wiiu"?"wiiutdb":"wiitdb")+".zip";
}
function localized(field: string, locale: string): string {
    const local=xmlLocalized("locale","lang",locale,field);
    if(local.length>0)return local;
    const english=xmlLocalized("locale","lang","EN",field);
    return english.length>0?english:xmlLocalized("locale","lang","",field);
}
function pad(value: string): string { return value.length===1?"0"+value:value; }
export function metadata(language: string): Record<string,string> {
    const locale=languages[language] || language.toUpperCase();
    const year=xmlAttr("date","year"), month=xmlAttr("date","month"), day=xmlAttr("date","day");
    let date=year;
    if(year.length===4 && Number(month)>=1 && Number(month)<=12){
        date+="-"+pad(month);
        if(Number(day)>=1 && Number(day)<=31)date+="-"+pad(day);
    }
    const region=xmlText("region"), rating=xmlAttr("rating","type"), age=xmlAttr("rating","value"), players=xmlAttr("input","players");
    return {title:localized("title",locale), description:localized("synopsis",locale), developer:xmlText("developer"),
        publisher:xmlText("publisher"),genres:xmlText("genre"),region:region.startsWith("PAL")?"Europe":regionNames[region]||region,
        age_rating:rating.length>0 && age.length>0?rating+" "+age:"",release_date:date,max_players:Number(players)>1?"1-"+players:players};
}
