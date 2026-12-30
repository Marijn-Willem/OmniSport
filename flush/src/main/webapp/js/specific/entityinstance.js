const seasonLoader = new ElementLoader('selSid', function () {
    const cid = document.getElementById('selCid').value;

    return !isEmptyOrNull(cid) ? '/SeasonList?cid=' + cid : null;
}, null);

const nocLoader = new ElementLoader('nid', function () {
    return '/NocList';
}, null);

callBackLoadCompetition = () => loadSeasonList();

function getFlushUrl() {
    const en = document.getElementById('en').value;
    const eas = getEntityAsString();

    const selCid = document.getElementById('selCid');
    const selSid = document.getElementById('selSid');

    if (selCid !== null && selSid !== null) {
        const cid = selCid.value;
        const sid = selSid.value;

        return !isEmptyOrNull(cid) && !isEmptyOrNull(sid) ?
            '/FlushEntityInstanceCompSeason?cid=' + cid + '&sid=' + sid + '&en=' + en + '&eas=' + eas : null;
    } else
        return '/FlushEntityInstanceNonCompSeason?en=' + en + '&eas=' + eas;
}

function init() {
    loadNocList();
    if (document.getElementById('selSpid') !== null)
        loadSportList();
    setVisibility();
}

function loadSeasonList() {
    seasonLoader.loadElement();
}

function loadNocList() {
    nocLoader.loadElement();
}

function loadTableName() {
    const en = document.getElementById('en').value;

    if (en === 'Club')
        clubNameListLoader.loadElement();
    else if (en === 'Equipe')
        loadEquipeList();
}

function setVisibility() {
    const en = document.getElementById('en').value;

    document.getElementById('nm').style.display = en === 'Club' || en === 'Equipe' ? 'inline' : 'none';
    document.getElementById('tblNm').style.display = en === 'Club' || en === 'Equipe' ? 'table' : 'none';

    document.getElementById('gn').style.display = en === 'Geo' ? 'inline' : 'none';
    document.getElementById('tblGn').style.display = en === 'Geo' ? 'table' : 'none';

    document.getElementById('nid').style.display = en === 'Noc' ? 'inline' : 'none';

    document.getElementById('inp_pls').style.display = en === 'Person' ? 'inline' : 'none';
    document.getElementById('tbl_pls').style.display = en === 'Person' ? 'table' : 'none';
}

function getEntityAsString() {
    const en = document.getElementById('en').value;

    let elementId;

    if (en === 'Club' || en === 'Equipe')
        elementId = 'nm';
    else if (en === 'Geo')
        elementId = 'gn';
    else if (en === 'Noc')
        elementId = 'nid';
    else
        elementId = 'inp_pls';

    return encodeURL(document.getElementById(elementId).value);
}
