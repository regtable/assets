"""Refresh the existing elliptical-comet entries. Review/test the JSON before pushing."""
from pathlib import Path
import json,urllib.request,urllib.parse,datetime
p=Path(__file__).resolve().parents[1]/'shows/data/events.json'
if not p.exists():p=Path(__file__).parent/'data/events.json'
data=json.loads(p.read_text())
for comet in data.get('comets',[]):
 source=comet['source']
 with urllib.request.urlopen(source,timeout=30) as r:result=json.load(r)
 elements={e['name']:float(e['value']) for e in result['orbit']['elements']}
 if not 0<=elements['e']<1:raise ValueError('Non-elliptical comet needs Horizons samples: '+comet['name'])
 comet.update(name=result['object']['fullname'],epochJD=float(result['orbit']['epoch']),elements=elements,updatedUTC=datetime.datetime.now(datetime.timezone.utc).isoformat())
p.write_text(json.dumps(data,indent=2));print('Updated',p)
