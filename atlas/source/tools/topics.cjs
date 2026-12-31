'use strict';

/**
 * Canonical 41-tag bilingual Topic Taxonomy aligned with community standards:
 * - astro    (7): arXiv astro-ph + IAU divisions
 * - earth    (7): EGU / AGU scientific sections
 * - rs       (8): IEEE GRSS / ISPRS / ESA EO
 * - sat      (7): NASA TX / ECSS engineering domains
 * - particle (6): arXiv HEP + PDG
 * - space    (6): solar, heliosphere, magnetosphere, ionosphere, plasma & planetary space physics
 *
 * Matching notes:
 * - Raw text is checked with case-sensitive `rawRe` (e.g. /\bAI\b/) BEFORE
 *   NFD diacritic stripping & lowercasing so Vietnamese words (tại, ngoài, đài)
 *   never trigger false-positive AI tags.
 * - Unit-level text (unit.name + unit.topics + unit.kind + unit.parent) is
 *   matched first; institution-level text (inst.name + inst.research) is used
 *   only as a fallback when no unit-level tag matches.
 * - Explicit `unit.tags` or `overrides["field::inst.name::unit.name"]` always
 *   take precedence.
 */

const normalizeText = s => String(s || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .replace(/Đ/g, 'D')
  .toLowerCase();

const TOPIC_TAXONOMY = {
  astro: [
    {
      id: 'cosmology',
      vi: 'Vũ trụ học & vật chất tối',
      en: 'Cosmology',
      re: /\b(cosmol\w*|vu tru hoc|dark matter|vat chat toi|dark energy|nang luong toi|cmb|cosmic microwave|inflation|large[- ]scale structure|early universe|vu tru so khai|baryon acoustic|bao|lensing|thau kinh hap dan|weak lensing|strong lensing|bbn|nucleosynthesis|reioniz\w*|euclid|desi|rubin|lsst|planck|hubble constant|wmap|lambda[- ]cdm|primordial|astroparticle|vat ly hat thien van|neutrino|axion|wimp|cosmic web|cosmograph\w*|cosmogony)\b/,
    },
    {
      id: 'galaxies',
      vi: 'Thiên hà & chuẩn tinh (AGN)',
      en: 'Galaxies & AGN',
      re: /\b(galax\w*|thien ha|extragalact\w*|ngoai thien ha|agn|active galactic|quasar|chuan tinh|blazar|seyfert|starburst|milky way|ngan ha|local group|galaxy cluster|cum thien ha|icm|intracluster|cgm|circumgalactic|igm|intergalactic|merger|quench\w*|morphology|high[- ]redshift|dwarf galax\w*|elliptical|spiral|radio galax\w*|supermassive|galactic archaeolog\w*|galactic dynamics|galactic evolution|galaxies|galakt\w*|galaxien|extragalakt\w*)\b/,
    },
    {
      id: 'stars_ism',
      vi: 'Sao, môi trường liên sao & hóa học thiên văn',
      en: 'Stars, ISM & Astrochemistry',
      re: /\b(star\b|stars|stellar|sao\b|tien sao|astrophys\w*.*star|ism|interstellar|lien sao|molecular cloud|dam may phan tu|star formation|hinh thanh sao|proto[- ]?star|nebula|tinh van|astrochem\w*|hoa hoc thien van|dust|bui vu tru|supernov\w*|sieu tan tinh|white dwarf|sao lun trang|red giant|binary|sao doi|variable star|sao bien quang|asteroseism\w*|stellar evolution|tien hoa sao|stellar atmosph\w*|nucleosynth\w*|globular cluster|open cluster|cepheid|nova\b|brown dwarf|sao lun nau|maser|h ?ii region|molecular astrophys\w*|chemical evolution|gai[ae]|gaia|milky way|disk|accretion disk|pre[- ]?biotic|astrobiolog\w*.*chem|stern\w*|etoile\w*|estrellas|stelle|sterren|gwiazd\w*)\b/,
    },
    {
      id: 'exoplanets_planetary',
      vi: 'Ngoại hành tinh & Hệ Mặt Trời',
      en: 'Exoplanets & Planetary Science',
      re: /\b(exoplanet\w*|ngoai hanh tinh|extrasolar|planet\w*|hanh tinh|solar system|he mat troi|asteroid|tieu hanh tinh|comet|sao choi|meteor\w*|thien thach|kuiper|trans[- ]?neptun\w*|moon|lunar|mat trang|mars|martian|sao hoa|venus|jupiter|jovian|saturn|titan|europa|enceladus|mercury|uranus|neptune|pluto|small bod\w*|protoplanet\w*|habitab\w*|biosignature|astrobiolog\w*|sinh hoc thien van|exobiolog\w*|impact crater|space weather.*planet|planetary defense|celestial mechanics|co hoc thien the|ephemerid\w*|thien lich|astrometr\w*|planetol\w*|planeten\w*|planetaire|planetas|pianet\w*)\b/,
    },
    {
      id: 'high_energy_gw',
      vi: 'Năng lượng cao, hố đen & sóng hấp dẫn',
      en: 'High-Energy, Black Holes & Gravitational Waves',
      re: /\b(high[- ]?energy|nang luong cao|black hole|ho den|gravitational wave|song hap dan|\bgw\b|ligo|virgo|kagra|lisa|einstein telescope|cosmic explorer|pulsar|neutron star|sao neutron|magnetar|x[- ]?ray|tia x|gamma[- ]?ray|tia gamma|\bgrb\b|gamma[- ]?ray burst|cosmic ray|tia vu tru|compact object|vat the dac|relativistic|tuong doi tinh|general relativit\w*|tuong doi rong|accretion|boi tu|jet\b|jets\b|microquasar|chandra|xmm|fermi|hess|cta|cherenkov|magic|veritas|icecube|km3net|auger|hawc|swif[t]?|nustar|athena|erosita|hxmt|integral|multi[- ]?messenger|da tin hieu|kilonova|tidal disruption|\btde\b|schwarzschild|kerr|hawking|supernova remnant|pwn|blazar|frb|fast radio burst|gravity|gravitation\w*|schwarze locher|trou\w* noir\w*|ondas gravitacionales)\b/,
    },
    {
      id: 'solar_space_physics',
      vi: 'Vật lý Mặt Trời & thời tiết không gian',
      en: 'Solar & Space Physics',
      re: /\b(solar phys\w*|vat ly mat troi|sun\b|mat troi|heliospher\w*|heliophys\w*|helioseism\w*|corona\b|coronal|nhat hoa|\bcme\b|solar flare|bung no mat troi|solar wind|gio mat troi|sunspot|vet den|chromospher\w*|photospher\w*|magnetospher\w*|tu quyen|ionospher\w*|tang dien ly|space weather|thoi tiet khong gian|space plasma|plasma vu tru|geomagnet\w*|dia tu|aurora\w*|cuc quang|radiation belt|vanh dai buc xa|van allen|solar[- ]terrestrial|solar dynamo|reconnection|magnetic reconnection|parker solar|solar orbiter|sdo|soho|stereo|dkist|est\b|gregor|space physics|vat ly khong gian|solar-wind|magnetosphere|solaire|sonnen\w*)\b/,
    },
    {
      id: 'instrumentation_methods',
      vi: 'Thiết bị, thiên văn vô tuyến & dữ liệu',
      en: 'Instrumentation, Radio & Data Methods',
      aiTag: true,
      rawRe: /\b(AI|ML|GPU|FPGA|ASIC|CCD|CMOS|VLBI|SKA|ALMA|LOFAR|EVN|VLA|JVLA|MeerKAT|ASKAP|MWA|ELT|VLT|JWST|HST|AO|NGVLA|LSST|SDSS|VO|IVOA)\b/,
      re: /\b(instrument\w*|thiet bi|telescope|kinh thien van|observatory|dai thien van|detector|dau do|camera|spectrogra\w*|quang pho ke|spectromet\w*|interferomet\w*|giao thoa|adaptive optics|quang hoc thich ung|optics|quang hoc|cryogen\w*|bolomet\w*|heterodyne|receiver|antenna|anten|coronagra\w*|polarimet\w*|photomet\w*|radio ?astronom\w*|thien van vo tuyen|radio ?telescope|sub[- ]?millimet\w*|millimet\w*|thz|infrared|hong ngoai|uv|ultraviolet|optical design|calibration|hieu chuan|data reduction|pipeline|archive|luu tru du lieu|virtual observatory|astroinformatic\w*|tin hoc thien van|astrostatistic\w*|thong ke thien van|data science|khoa hoc du lieu|machine learning|hoc may|deep learning|hoc sau|neural network|artificial intelligence|tri tue nhan tao|computational astrophys\w*|simulation|mo phong|numerical|so hoc|\bhpc\b|supercomput\w*|software|phan mem|survey|khao sat|mirror|guong|sensor|cam bien|focal plane|readout|instrumentation|radioastronomie|instrumentierung|astronom\w* general|general astronom\w*|thien van hoc)\b/,
    },
  ],
  earth: [
    {
      id: 'climate_atmosphere',
      vi: 'Khí quyển, khí tượng & khí hậu',
      en: 'Atmospheric & Climate Sciences',
      re: /\b(climat\w*|khi hau|atmospher\w*|khi quyen|meteorolog\w*|khi tuong|weather|thoi tiet|aerosol|sol khi|greenhouse|nha kinh|carbon|monsoon|gio mua|elnino|el nino|enso|ozone|ozon|stratospher\w*|tropospher\w*|boundary layer|cloud|may\b|precipitat\w*|mua\b|rain|storm|bao\b|cyclone|hurricane|typhoon|drought|han han|heatwave|paleoclimat\w*|co khi hau|air quality|chat luong khong khi|air pollution|o nhiem khong khi|emission|phat thai|atmospheric chemistry|hoa hoc khi quyen|radiative|dynamics.*atmos|gcm|esm|earth system model|weather forecast|du bao thoi tiet|nwp|global warming|nong len toan cau|climate change|bien doi khi hau|klima\w*|atmosphar\w*|meteorol\w*|climatol\w*|atmospherique)\b/,
    },
    {
      id: 'ocean',
      vi: 'Hải dương học',
      en: 'Ocean Sciences',
      re: /\b(ocean\w*|hai duong|dai duong|marine|bien\b|sea\b|coastal|ven bien|estuar\w*|cua song|shelf|them luc dia|coral|san ho|tide|tidal|thuy trieu|current|dong chay bien|wave|song bien|bathymetr\w*|do sau|sea level|muc nuoc bien|upwelling|thermohaline|salinit\w*|do man|pelagic|benthic|plankton|phytoplankton|marine biogeochem\w*|oceanograph\w*|seafloor|day bien|abyssal|submarin\w*|ozean\w*|meer\w*|oceanique|marino|oceano)\b/,
    },
    {
      id: 'cryosphere',
      vi: 'Băng quyển & vùng cực',
      en: 'Cryospheric Sciences',
      re: /\b(cryospher\w*|bang quyen|glaci\w*|song bang|bang ha|ice sheet|bang luc dia|sea ice|bang bien|ice shelf|permafrost|dat dong bang vinh cuu|snow|tuyet|polar|vung cuc|arctic|bac cuc|antarct\w*|nam cuc|greenland|svalbard|polar research|ice core|loi bang|freeze|thaw|avalanche|tuyet lo|kryosphar\w*|glaziol\w*|polaire|gletscher)\b/,
    },
    {
      id: 'hydrology',
      vi: 'Thủy văn & tài nguyên nước',
      en: 'Hydrology & Water Resources',
      re: /\b(hydrol\w*|thuy van|water|nuoc\b|groundwater|nuoc ngam|aquifer|tang chua nuoc|hydrogeol\w*|dia chat thuy van|river|song\b|fluvial|stream|watershed|catchment|luu vuc|basin|drainage|lake|ho\b|limnol\w*|wetland|dat ngap nuoc|flood|lu lut|ngap|drought|han han|evapotranspir\w*|boc hoi|soil moisture|do am dat|runoff|dong chay mat|irrigation|tuoi tieu|water quality|chat luong nuoc|water resource|tai nguyen nuoc|hydrodynam\w*|hydraul\w*|thuy luc|hydrochem\w*|wasser|eau|hidrol\w*|idrol\w*)\b/,
    },
    {
      id: 'geology_tectonics',
      vi: 'Địa chất, kiến tạo, núi lửa & cổ sinh',
      en: 'Geology, Tectonics & Volcanology',
      re: /\b(geolog\w*|dia chat|tecton\w*|kien tao|volcan\w*|nui lua|magma|lava|igneous|metamorphic|bien chat|sediment\w*|tram tich|stratigra\w*|dia tang|paleontol\w*|co sinh|fossil|hoa thach|mineral\w*|khoang vat|khoang san|petrol\w*|thach hoc|geomorph\w*|dia mao|structural geology|dia chat cau truc|crust|vo trai dat|mantle|lithospher\w*|subduct\w*|hut chim|fault|dut gay|orogen\w*|basin|karst|quaternary|de tu|chronolog\w*|geochron\w*|basin analysis|economic geology|ore|quang|mining|khai khoang|paleo\w*|geoscien\w*|khoa hoc trai dat|earth scien\w*|geologie|vulkan\w*|tekton\w*|geologia|sedimentol\w*)\b/,
    },
    {
      id: 'geophysics_seismology',
      vi: 'Địa vật lý, địa chấn & trắc địa',
      en: 'Geophysics, Seismology & Geodesy',
      re: /\b(geophys\w*|dia vat ly|seism\w*|dia chan|earthquake|dong dat|tsunami|song than|geodes\w*|trac dia|geodet\w*|gravity|trong luc|gravimet\w*|geomagnet\w*|dia tu|paleomagnet\w*|co tu|magnetotellur\w*|electromagnet\w*|dien tu|resistivity|tomogra\w*|chup cat lop|insar|gnss|gps|crustal deformation|bien dang vo|geodynam\w*|dia dong luc|solid earth|trai dat ran|earth interior|core|nhan trai dat|heat flow|borehole|well log|exploration geophys\w*|dia vat ly tham do|geophysik|erdbeben|sismol\w*|geodesie|seismik)\b/,
    },
    {
      id: 'geochem_biogeochem',
      vi: 'Địa hóa, sinh địa hóa & tai biến',
      en: 'Geochemistry, Biogeosciences & Hazards',
      re: /\b(geochem\w*|dia hoa|biogeochem\w*|sinh dia hoa|biogeoscien\w*|isotope|dong vi|cosmochem\w*|soil|dat\b|pedolog\w*|tho nhuong|hazard|tai bien|thien tai|risk|rui ro|landslide|sat lo|truot lo|sinkhole|erosion|xoi mon|contaminat\w*|pollut\w*|o nhiem|remediat\w*|environment\w*|moi truong|ecolog\w*|sinh thai|biodivers\w*|da dang sinh hoc|ecosystem|he sinh thai|carbon cycle|chu trinh carbon|nitrogen|methane|trace element|organic geochem\w*|hydrothermal|thuy nhiet|weathering|phong hoa|environmental scien\w*|sustainability|ben vung|biolog\w*|microbi\w*|geomicrobi\w*|natural hazard|geo[- ]?hazard|geochemie|geochimie|umwelt\w*|naturgefahren|risques? naturels?)\b/,
    },
  ],
  rs: [
    {
      id: 'sar_microwave',
      vi: 'Radar, SAR / InSAR & vi sóng',
      en: 'SAR, InSAR & Microwave',
      re: /\b(sar\b|insar|dinsar|polsar|tomosar|radar|synthetic aperture|khau do tong hop|microwave|vi song|radiomet\w*|scatteromet\w*|altimet\w*|polarimetr\w*|interferometr\w*|giao thoa|sentinel[- ]?1|terrasar|alos|palsar|cosmo[- ]?skymed|radarsat|nisar|backscatter|speckle|gnss[- ]?r|c[- ]?band|x[- ]?band|l[- ]?band|p[- ]?band|ku[- ]?band|ka[- ]?band|passive microwave|active microwave|soil moisture.*microwave|radarremote|sar[- ]?interferometr\w*)\b/,
    },
    {
      id: 'optical_hyperspectral',
      vi: 'Quang học, nhiệt & siêu phổ',
      en: 'Optical, Thermal & Hyperspectral',
      re: /\b(optical|quang hoc|hyperspectral|sieu pho|multispectral|da pho|thermal|nhiet|infrared|hong ngoai|\btir\b|\bswir\b|\bvnir\b|\bnir\b|spectroscop\w*|quang pho|spectroradiomet\w*|radiometric|spectral|phan pho|landsat|sentinel[- ]?2|modis|viirs|enmap|prisma|emit|aster|worldview|planetscope|spot\b|radiative transfer|truyen buc xa|albedo|emissivity|lst|land surface temperature|nhiet do be mat|brdf|atmospheric correction|hieu chinh khi quyen|image quality|calibration|hieu chuan|color|colour|ocean color|hyper[- ]?spectral|multi[- ]?spectral|optische|thermisch\w*)\b/,
    },
    {
      id: 'lidar_photogrammetry',
      vi: 'LiDAR, đo ảnh, UAV & 3D',
      en: 'LiDAR, Photogrammetry & UAV',
      re: /\b(lidar|laser scan\w*|quet laser|photogrammetr\w*|do anh|uav|drone|may bay khong nguoi lai|uas|rpas|point cloud|dam may diem|3d\b|three[- ]?dimensional|dem\b|dsm\b|dtm\b|digital elevation|mo hinh so do cao|digital surface|sfm|structure from motion|stereo|lap the|orthophoto|truc anh|aerial|hang khong|close[- ]?range|can canh|terrestrial laser|\btls\b|\bals\b|bathymetric lidar|mesh|reconstruction|tai tao 3d|digital twin|ban sao so|bim|slam|mobile mapping|building extraction|city model|photogrammetrie|fernerkundung.*3d|laseraltimetr\w*)\b/,
    },
    {
      id: 'gnss_geodesy_gis',
      vi: 'GNSS, trắc địa & GIS',
      en: 'GNSS, Geodesy & GIS',
      re: /\b(gnss|gps|galileo|glonass|beidou|geodes\w*|trac dia|geodet\w*|gis\b|geographic information|he thong thong tin dia ly|geoinformatic\w*|dia tin hoc|geomatic\w*|cartogra\w*|ban do|spatial analysis|phan tich khong gian|spatial data|du lieu khong gian|\bsdi\b|spatial data infrastructure|positioning|dinh vi|navigation|dan duong|survey\w*|do dac|khao sat|cadast\w*|dia chinh|land administration|quan ly dat dai|webgis|location|geospatial|khong gian dia ly|gravity|gravimet\w*|reference frame|he quy chieu|crustal deformation|insar.*deform|geodasie|geoinformatik|geomatique|cartographie|topogra\w*)\b/,
    },
    {
      id: 'geoai_data_hazards',
      vi: 'GeoAI, dữ liệu lớn & thiên tai',
      en: 'GeoAI, Data Cubes & Hazards',
      aiTag: true,
      rawRe: /\b(AI|GeoAI|ML|DL|CNN|ViT|LLM|GNN|GEE|STAC)\b/,
      re: /\b(geoai|artificial intelligence|tri tue nhan tao|machine learning|hoc may|deep learning|hoc sau|neural network|mang no ron|foundation model|transformer|computer vision|thi giac may tinh|image processing|xu ly anh|data fusion|tich hop du lieu|fusion|classification|phan loai|segmentation|phan vung|object detection|phat hien doi tuong|change detection|phat hien bien dong|data cube|big data|du lieu lon|cloud computing|dien toan dam may|google earth engine|time series|chuoi thoi gian|hazard|thien tai|tai bien|disaster|tham hoa|risk|rui ro|early warning|canh bao som|emergency|khan cap|damage|thiet hai|earthquake|dong dat|landslide|sat lo|subsidence|sut lun|volcan\w*|nui lua|wildfire|chay rung|flood|lu lut|ngap|oil spill|tran dau|deformation|bien dang|monitoring|giam sat|earth observation.*data|eo data|analytics|geocomput\w*|super[- ]?resolution|image analysis)\b/,
    },
    {
      id: 'land_forest_urban',
      vi: 'Rừng, nông nghiệp, đô thị & sinh thái',
      en: 'Land, Forestry, Agriculture & Urban',
      re: /\b(forest\w*|rung\b|lam nghiep|silvicult\w*|canopy|tan rung|biomass|sinh khoi|deforest\w*|mat rung|redd|vegetat\w*|thuc vat|agricult\w*|nong nghiep|crop|cay trong|precision ag\w*|smart farm\w*|soil|dat\b|land cover|lop phu|land use|su dung dat|lulc|urban|do thi|city|cities|thanh pho|built[- ]?up|heat island|dao nhiet|ecolog\w*|sinh thai|biodivers\w*|da dang sinh hoc|habitat|ecosystem|he sinh thai|wetland|dat ngap nuoc|peatland|mangrove|rung ngap man|grassland|dryland|desert\w*|sa mac|phenolog\w*|food security|an ninh luong thuc|carbon stock|terrestrial|land surface|be mat dat|forestry|agronom\w*|urbain\w*|wald|landwirtschaft|stadt\w*|foret|agriculture)\b/,
    },
    {
      id: 'water_ocean_cryo_eo',
      vi: 'Nước, đại dương & băng quyển',
      en: 'Water, Ocean & Cryosphere EO',
      re: /\b(water|nuoc\b|hydrol\w*|thuy van|ocean\w*|hai duong|dai duong|marine|bien\b|sea\b|coastal|ven bien|estuar\w*|river|song\b|lake|ho\b|wetland|dat ngap nuoc|flood|lu lut|drought|han han|soil moisture|do am dat|evapotranspir\w*|boc hoi|bathymetr\w*|do sau|sea level|muc nuoc bien|ocean color|chlorophyll|water quality|chat luong nuoc|turbidity|algal|tao|cryospher\w*|bang quyen|glaci\w*|song bang|ice\b|bang\b|snow|tuyet|permafrost|arctic|bac cuc|antarct\w*|nam cuc|polar|vung cuc|sea ice|bang bien|iceberg|altimetr\w*|grace|swot|aquatic|groundwater|nuoc ngam|inland water|water resource)\b/,
    },
    {
      id: 'atmos_climate_eo',
      vi: 'Khí quyển, sol khí & khí hậu',
      en: 'Atmosphere & Climate EO',
      re: /\b(atmospher\w*|khi quyen|climat\w*|khi hau|meteorolog\w*|khi tuong|aerosol|sol khi|cloud|may\b|precipitat\w*|mua\b|rain|weather|thoi tiet|air quality|chat luong khong khi|air pollution|o nhiem khong khi|ozone|ozon|greenhouse|nha kinh|\bghg\b|co2|methane|ch4|no2|so2|trace gas|khi vet|radiation|buc xa|radiative|tropomi|sentinel[- ]?5|sentinel[- ]?3|gosat|oco|calipso|earthcare|aeolus|wind|gio\b|temperature|nhiet do|humidity|do am|ionospher\w*|tang dien ly|gnss[- ]?ro|radio occultation|carbon cycle|chu trinh carbon|climate change|bien doi khi hau|sounding|tham do khi quyen|climate data record|ecv|essential climate)\b/,
    },
  ],
  sat: [
    {
      id: 'smallsat_systems',
      vi: 'Vệ tinh nhỏ & kỹ thuật hệ thống',
      en: 'Space Systems & SmallSats',
      re: /\b(small[- ]?sat\w*|ve tinh nho|cubesat|nanosat\w*|microsat\w*|picosat\w*|small satellite|mini[- ]?sat\w*|systems? engineer\w*|ky thuat he thong|spacecraft|tau vu tru|satellite|ve tinh|space system\w*|he thong vu tru|mission design|thiet ke nhiem vu|mission architecture|constellation|chom ve tinh|formation flying|bay doi hinh|swarm|bay dan|concurrent engineering|mbse|aiv|ait|assembly|integration|test\w*|thu nghiem|launch\w*|phong|rocket|ten lua|launcher|platform|bus|subsystem|mission|spacecraft design|microsatellite|nanosatellite|kleinsatellit\w*|raumfahrtsystem\w*|systemes? spatiaux|aerospace system\w*|space engineering|ky thuat vu tru|astronautic\w*|aerospace|hang khong vu tru)\b/,
    },
    {
      id: 'gnc_astrodynamics',
      vi: 'Cơ học quỹ đạo, GNC & rác vũ trụ',
      en: 'GNC, Astrodynamics & SSA',
      re: /\b(\bgnc\b|\baocs\b|\badcs\b|guidance|dan duong|navigation|dinh vi|control|dieu khien|attitude|tu the|orbit\w*|quy dao|astrodynamic\w*|co hoc quy dao|flight dynamic\w*|dong luc hoc bay|trajectory|quy dao bay|celestial mechanics|co hoc thien the|mission analysis|phan tich nhiem vu|rendezvous|tiep can|docking|ghep noi|proximity|formation|doi hinh|re[- ]?entry|hoi quyen|debris|rac vu tru|\bssa\b|\bsst\b|space situational|space domain|conjunction|collision|va cham|tracking|theo doi|orbit determination|xac dinh quy dao|space traffic|giao thong vu tru|cislunar|interplanetary|lien hanh tinh|lagrange|kalman|star tracker|reaction wheel|gyro|flywheel|momentum|lagrangian|optimi[sz]ation|optimal control|deorbit|lageregelung|flugdynamik|bahndynamik|mecanique spatiale|guidage)\b/,
    },
    {
      id: 'propulsion_structures',
      vi: 'Động cơ đẩy, kết cấu & nhiệt',
      en: 'Propulsion, Structures & Thermal',
      re: /\b(propuls\w*|dong co day|thruster|engine|dong co|rocket|ten lua|combustion|chay|nozzle|voi phun|electric propulsion|ion thruster|hall thruster|chemical propulsion|green propellant|nhien lieu|cryogen\w*|dong lanh|solid|liquid|hybrid|plasma thruster|solar sail|buom mat troi|structur\w*|ket cau|material\w*|vat lieu|composite|co hoc ket cau|mechan\w*|co khi|vibration|rung dong|acoustic|fatigue|fracture|deployable|bo phan trien khai|boom|mechanism|co cau|thermal|nhiet|heat|tcs|cryostat|radiator|mli|insulation|heat pipe|aerothermodynam\w*|hypersonic|sieu thanh|aerodynamic\w*|khi dong hoc|cfd|re[- ]?entry|additive|3d print\w*|manufactur\w*|che tao|fluid|slosh|shock|stress|load|structural|antrieb|struktur|thermik|propulsion|materiaux|propulsione)\b/,
    },
    {
      id: 'comms_rf_gnss',
      vi: 'Truyền thông vệ tinh, RF, quang & GNSS',
      en: 'Comms, RF, Optical & GNSS',
      re: /\b(comm\w*|truyen thong|telecom\w*|vien thong|\brf\b|radio frequency|tan so vo tuyen|antenna|anten|phased array|microwave|vi song|millimet\w*|thz|transceiver|transponder|modem|link|telemetry|tt&c|ttc|ground station|tram mat dat|ground segment|laser comm\w*|optical comm\w*|fso|free[- ]?space optical|quantum comm\w*|qkd|luong tu|gnss|gps|galileo|glonass|beidou|pnt|positioning|dinh vi|timing|atomic clock|dong ho nguyen tu|navigation|dan duong|signal processing|xu ly tin hieu|coding|modulation|spectrum|pho tan so|satcom|ntn|non[- ]?terrestrial|6g|5g|leo comm|broadband|bang thong rong|inter[- ]?satellite|\bisl\b|payload.*comm|waveguide|radar|sar|doppler|kommunikation|antenne|navigation|telecoms)\b/,
    },
    {
      id: 'payloads_avionics',
      vi: 'Tải trọng, cảm biến & điện tử bay',
      en: 'Payloads, Sensors & Avionics',
      re: /\b(payload|tai trong|sensor|cam bien|detector|dau do|instrument\w*|thiet bi|camera|optics|quang hoc|spectrom\w*|quang pho|lidar|radar|sar|telescope|kinh thien van|focal plane|avionics|dien tu bay|on[- ]?board|tren tau|\bobc\b|obdh|electronics|dien tu|fpga|asic|dsp|microcontroller|radiation[- ]?hard\w*|chong buc xa|see|seu|embedded|nhung|firmware|software|phan mem|flight software|fdir|power|nang luong|eps|solar cell|pin mat troi|solar array|battery|pin|pdu|bus|spacewire|can bus|harness|hardware|phan cung|chip|vlsi|mem[s]?|photonics|quang tu|electronics|sensorik|avionik|electronique|charge utile|avionica)\b/,
    },
    {
      id: 'robotics_autonomy',
      vi: 'Robot vũ trụ, tự hành & ISRU',
      en: 'Space Robotics, Autonomy & ISRU',
      aiTag: true,
      rawRe: /\b(AI|ML|DL|SLAM|ISRU|RL)\b/,
      re: /\b(robot\w*|autonom\w*|tu hanh|tu chu|artificial intelligence|tri tue nhan tao|machine learning|hoc may|deep learning|hoc sau|reinforcement learning|neural|computer vision|thi giac|perception|slam|rover|lander|tau do bo|manipulator|canh tay robot|servicing|bao duong tren quy dao|in[- ]?orbit|on[- ]?orbit|ios|adr|active debris removal|don rac|assembly|lap rap|isru|in[- ]?situ resource|khai thac tai nguyen|lunar|mat trang|mars|sao hoa|mining|habitat|life support|eclss|human spaceflight|chuyen bay co nguoi|microgravity|vi trong luc|astronaut|phi hanh gia|exploration|tham hiem|swarm|bay dan|multi[- ]?agent|edge computing|on[- ]?board processing|xu ly tren tau|automation|tu dong hoa|mechatron\w*|co dien tu|actuator|grab|capture|gripper|robotik|robotique|autonomie|automatisierung)\b/,
    },
    {
      id: 'space_env_ops',
      vi: 'Môi trường vũ trụ, vận hành & chính sách',
      en: 'Space Environment, Ops & Policy',
      re: /\b(space environment|moi truong vu tru|radiation|buc xa|space weather|thoi tiet khong gian|plasma|ionospher\w*|magnetospher\w*|charging|surface charging|micro[- ]?meteoroid|micrometeoroid|atomic oxygen|contamination|outgassing|dosimetr\w*|shielding|che chan|operations|van hanh|ops|mission control|dieu khien nhiem vu|ground segment|phan doan mat dat|flight ops|sustainability|ben vung|policy|chinh sach|law|luat|governance|quan tri|economics|kinh te|safety|an toan|security|an ninh|cyber|an ninh mang|standards|tieu chuan|reliability|do tin cay|quality|chat luong|risk|rui ro|verification|validation|cleanroom|phong sach|test facility|space science|khoa hoc vu tru|earth observation|quan sat trai dat|remote sensing|vien tham|astrophys\w*|planetary|hanh tinh|spacecraft operations|raumfahrtbetrieb|weltraumrecht|droit spatial|politique spatiale)\b/,
    },
  ],
  particle: [
    {
      id: 'collider_ew_higgs',
      vi: 'Máy va chạm, Higgs & điện yếu',
      en: 'Colliders, Higgs & Electroweak',
      re: /\b(collider\w*|va cham|lhc\b|hl[- ]?lhc|atlas\b|cms\b|higgs|electroweak|dien yeu|top quark|w boson|z boson|fcc\b|ilc\b|clic\b|cepc\b|lep\b|tevatron|cdf\b|d0\b|dzero|faser|snd@lhc|totem|milliqan|moedal|energy frontier|mat tran nang luong|bsm\b|beyond the standard model|ngoai mo hinh chuan|supersymmetr\w*|susy\b|long[- ]lived particle|llp\b|exotic search|new physics|vat ly moi|hep[- ]?ex|experimental (high[- ]energy|particle) physics|thuc nghiem vat ly hat|vat ly hat thuc nghiem|high[- ]energy physics|vat ly nang luong cao)\b/,
    },
    {
      id: 'flavour_precision',
      vi: 'Vật lý vị (flavour), CP & đo chính xác',
      en: 'Flavour, CP Violation & Precision',
      re: /\b(flavour|flavor|lhcb|belle\b|belle ?ii|babar|bes ?iii|bes3|na62|koto|cp violation|vi pham cp|b[- ]physics|charm|kaon|muon g[- ]?2|g[- ]2\b|mu2e|mu3e|meg\b|meg ?ii|comet\b|edm\b|electric dipole|precision (measurement|physics|frontier)|do chinh xac|fundamental neutron|ultracold neutron|ucn\b|antimatter|phan vat chat|antihydrogen|alpha\b.*antimatter|aegis|base\b.*antiproton|asacusa|gbar|rare decay|phan ra hiem|lepton flavour|lfv\b|ckm\b|parity violation|qweak|moller|p2\b|muse\b|psi\b.*muon|trapped ion.*precision)\b/,
    },
    {
      id: 'neutrino_astroparticle_dm',
      vi: 'Neutrino, vật chất tối & hạt thiên văn',
      en: 'Neutrinos, Dark Matter & Astroparticle',
      re: /\b(neutrino\w*|dune\b|t2k\b|hyper[- ]?k\w*|super[- ]?k\w*|nova\b|sbnd|microboone|icarus|minerva|minos|juno\b|daya bay|kamland|borexino|sno\+|snolab|katrin|gerda|legend\b|cuore|nexo|exo[- ]?200|kamland[- ]?zen|double[- ]?beta|0nubb|coherent|prospect|stereo\b|sox\b|icecube|km3net|antares|baikal|dark matter|vat chat toi|xenon\w*|lz\b|lux[- ]?zeplin|pandax|darkside|deap|pico\b|cdms|supercdms|cresst|dama|edelweiss|admx|axion|madmax|iaxo|cast\b|alps\b|wimp|astroparticle|hat thien van|cosmic ray|tia vu tru|auger|cta\b|hess\b|magic\b|veritas|hawc|lhaaso|ams[- ]?02|dampe|fermi[- ]?lat|herd\b|gravitational wave|song hap dan|particle cosmology|vu tru hoc hat|early universe|baryogenesis|leptogenesis|dark sector|ldmx|ship\b|na64)\b/,
    },
    {
      id: 'qcd_heavy_ion_nuclear',
      vi: 'QCD, ion nặng & vật lý hạt nhân',
      en: 'QCD, Heavy Ions & Nuclear Physics',
      re: /\b(qcd\b|chromodynamics|sac dong hoc|hadron\w*|alice\b|heavy[- ]?ion|ion nang|quark[- ]?gluon|qgp\b|rhic\b|star\b|phenix|sphenix|fair\b|cbm\b|panda\b|gsi\b|nica\b|mpd\b|jlab|jefferson lab|clas12|hall [abcd]|eic\b|electron[- ]ion|compass\b|amber\b|na61|na60|hera\b|h1\b|zeus\b|lattice\b|mang luoi|frib\b|ganil|isolde|riken.*nuclear|nuclear physics|vat ly hat nhan|subatomic|ha nguyen tu|parton|pdf\b|nucleon|proton spin|meson|baryon|tetraquark|pentaquark|quarkonium|glueball|chiral|strong interaction|tuong tac manh|nucl[- ]?(ex|th))\b/,
    },
    {
      id: 'theory_pheno_strings',
      vi: 'Lý thuyết, hiện tượng luận & dây',
      en: 'Theory, Phenomenology & Strings',
      aiTag: true,
      rawRe: /\b(TH|QFT|EFT|SMEFT|BSM|SUSY|CQUeST)\b/,
      re: /\b(theor\w*|ly thuyet|phenomenolog\w*|hien tuong luan|qft\b|quantum field|truong luong tu|string\w*|ly thuyet day|holograph\w*|ads\/cft|quantum gravity|hap dan luong tu|amplitude\w*|bien do|effective field|eft\b|smeft|standard model|mo hinh chuan|hep[- ]?th|hep[- ]?ph|hep[- ]?lat|formal theory|mathematical physics|vat ly toan|conformal|bootstrap|gauge theory|ly thuyet chuan|feynman|perturbative|non[- ]?perturbative|soliton|instanton|black hole.*quantum|swampland|supergravity|sugra|brane|loop quantum|renormalization|chuan hoa|baryogenesis|inflation|axion.*theory|model building)\b/,
    },
    {
      id: 'detectors_accelerators_comp',
      vi: 'Detector, máy gia tốc & tính toán HEP',
      en: 'Detectors, Accelerators & HEP Computing',
      aiTag: true,
      rawRe: /\b(AI|ML|FPGA|ASIC|TPC|SiPM|DAQ|HLT|LArTPC|SRF|RF|ITk|R&D)\b/,
      re: /\b(detector\w*|dau do|may do|instrument\w*|thiet bi|accelerator\w*|may gia toc|beam physics|vat ly chum|beam dynamics|magnet\w*|nam cham|superconduct\w*|sieu dan|cryogen\w*|srf\b|wakefield|plasma accelerat\w*|cyclotron|synchrotron|linac|storage ring|muon collider|silicon|pixel|strip|calorimet\w*|nhiet luong ke|scintillat\w*|cherenkov|rich\b|tpc\b|time projection|liquid argon|gem\b|micromegas|rpc\b|mpgd|sipm|pmt\b|photodetector|readout|microelectronics|electronics|dien tu|trigger|kich hoat|daq\b|data acquisition|radiation[- ]hard|comput\w*|tinh toan|simulation|mo phong|monte carlo|geant4|pythia|madgraph|root\b|grid\b|wlcg|machine learning|hoc may|deep learning|artificial intelligence|quantum comput\w*|software|phan mem|reconstruction|tai tao|calibration|medical physics|hadron therapy|medical application)\b/,
    },
  ],
  space: [
    {
      id: 'solar',
      vi: 'Vật lý Mặt Trời',
      en: 'Solar Physics',
      re: /\b(solar phys\w*|vat ly mat troi|sun\b|mat troi|corona\b|coronal|nhat hoa|chromospher\w*|photospher\w*|solar flare|bung no mat troi|sunspot|vet den|helioseism\w*|solar dynamo|solar cycle|chu ky mat troi|magnetic reconnection|solar magnetic|solar active region|solar atmosphere|solar storm|solar erupt\w*|prominence|filament|dkist|sdo\b|soho\b|hinode|iris\b|solar orbiter|parker solar|gregor|est\b|sonnenphys\w*|physique solaire)\b/,
    },
    {
      id: 'helio',
      vi: 'Nhật quyển & gió Mặt Trời',
      en: 'Heliosphere & Solar Wind',
      re: /\b(heliospher\w*|nhat quyen|solar wind|gio mat troi|heliophys\w*|interplanetary|lien hanh tinh|coronal mass ejection|\bcme\b|icme\b|solar energetic particle|\bsep\b|heliopause|termination shock|voyager|stereo\b|wind\b.*spacecraft|ace\b|parker solar|solar orbiter|cosmic ray.*solar|galactic cosmic ray|heliospheric|turbulence.*solar wind|shocks?.*solar)\b/,
    },
    {
      id: 'magneto',
      vi: 'Vật lý từ quyển',
      en: 'Magnetospheric Physics',
      re: /\b(magnetospher\w*|tu quyen|radiation belt|vanh dai buc xa|van allen|ring current|magnetotail|magnetopause|bow shock|plasmaspher\w*|geomagnet\w*|dia tu|substorm|geomagnetic storm|bao tu|bao dia tu|cluster\b|themis\b|mms\b|magnetospheric|earth.?s magnetic field|tu truong trai dat|birkeland|alfven|field[- ]aligned current|magnetosheath|cusp)\b/,
    },
    {
      id: 'iono',
      vi: 'Tầng điện ly, nhiệt quyển & cực quang',
      en: 'Ionosphere, Thermosphere & Aurora',
      re: /\b(ionospher\w*|tang dien ly|thermospher\w*|nhiet quyen|aurora\w*|cuc quang|aeronom\w*|mesospher\w*|upper atmospher\w*|tang khi quyen tren|ionosonde|eiscat|superdarn|incoherent scatter|airglow|gnss scintillation|scintillation|ionospheric|equatorial electrojet|ionosphere[- ]thermosphere|mit coupling|swam\b|swarm\b|icon\b|gold\b|timed\b|polar cap)\b/,
    },
    {
      id: 'plasma',
      vi: 'Plasma vũ trụ & thời tiết không gian',
      en: 'Space Plasma & Space Weather',
      re: /\b(space plasma|plasma vu tru|plasma khong gian|space weather|thoi tiet khong gian|astrophysical plasma|plasma astrophys\w*|magnetohydrodynamic\w*|\bmhd\b|kinetic plasma|collisionless|wave[- ]particle|particle acceleration|magnetic reconnection|turbulence|space climate|khi hau khong gian|gic\b|geomagnetically induced|space radiation|forecast\w*.*space weather|radiation environment|spacecraft charging|solar[- ]terrestrial|sun[- ]earth|nhat[- ]dia|plasma physics|vat ly plasma)\b/,
    },
    {
      id: 'planetary_space',
      vi: 'Vật lý không gian hành tinh',
      en: 'Planetary Space Physics',
      re: /\b(planetary space|khong gian hanh tinh|planetary magnetospher\w*|planetary ionospher\w*|planetary plasma|planetary atmospher\w*|jupiter|jovian|saturn|kronian|mars|martian|venus|venusian|mercury|mercurian|titan|europa|enceladus|ganymede|comet\w*|sao choi|exospher\w*|escape.*atmospher|atmospheric escape|bepicolombo|juice\b|juno\b|cassini|maven\b|mars express|venus express|rosetta|solar system plasma|planetary aurora|moon.*plasma|lunar.*plasma|outer planet|inner planet|exoplanet.*space weather|space weather.*planet)\b/,
    },
  ],
};

const TOPIC_KEYWORDS = {
  // astro
  cosmology: 'cosmology dark matter dark energy cmb inflation lensing euclid desi lsst early universe vu tru hoc vat chat toi nang luong toi',
  galaxies: 'galaxy galaxies agn quasar blazar seyfert milky way extragalactic cluster starburst cgm igm thien ha chuan tinh cum thien ha',
  stars_ism: 'star stars stellar ism interstellar nebula supernova astrochemistry dust star formation protoplanet sao moi truong lien sao hoa hoc thien van tinh van',
  exoplanets_planetary: 'exoplanet exoplanets planet planetary solar system mars moon lunar asteroid comet meteorite astrobiology ngoai hanh tinh hanh tinh he mat troi',
  high_energy_gw: 'black hole gravitational wave gw pulsar neutron star magnetar xray gamma cosmic ray ligo virgo lisa ho den song hap dan nang luong cao sao neutron',
  solar_space_physics: 'solar sun heliosphere corona cme flare space weather magnetosphere ionosphere plasma mat troi thoi tiet khong gian tu quyen',
  instrumentation_methods: 'telescope instrument instrumentation radio alma lofar ska jwst adaptive optics detector astroinformatics machine learning data thiet bi kinh thien van vo tuyen',
  // earth
  climate_atmosphere: 'climate atmosphere meteorology weather aerosol greenhouse carbon monsoon enso ozone air quality khi hau khi quyen khi tuong thoi tiet',
  ocean: 'ocean oceanography marine sea coastal coral tide current wave sea level hai duong dai duong bien ven bien',
  cryosphere: 'cryosphere glacier glaciology ice sheet sea ice permafrost snow polar arctic antarctic bang quyen song bang vung cuc bac cuc nam cuc',
  hydrology: 'hydrology water groundwater aquifer river watershed lake flood drought soil moisture thuy van nuoc song lu lut han han',
  geology_tectonics: 'geology tectonics volcano volcanology magma sediment stratigraphy paleontology fossil mineral petrology dia chat kien tao nui lua tram tich co sinh',
  geophysics_seismology: 'geophysics seismology earthquake tsunami geodesy gravity geomagnetism insar gnss solid earth dia vat ly dia chan dong dat trac dia',
  geochem_biogeochem: 'geochemistry biogeochemistry isotope soil hazard landslide erosion pollution ecology environment dia hoa sinh dia hoa tai bien thien tai moi truong',
  // rs
  sar_microwave: 'sar insar dinsar polsar radar microwave radiometer scatterometer altimeter sentinel1 nisar vi song',
  optical_hyperspectral: 'optical hyperspectral multispectral thermal infrared spectroscopy landsat sentinel2 modis albedo quang hoc sieu pho da pho nhiet',
  lidar_photogrammetry: 'lidar laser photogrammetry uav drone point cloud 3d dem dsm orthophoto digital twin do anh',
  gnss_geodesy_gis: 'gnss gps galileo geodesy gis geoinformatics geomatics cartography mapping cadastre trac dia ban do',
  geoai_data_hazards: 'geoai ai ml deep learning data cube big data gee hazard disaster wildfire flood monitoring thien tai',
  land_forest_urban: 'forest forestry canopy biomass agriculture crop soil land cover lulc urban heat island ecology rung nong nghiep do thi',
  water_ocean_cryo_eo: 'water hydrology ocean color marine coastal flood drought cryosphere glacier snow ice grace swot nuoc bien bang',
  atmos_climate_eo: 'atmosphere climate aerosol cloud greenhouse co2 methane ghg ozone tropomi gosat earthcare khi quyen khi hau',
  // sat
  smallsat_systems: 'smallsat cubesat nanosat microsat satellite spacecraft systems engineering constellation mission design ve tinh nho ky thuat he thong',
  gnc_astrodynamics: 'gnc adcs aocs guidance navigation control attitude orbit astrodynamics trajectory debris ssa sst quy dao rac vu tru',
  propulsion_structures: 'propulsion thruster engine rocket electric propulsion structures materials composite thermal aerodynamics dong co day ket cau nhiet',
  comms_rf_gnss: 'comms communication telecom rf antenna microwave optical laser qkd gnss gps satcom truyen thong vien thong',
  payloads_avionics: 'payload sensor detector optics avionics obc fpga asic electronics power solar array battery tai trong cam bien dien tu',
  robotics_autonomy: 'robotics robot autonomy ai rover lander servicing isru lunar mars habitat microgravity tu hanh tham hiem',
  space_env_ops: 'space environment radiation space weather plasma operations mission control sustainability policy law governance moi truong vu tru van hanh chinh sach',
  // particle
  collider_ew_higgs: 'collider lhc hllhc atlas cms higgs electroweak top quark fcc ilc bsm susy may va cham dien yeu',
  flavour_precision: 'flavour flavor lhcb belle belle2 cp violation charm kaon muon g2 edm antimatter precision vat ly vi phan ra',
  neutrino_astroparticle_dm: 'neutrino dune t2k hyperk superk nova juno icecube dark matter xenon lz axion astroparticle cosmic ray vat chat toi hat thien van',
  qcd_heavy_ion_nuclear: 'qcd hadron alice heavy ion qgp rhic star eic jlab lattice nuclear physics ion nang vat ly hat nhan',
  theory_pheno_strings: 'theory phenomenology qft string holography quantum gravity amplitude eft smeft standard model ly thuyet hien tuong luan day',
  detectors_accelerators_comp: 'detector accelerator beam magnet superconducting cryogenics tpc sipm daq trigger computing simulation machine learning may gia toc dau do tinh toan',
  // space
  solar: 'solar sun corona coronal chromosphere photosphere flare sunspot helioseismology dynamo reconnection vat ly mat troi nhat hoa',
  helio: 'heliosphere heliophysics solar wind cme icme sep interplanetary heliopause voyager stereo parker solar orbiter nhat quyen gio mat troi',
  magneto: 'magnetosphere magnetospheric radiation belt van allen ring current magnetotail geomagnetism substorm storm mms themis cluster tu quyen vanh dai buc xa dia tu',
  iono: 'ionosphere ionospheric thermosphere aurora aeronomy mesosphere upper atmosphere eiscat superdarn ionosonde scintillation tang dien ly nhiet quyen cuc quang',
  plasma: 'space plasma space weather mhd kinetic reconnection wave particle turbulence gic solar terrestrial plasma vu tru thoi tiet khong gian',
  planetary_space: 'planetary space physics magnetosphere ionosphere jupiter saturn mars venus mercury comet exosphere bepicolombo juice juno cassini maven khong gian hanh tinh',
};

function getFieldTopics(field) {
  return (TOPIC_TAXONOMY[field] || []).map(({ id, vi, en }) => ({ id, vi, en, kw: TOPIC_KEYWORDS[id] || '' }));
}

function matchTopicsInText(field, rawText) {
  const defs = TOPIC_TAXONOMY[field];
  if (!defs || !rawText) return [];
  const norm = normalizeText(rawText);
  const hits = [];
  for (const def of defs) {
    if (def.re.test(norm) || (def.aiTag && def.rawRe && def.rawRe.test(rawText))) {
      hits.push(def.id);
    }
  }
  return hits;
}

function classifyUnitTopics(field, unit, inst, overrides) {
  const defs = TOPIC_TAXONOMY[field];
  if (!defs) return [];
  const valid = new Set(defs.map(d => d.id));

  const ovKey = `${field}::${inst?.name || ''}::${unit?.name || ''}`;
  if (overrides && Array.isArray(overrides[ovKey])) {
    const cleaned = overrides[ovKey].filter(t => valid.has(t));
    if (cleaned.length) return [...new Set(cleaned)];
  }
  if (Array.isArray(unit?.tags) && unit.tags.length) {
    const cleaned = unit.tags.filter(t => valid.has(t));
    if (cleaned.length) return [...new Set(cleaned)];
  }

  const unitRaw = [unit?.name, unit?.topics, unit?.kind, unit?.parent].filter(Boolean).join(' | ');
  const unitHits = matchTopicsInText(field, unitRaw);
  if (unitHits.length) return unitHits;

  const instRaw = [inst?.name, inst?.research].filter(Boolean).join(' | ');
  return matchTopicsInText(field, instRaw);
}

module.exports = { TOPIC_TAXONOMY, getFieldTopics, classifyUnitTopics };
