import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {projects} from '../src/data/projects.js';
import {roles,resumes} from '../src/data/profile.js';
assert.deepEqual(roles.map(r=>r.title),['Data Engineer','ML Engineer','AI Engineer','Forward Deployed Engineer'],'Four doors in requested order');
assert.deepEqual(roles.map(r=>projects.filter(p=>p.roles.includes(r.id)).length),[6,12,13,9]);
assert.equal(projects.length,35);
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length,'Unique project IDs');
for(const p of projects){
 assert.ok(p.roles.length&&p.roles.every(id=>roles.some(r=>r.id===id)),p.id+' invalid role');
 assert.ok(p.repo&&new URL(p.repo).hostname==='github.com',p.id+' missing GitHub link');
 if(p.live)assert.equal(new URL(p.live).protocol,'https:',p.id+' invalid deployment link');
 assert.ok(existsSync('public/projects/covers/'+p.cover),p.id+' missing banner');
}
for(const role of roles)assert.ok(projects.some(p=>p.roles.includes(role.id)),role.id+' empty');
for(const name of Object.values(resumes).filter(Boolean))assert.ok(existsSync('public/resumes/'+name),'missing resume '+name);
for(const portrait of ['profile.png','profile-cutout.png','linkedin-cutout.png'])assert.ok(existsSync('public/images/'+portrait));
console.log('Verified',projects.length,'project cards,',roles.length,'doors, assets, GitHub and live URLs.');
