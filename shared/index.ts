export type ApiResponse<T> = {success:boolean;data:T;message:string};
export type Developer = {id:string;name:string;bio:string;location:string;avatar:string;skills:{id:string;name:string;endorsements?:{id:string;giverId:string}[]}[];projects:Project[]};
export type Project = {id:string;title:string;description:string;stack:string;liveUrl:string;repoUrl:string};
export type Post = {id:string;title:string;body:string;createdAt:string;author:{id:string;name:string}};
