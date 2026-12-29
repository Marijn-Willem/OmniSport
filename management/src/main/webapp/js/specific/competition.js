const genderIdOpen = -4;

const sportListLoader = new ElementLoader('selSpid', function () {
    return '/SportList';
}, function () {
    setElementValueFromInitStateVar('selSpid', spid);
    loadCompetitionList();
});

const competitionListLoader = new ElementLoader('selCid', function () {
    const spid = document.getElementById('selSpid').value;
    return !isEmptyOrNull(spid) ? `/CompetitionList?spid=${spid}` : null;
}, function () { setElementValueFromInitStateVar('selCid', cid); });

function loadSportList() {
    sportListLoader.loadElement();
}

function loadCompetitionList() {
    competitionListLoader.loadElement();
}

function getProcessUrl() {
    const cid = getValueFromElementByName('inpUpd');
    const nm = getValueFromElementByName('nm');
    const spid = getValueFromElementByName('spid');
    const gid = getValueFromElementByName('gid');
    const dbl = getValueFromCheckbox('dbl');
    const cti = getValueFromElementByName('cti');
    const cdi = getValueFromElementByName('cdi');
    const dm = getValueFromCheckbox('dm');
    const geid = getValueFromElementByName('geid');

    return '/ProcessManageCompetition?cid=' + cid + '&nm=' + nm + '&spid=' + spid + '&gid=' + gid +
        '&dbl=' + dbl + '&cti=' + cti + '&cdi=' + cdi + '&dm=' + dm + '&geid=' + geid;
}

function checkInput() {
    if (getValueFromCheckbox('dm') && getValueFromElementByName('geid') === '0') {
        alert('Geo is mandatory in domestic competition');
        return false;
    }

    return validateDatetime('cdi');
}

function initManageCompetition() {
    handleSelectSportId();
}

function goToManageCompetition() {
    goToCompetitionLink('ManageCompetition', 'md=u');
}

function goToCompSeasonManagementPortal() {
    goToCompetitionLink('CompSeasonManagementPortal', null);
}

function goToCompDivisionPortal() {
    goToCompetitionLink('CompDivisionPortal', null);
}

function handleSelectSportId() {
    const spidSel = getSelectedOption('spid');
    const gidSelect = document.getElementsByName('gid')[0];

    if (spidSel.className === 'alcifo') {
        gidSelect.value = genderIdOpen;
        gidSelect.disabled = true;
    }
    else
        gidSelect.disabled = false;
}

function handleCheckDomestic() {
    const dm = document.getElementsByName('dm')[0];
    const geid = document.getElementsByName('geid')[0];

    if (dm.checked)
        geid.disabled = false;
    else {
        geid.value = '0';
        geid.disabled = true;
    }
}

function goToCompetitionLink(link, additionalParams) {
    const cid = document.getElementById('selCid').value;

    if (!isEmptyOrNull(cid)) {
        let params = `cid=${cid}`;
        if (!isEmptyOrNull(additionalParams))
            params += `&${additionalParams}`;

        goToUrl(link, params);
    }
}
