import api from "../config/apiConfig.js";
export async function addMember(members){
    const res = await api.post('/member',members);
    return res.data;
}

export async function getAllMember(){
    const res = await api.get('/member');
    return res.data;
}

export async function getMemberById(id){
    const res = await api.get(`/member/${id}`);
    return res.data;
}

export async function updateMember(id,member){
    const res=await api.put(`/member/${id}`,member);
    return res.data;
}

export async function deleteMember(id){
    const res = await api.delete(`/member/${id}`)
    return res.data;
}