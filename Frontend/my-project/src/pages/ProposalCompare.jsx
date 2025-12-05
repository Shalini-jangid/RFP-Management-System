import React, {useEffect, useState} from 'react';
import api from '../api/axios';

export default function ProposalCompare({rfpId}){
  const [data,setData]=useState(null);
  useEffect(()=>{
    if(!rfpId) { setData(null); return; }
    api.get(`/rfps/${rfpId}/compare`).then(r=>setData(r.data)).catch(e=>{
      setData({ error: e?.response?.data?.message || e.message })
    });
  },[rfpId]);
  if(!rfpId) return <div>Select an RFP on the left</div>;
  if(!data) return <div>Loading...</div>;
  return (
    <div>
      <h3>Comparison result</h3>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
