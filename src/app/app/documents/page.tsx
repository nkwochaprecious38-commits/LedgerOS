import type { Metadata } from 'next';
import { getCtx } from '@/lib/app';
import { Title, Panel, Flash, Table, Td, Btn, Empty } from '@/components/app/bits';
import { uploadDocument, deleteDocument } from '../actions';
export const metadata: Metadata = { title: 'Documents' };
export default async function Documents({ searchParams }: { searchParams: Promise<any> }) {
  const sp = await searchParams; const { sb, org, limits } = await getCtx();
  const { data: docs } = await sb.from('documents').select('id, path, name, size, mime, linked_type, created_at').eq('org_id', org.id).order('created_at', { ascending: false });
  const signed = await Promise.all((docs ?? []).map(async (d: any) => ({ ...d, url: (await sb.storage.from('ledgeros-documents').createSignedUrl(d.path, 300)).data?.signedUrl })));
  return (
    <>
      <Title title="Documents" sub="Private storage for receipts, contracts and statements. Files are visible only to members of this organisation." />
      <Flash sp={sp} />
      {limits.documents ? <Panel title="Upload" className="mb-6"><form action={uploadDocument} className="flex flex-col gap-3 sm:flex-row sm:items-end"><div className="flex-1"><label className="label">File (PDF, PNG, JPG, CSV, XLSX · up to 5 MB)</label><input type="file" name="file" required accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx" className="field !py-2" /></div><button className="btn-purple">Upload</button></form></Panel>
        : <Panel className="mb-6"><p>Document storage is available on Growth and Scale. <a className="text-purple-500" href="/app/billing">Upgrade</a></p></Panel>}
      <Panel title="Files">{!signed.length ? <Empty>No documents yet.</Empty> : <Table head={['Name', 'Linked to', 'Size', 'Uploaded', '']}>
        {signed.map((d: any) => <tr key={d.id}><Td>{d.url ? <a href={d.url} target="_blank" rel="noreferrer" className="text-purple-500 hover:underline">{d.name}</a> : d.name}</Td><Td>{d.linked_type ?? '—'}</Td><Td>{Math.max(1, Math.round((d.size ?? 0) / 1024))} KB</Td><Td>{String(d.created_at).slice(0, 10)}</Td><Td right><form action={deleteDocument}><input type="hidden" name="id" value={d.id} /><Btn kind="outline">Delete</Btn></form></Td></tr>)}
      </Table>}</Panel>
    </>
  );
}
