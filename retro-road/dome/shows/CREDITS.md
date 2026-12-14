# Planetarium sources

- Astronomy Engine 2.1.19, Don Cross / contributors, MIT: https://github.com/cosinekitty/astronomy . See `data/astronomy-LICENSE.txt`.
- Stars, names and constellation geometry adapted from Olaf Frohn's d3-celestial data, including Hipparcos catalogue records: https://github.com/ofrohn/d3-celestial . See `data/catalog-LICENSE.txt` (BSD 3-Clause).
- Meteor activity windows/radiants reviewed against International Meteor Organization 2026 calendar: https://www.imo.net/files/meteor-shower/cal2026.pdf . Animations illustrate active radiants; individual streaks are not predictions.
- 2P/Encke osculating elements: NASA/JPL Small-Body Database API, https://ssd-api.jpl.nasa.gov/doc/sbdb.html . Calculated paths are approximate and are not visibility guarantees.
- Jodrell Bank station coordinates: ICOS station metadata, https://meta.icos-cp.eu/resources/stations/AS_JBO . Height is approximate.

The sky is computed locally for the chosen location and UTC time. No telescope image stream, cloud data or live event discovery service is implied.
