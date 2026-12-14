const siteRows=[['Jodrell Bank',53.2353,-2.3054],['Greenwich',51.4779,0],['Mauna Kea',19.82,-155.47],['Paranal',-24.63,-70.40],['La Silla',-29.26,-70.73],['Siding Spring',-31.27,149.07],['Sutherland',-32.38,20.81],['Roque de los Muchachos',28.76,-17.89],['Kitt Peak',31.96,-111.60],['Hanle',32.78,78.96]];
export function observingSites(observer){
 return [observer,...siteRows.filter(([name])=>name!==observer.name).map(([name,latitude,longitude])=>({name,latitude,longitude,heightMetres:0}))];
}
