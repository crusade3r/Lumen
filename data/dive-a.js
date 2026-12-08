/* Dive prompts, set A: drugs and treatments, symptoms and signs, tests (hand-tiered). Format: plan/SPEC.md section 7. */
L.addDive(`
@a-antibiotic | Name an antibiotic | drugs
1: Amoxicillin; Amoxil; amoxycillin
1: Benzylpenicillin; penicillin; penicillin G; benpen
1: Flucloxacillin; fluclox
2: Phenoxymethylpenicillin; penicillin V; pen V
2: Co-amoxiclav; Augmentin; amoxicillin with clavulanic acid
2: Doxycycline
2: Clarithromycin; Klaricid
2: Trimethoprim
2: Nitrofurantoin; Macrobid
2: Erythromycin
3: Azithromycin; Zithromax
3: Ciprofloxacin; cipro
3: Metronidazole; Flagyl
3: Vancomycin; vanc
3: Gentamicin; gent
3: Cefalexin; cephalexin; Keflex
3: Ceftriaxone; Rocephin
3: Clindamycin; Dalacin
3: Co-trimoxazole; Septrin; Bactrim; trimethoprim-sulfamethoxazole
4: Piperacillin with tazobactam; piperacillin-tazobactam; Tazocin; pip-taz
4: Meropenem
4: Tetracycline
4: Rifampicin; rifampin
4: Cefuroxime; Zinacef
4: Levofloxacin
4: Teicoplanin; Targocid
4: Fosfomycin
4: Pivmecillinam; Selexid
5: Linezolid; Zyvox
5: Amikacin
5: Ceftazidime
5: Cefotaxime
5: Lymecycline
5: Isoniazid
5: Temocillin
5: Fusidic acid; sodium fusidate; Fucidin
6: Colistin; colistimethate; polymyxin E
6: Chloramphenicol
6: Fidaxomicin
6: Dalbavancin

@a-painkiller | Name a painkiller | drugs
1: Paracetamol; acetaminophen; Calpol; Panadol
1: Ibuprofen; Nurofen; Brufen; Advil
1: Aspirin; acetylsalicylic acid; Disprin
2: Codeine; codeine phosphate
2: Morphine; Oramorph; MST Continus; Zomorph
2: Co-codamol; Solpadol; Kapake; Zapain
2: Naproxen; Naprosyn
3: Tramadol; Zydol
3: Diclofenac; Voltarol
3: Fentanyl; Durogesic
3: Oxycodone; OxyContin; OxyNorm
3: Dihydrocodeine; DF118
3: Co-dydramol
4: Diamorphine; heroin
4: Buprenorphine; BuTrans; Temgesic
4: Celecoxib; Celebrex
4: Gabapentin; Neurontin
4: Pregabalin; Lyrica
4: Amitriptyline
4: Nitrous oxide; Entonox; gas and air; laughing gas
4: Pethidine; meperidine
5: Tapentadol; Palexia
5: Methadone
5: Hydromorphone; Palladone
5: Etoricoxib; Arcoxia
5: Mefenamic acid; Ponstan
5: Nefopam
5: Ketamine
5: Methoxyflurane; Penthrox; green whistle
5: Duloxetine; Cymbalta
6: Capsaicin; Qutenza; Zacin
6: Lidocaine plasters; lidocaine; lignocaine; Versatis
6: Ketorolac; Toradol
6: Indometacin; indomethacin
6: Alfentanil
6: Parecoxib; Dynastat
6: Ziconotide; Prialt
6: Ketoprofen

@a-bp-drug | Name a drug used to treat high blood pressure | drugs
1: Amlodipine; Istin
1: Ramipril; Tritace
2: Lisinopril; Zestril
2: Losartan; Cozaar
2: Indapamide; Natrilix
2: Bendroflumethiazide; bendrofluazide
2: Bisoprolol
2: Atenolol; Tenormin
3: Perindopril; Coversyl
3: Enalapril; Innovace
3: Candesartan; Amias
3: Spironolactone; Aldactone
3: Doxazosin; Cardura
3: Nifedipine; Adalat
3: Propranolol
3: Labetalol; Trandate
4: Irbesartan; Aprovel
4: Valsartan; Diovan
4: Felodipine
4: Lercanidipine; Zanidip
4: Chlortalidone; chlorthalidone
4: Methyldopa; Aldomet
4: Captopril
5: Olmesartan; Olmetec
5: Telmisartan; Micardis
5: Diltiazem
5: Verapamil
5: Hydralazine
5: Moxonidine; Physiotens
5: Nebivolol; Nebilet
5: Metoprolol; Lopresor
5: Clonidine; Catapres
6: Aliskiren; Rasilez
6: Minoxidil; Loniten
6: Sodium nitroprusside; nitroprusside
6: Phenoxybenzamine
6: Prazosin
6: Hydrochlorothiazide; HCTZ
6: Esmolol; Brevibloc

@a-lipid-drug | Name a drug that lowers cholesterol or other blood fats | drugs
1: Atorvastatin; Lipitor
1: Simvastatin; Zocor
2: Rosuvastatin; Crestor
2: Ezetimibe; Ezetrol
3: Pravastatin; Lipostat
3: Inclisiran; Leqvio
3: Fenofibrate; Lipantil; Supralip
3: Evolocumab; Repatha
4: Alirocumab; Praluent
4: Bempedoic acid; Nilemdo
4: Fluvastatin; Lescol
4: Bezafibrate; Bezalip
4: Colestyramine; cholestyramine; Questran
4: Gemfibrozil; Lopid
5: Icosapent ethyl; Vazkepa
5: Omega-3-acid ethyl esters; omega-3 fatty acids; fish oil; Omacor
5: Colesevelam; Cholestagel
5: Colestipol; Colestid
5: Ciprofibrate; Modalim
6: Pitavastatin; Livazo
6: Lomitapide; Lojuxta
6: Evinacumab; Evkeeza
6: Volanesorsen; Waylivra

@a-anticoag | Name an anticoagulant or antiplatelet drug | drugs
1: Warfarin; Coumadin; Marevan
1: Aspirin
1: Heparin; unfractionated heparin; UFH
2: Clopidogrel; Plavix
2: Apixaban; Eliquis
2: Rivaroxaban; Xarelto
2: Low molecular weight heparin; LMWH
2: Enoxaparin; Clexane; Inhixa
3: Edoxaban; Lixiana
3: Dabigatran; Pradaxa
3: Ticagrelor; Brilique; Brilinta
3: Dalteparin; Fragmin
3: Tinzaparin; Innohep
3: Prasugrel; Efient
4: Dipyridamole; Persantin
4: Fondaparinux; Arixtra
4: Argatroban
4: Bivalirudin; Angiomax
5: Abciximab; ReoPro
5: Eptifibatide; Integrilin
5: Tirofiban; Aggrastat
5: Cangrelor; Kengrexal
5: Cilostazol; Pletal
5: Danaparoid; Orgaran
6: Acenocoumarol; nicoumalone; Sinthrome
6: Phenindione
6: Epoprostenol; prostacyclin; Flolan
6: Citrate; sodium citrate
6: Hirudin
6: Dicoumarol; dicumarol

@a-asthma-copd-drug | Name a drug used to treat asthma or COPD | drugs
1: Salbutamol; Ventolin; albuterol
1: Beclometasone; beclomethasone; Clenil; Qvar
2: Budesonide; Pulmicort
2: Prednisolone
2: Montelukast; Singulair
2: Fluticasone; Flixotide
2: Ipratropium; Atrovent
2: Tiotropium; Spiriva
3: Salmeterol; Serevent
3: Formoterol; eformoterol; Oxis; Atimos
3: Terbutaline; Bricanyl
3: Theophylline; Uniphyllin
3: Aminophylline
3: Magnesium sulfate; magnesium sulphate; magnesium
3: Oxygen
3: Hydrocortisone
4: Omalizumab; Xolair
4: Mepolizumab; Nucala
4: Ciclesonide; Alvesco
4: Mometasone; Asmanex
4: Umeclidinium; Incruse
4: Glycopyrronium; glycopyrrolate; Seebri
4: Vilanterol
4: Carbocisteine; carbocysteine; Mucodyne
4: Azithromycin
5: Benralizumab; Fasenra
5: Dupilumab; Dupixent
5: Tezepelumab; Tezspire
5: Roflumilast; Daxas
5: Aclidinium; Eklira
5: Indacaterol; Onbrez
6: Reslizumab; Cinqaero
6: Olodaterol
6: Zafirlukast; Accolate
6: Erdosteine; Erdotin

@a-antidepressant | Name an antidepressant | drugs
1: Sertraline; Lustral; Zoloft
1: Fluoxetine; Prozac
1: Citalopram; Cipramil
2: Escitalopram; Cipralex; Lexapro
2: Amitriptyline
2: Mirtazapine; Zispin
2: Venlafaxine; Efexor; Effexor
2: Paroxetine; Seroxat; Paxil
3: Duloxetine; Cymbalta
3: Trazodone; Molipaxin
3: Nortriptyline
3: Imipramine; Tofranil
3: Clomipramine; Anafranil
3: Vortioxetine; Brintellix
4: Phenelzine; Nardil
4: Dosulepin; dothiepin
4: Lofepramine
4: Fluvoxamine; Faverin
4: Agomelatine; Valdoxan
4: Moclobemide; Manerix
5: Esketamine; Spravato
5: Bupropion; Zyban; Wellbutrin
5: Reboxetine; Edronax
6: Tranylcypromine; Parnate
6: Isocarboxazid
6: Trimipramine; Surmontil

@a-antipsychotic | Name an antipsychotic | drugs
1: Olanzapine; Zyprexa
1: Risperidone; Risperdal
1: Haloperidol; Haldol
2: Quetiapine; Seroquel
2: Clozapine; Clozaril; Zaponex; Denzapine
2: Aripiprazole; Abilify
2: Chlorpromazine; Largactil
3: Amisulpride; Solian
3: Paliperidone; Invega; Xeplion
3: Lurasidone; Latuda
3: Zuclopenthixol; Clopixol
3: Flupentixol; flupenthixol; Depixol
4: Sulpiride
4: Trifluoperazine; Stelazine
4: Fluphenazine; Modecate
4: Levomepromazine; methotrimeprazine; Nozinan
4: Cariprazine; Reagila
4: Prochlorperazine; Stemetil
5: Pimozide; Orap
5: Asenapine; Sycrest
5: Promazine
5: Pericyazine; periciazine
5: Droperidol; Xomolix
6: Benperidol; Anquil
6: Loxapine; Adasuve
6: Sertindole; Serdolect
6: Brexpiprazole; Rxulti

@a-diuretic | Name a diuretic | drugs
1: Furosemide; frusemide; Lasix
1: Bendroflumethiazide; bendrofluazide
2: Spironolactone; Aldactone
2: Indapamide; Natrilix
3: Bumetanide
3: Amiloride
3: Hydrochlorothiazide; HCTZ
3: Mannitol
3: Eplerenone; Inspra
4: Acetazolamide; Diamox
4: Torasemide; torsemide
4: Chlortalidone; chlorthalidone
4: Metolazone
4: Triamterene
5: Xipamide
5: Potassium canrenoate; canrenoate
5: Co-amilofruse; Frumil
5: Co-amilozide; Moduretic
6: Chlorothiazide
6: Cyclopenthiazide; Navidrex
6: Co-triamterzide; Dyazide

@a-t2dm-drug | Name a drug used to treat type 2 diabetes | drugs
1: Metformin; Glucophage
1: Insulin
2: Gliclazide; Diamicron
2: Semaglutide; Ozempic; Rybelsus; Wegovy
2: Dapagliflozin; Forxiga
2: Empagliflozin; Jardiance
2: Tirzepatide; Mounjaro
3: Sitagliptin; Januvia
3: Pioglitazone; Actos
3: Liraglutide; Victoza
3: Canagliflozin; Invokana
3: Dulaglutide; Trulicity
4: Glimepiride; Amaryl
4: Linagliptin; Trajenta
4: Alogliptin; Vipidia
4: Saxagliptin; Onglyza
4: Vildagliptin; Galvus
4: Exenatide; Byetta; Bydureon
4: Ertugliflozin; Steglatro
5: Repaglinide; Prandin
5: Glipizide
5: Glibenclamide; glyburide
5: Lixisenatide; Lyxumia
6: Acarbose; Glucobay
6: Nateglinide; Starlix
6: Tolbutamide

@a-hf-drug | Name a drug used to treat heart failure | drugs
1: Furosemide; frusemide; Lasix
1: Bisoprolol; Cardicor
1: Ramipril; Tritace
2: Spironolactone; Aldactone
2: Dapagliflozin; Forxiga
2: Empagliflozin; Jardiance
2: Digoxin; Lanoxin
2: Lisinopril; Zestril
3: Sacubitril with valsartan; sacubitril-valsartan; Entresto
3: Bumetanide
3: Carvedilol
3: Candesartan; Amias
3: Eplerenone; Inspra
3: Enalapril; Innovace
4: Losartan; Cozaar
4: Valsartan; Diovan
4: Nebivolol; Nebilet
4: Ivabradine; Procoralan
4: Hydralazine
4: Isosorbide dinitrate
4: Ferric carboxymaltose; Ferinject
4: Perindopril; Coversyl
4: Captopril
5: Torasemide; torsemide
5: Metolazone
5: Dobutamine
5: Milrinone
5: Bendroflumethiazide; bendrofluazide
5: Ferric derisomaltose; Monofer
6: Vericiguat; Verquvo
6: Levosimendan; Simdax

@a-arrest-drug | Name a drug used in cardiac arrest or a peri-arrest arrhythmia | drugs
1: Adrenaline; epinephrine
1: Amiodarone
2: Atropine
2: Adenosine
3: Oxygen
3: Lidocaine; lignocaine
3: Magnesium sulfate; magnesium sulphate; magnesium
3: Calcium chloride; calcium
3: Intravenous fluids; IV fluids; fluids; sodium chloride; saline; crystalloid
4: Sodium bicarbonate; bicarbonate; bicarb
4: Alteplase; tPA; Actilyse
4: Glucose; dextrose
4: Isoprenaline; isoproterenol
4: Digoxin
5: Insulin
5: Potassium chloride; potassium
5: Tenecteplase; Metalyse
5: Aminophylline
5: Dopamine
5: Glucagon
5: Verapamil
6: Glycopyrronium; glycopyrrolate
6: Intravenous lipid emulsion; lipid emulsion; Intralipid

@a-chemo | Name a chemotherapy drug | drugs
1: Cisplatin
1: Methotrexate
1: Doxorubicin; Adriamycin
2: Cyclophosphamide
2: Fluorouracil; 5-FU; 5-fluorouracil
2: Paclitaxel; Taxol
2: Carboplatin
2: Vincristine
3: Docetaxel; Taxotere
3: Oxaliplatin
3: Capecitabine; Xeloda
3: Etoposide
3: Gemcitabine
3: Bleomycin
3: Epirubicin
4: Irinotecan
4: Cytarabine; Ara-C
4: Vinblastine
4: Daunorubicin
4: Temozolomide; Temodal
4: Ifosfamide
4: Mercaptopurine; 6-MP
4: Chlorambucil
4: Hydroxycarbamide; hydroxyurea
5: Pemetrexed; Alimta
5: Dacarbazine
5: Mitomycin; mitomycin C
5: Busulfan; busulphan
5: Melphalan
5: Bendamustine
5: Fludarabine
5: Vinorelbine
5: Azacitidine
6: Eribulin
6: Trabectedin
6: Topotecan
6: Carmustine; BCNU
6: Procarbazine
6: Lomustine; CCNU
6: Arsenic trioxide

@a-immunosuppressant | Name an immunosuppressant drug | drugs
1: Prednisolone
1: Ciclosporin; cyclosporine; cyclosporin
1: Methotrexate
2: Tacrolimus; Prograf; Adoport
2: Azathioprine; Imuran
2: Mycophenolate mofetil; mycophenolate; MMF; CellCept
2: Dexamethasone
3: Methylprednisolone
3: Sirolimus; rapamycin
3: Cyclophosphamide
3: Rituximab
3: Infliximab
3: Adalimumab; Humira
3: Leflunomide
4: Everolimus
4: Basiliximab
4: Etanercept; Enbrel
4: Anti-thymocyte globulin; antithymocyte globulin; ATG
4: Alemtuzumab
4: Tocilizumab
4: Tofacitinib
4: Baricitinib
4: Abatacept
4: Mercaptopurine
5: Belatacept
5: Upadacitinib
5: Ocrelizumab
5: Natalizumab
5: Fingolimod
5: Cladribine
5: Mycophenolate sodium; mycophenolic acid; Myfortic
5: Anakinra
6: Voclosporin
6: Teriflunomide
6: Belimumab

@a-antiemetic | Name an antiemetic | drugs
1: Ondansetron; Zofran
1: Metoclopramide; Maxolon
1: Cyclizine; Valoid
2: Prochlorperazine; Stemetil; Buccastem
2: Domperidone; Motilium
3: Promethazine; Phenergan; Avomine
3: Haloperidol
3: Dexamethasone
3: Levomepromazine; methotrimeprazine; Nozinan
3: Hyoscine hydrobromide; scopolamine; Kwells; Scopoderm
3: Granisetron; Kytril
4: Aprepitant; Emend
4: Cinnarizine; Stugeron
4: Palonosetron; Aloxi
4: Olanzapine
4: Doxylamine with pyridoxine; Xonvea
5: Droperidol; Xomolix
5: Fosaprepitant; Ivemend
5: Chlorpromazine
6: Netupitant; Akynzeo
6: Nabilone; Cesamet
6: Trifluoperazine

@a-opioid | Name an opioid | drugs
1: Morphine
1: Diamorphine; heroin
1: Codeine
2: Fentanyl
2: Tramadol
2: Oxycodone; OxyContin; OxyNorm
2: Methadone
3: Buprenorphine; Subutex; Buvidal; BuTrans
3: Pethidine; meperidine
3: Dihydrocodeine
3: Opium
3: Hydromorphone; Palladone
4: Tapentadol; Palexia
4: Alfentanil
4: Remifentanil
4: Loperamide; Imodium
4: Carfentanil
4: Nitazenes; nitazene
5: Sufentanil
5: Endorphin; endorphins; beta-endorphin
5: Enkephalin; enkephalins
5: Pholcodine
5: Papaveretum
6: Dynorphin; dynorphins
6: Diphenoxylate
6: Etorphine; M99
6: Dextropropoxyphene; propoxyphene; co-proxamol

@a-anaesthetic | Name a general or local anaesthetic drug | drugs
1: Propofol; Diprivan
1: Lidocaine; lignocaine; Xylocaine
2: Sevoflurane
2: Nitrous oxide; laughing gas; Entonox; gas and air
2: Ketamine
2: Bupivacaine; Marcaine
3: Isoflurane
3: Desflurane
3: Thiopental; thiopentone; sodium thiopental
3: Etomidate
3: Chloroform
3: Ether; diethyl ether
4: Levobupivacaine; Chirocaine
4: Prilocaine; Citanest
4: Ropivacaine; Naropin
4: Tetracaine; amethocaine; Ametop
4: Benzocaine
4: Cocaine
4: Halothane
5: Articaine; Septanest
5: Procaine; Novocain
5: Mepivacaine
5: Chloroprocaine
5: Xenon
5: Methohexital; methohexitone; Brietal
5: Proxymetacaine; proparacaine
5: Oxybuprocaine; benoxinate
6: Enflurane
6: Cyclopropane
6: Trichloroethylene; Trilene
6: Cinchocaine; dibucaine

@a-antiepileptic | Name a drug used to treat epilepsy or seizures | drugs
1: Sodium valproate; valproate; valproic acid; Epilim; Depakote
1: Levetiracetam; Keppra
1: Lamotrigine; Lamictal
2: Carbamazepine; Tegretol
2: Phenytoin; Epanutin; Dilantin
2: Diazepam; Valium; Stesolid
2: Midazolam; Buccolam; Epistatus
3: Lorazepam; Ativan
3: Topiramate; Topamax
3: Gabapentin; Neurontin
3: Phenobarbital; phenobarbitone
3: Ethosuximide; Zarontin
3: Clonazepam; Rivotril
3: Pregabalin; Lyrica
4: Clobazam; Frisium
4: Oxcarbazepine; Trileptal
4: Lacosamide; Vimpat
4: Zonisamide; Zonegran
4: Brivaracetam; Briviact
4: Perampanel; Fycompa
4: Cannabidiol; CBD; Epidyolex
4: Fosphenytoin; Pro-Epanutin
5: Eslicarbazepine; Zebinix
5: Vigabatrin; Sabril
5: Rufinamide; Inovelon
5: Stiripentol; Diacomit
5: Fenfluramine; Fintepla
5: Cenobamate; Ontozry
5: Primidone; Mysoline
6: Tiagabine; Gabitril
6: Acetazolamide; Diamox
6: Paraldehyde

@a-ectomy | Name an operation ending in -ectomy | drugs
1: Appendicectomy; appendectomy
1: Tonsillectomy
1: Mastectomy
2: Hysterectomy
2: Vasectomy
2: Cholecystectomy
2: Lumpectomy; wide local excision
3: Colectomy
3: Splenectomy
3: Nephrectomy
3: Thyroidectomy
3: Prostatectomy
3: Adenoidectomy
3: Gastrectomy
4: Hemicolectomy
4: Oesophagectomy; esophagectomy
4: Lobectomy
4: Pneumonectomy
4: Oophorectomy; ovariectomy
4: Salpingectomy
4: Orchidectomy; orchiectomy
4: Laminectomy
4: Parathyroidectomy
4: Cystectomy
5: Adrenalectomy
5: Pancreatectomy
5: Pancreaticoduodenectomy; Whipple's procedure; Whipple procedure
5: Hepatectomy
5: Myomectomy
5: Discectomy
5: Craniectomy
5: Endarterectomy; carotid endarterectomy
5: Haemorrhoidectomy; hemorrhoidectomy
5: Thymectomy
6: Vitrectomy
6: Trabeculectomy
6: Embolectomy
6: Stapedectomy
6: Fasciectomy
6: Panproctocolectomy

@a-plasty-scopy | Name a procedure ending in -plasty or -scopy | drugs
1: Colonoscopy
1: Endoscopy
1: Angioplasty; balloon angioplasty; coronary angioplasty
1: Rhinoplasty; nose job
2: Laparoscopy; keyhole surgery
2: Arthroscopy
2: Gastroscopy; OGD; oesophagogastroduodenoscopy
2: Bronchoscopy
2: Cystoscopy
3: Sigmoidoscopy; flexible sigmoidoscopy; flexi sig
3: Colposcopy
3: Hysteroscopy
3: Arthroplasty; joint replacement
3: Abdominoplasty; tummy tuck
3: Blepharoplasty; eyelid surgery
3: Mammoplasty; mammaplasty; breast reduction
3: Otoscopy
3: Ophthalmoscopy; fundoscopy
4: Septoplasty
4: Laryngoscopy
4: Thoracoscopy; pleuroscopy; VATS
4: Otoplasty; pinnaplasty; ear pinning
4: Vertebroplasty
4: Kyphoplasty
4: Valvuloplasty; balloon valvuloplasty
4: Ureteroscopy
4: Nasendoscopy; nasopharyngoscopy
4: Proctoscopy
5: Pyeloplasty
5: Tympanoplasty
5: Mediastinoscopy
5: Dermatoscopy; dermoscopy
5: Palatoplasty
5: Hernioplasty
5: Annuloplasty
6: Uvulopalatopharyngoplasty; UPPP
6: Pyloroplasty
6: Urethroplasty
6: Fetoscopy
6: Z-plasty

@a-antiviral | Name an antiviral drug | drugs
1: Aciclovir; acyclovir; Zovirax
1: Oseltamivir; Tamiflu
2: Valaciclovir; valacyclovir; Valtrex
2: Zanamivir; Relenza
2: Remdesivir; Veklury
2: Nirmatrelvir with ritonavir; nirmatrelvir; Paxlovid
2: Zidovudine; AZT
3: Tenofovir
3: Famciclovir
3: Ganciclovir
3: Molnupiravir; Lagevrio
3: Lamivudine; 3TC
3: Ribavirin
3: Sofosbuvir; Sovaldi
4: Valganciclovir; Valcyte
4: Emtricitabine
4: Abacavir
4: Dolutegravir; Tivicay
4: Efavirenz
4: Ritonavir; Norvir
4: Darunavir; Prezista
4: Raltegravir; Isentress
4: Entecavir; Baraclude
4: Cabotegravir; Apretude; Vocabria
5: Amantadine
5: Baloxavir marboxil; baloxavir; Xofluza
5: Bictegravir
5: Rilpivirine
5: Nevirapine
5: Atazanavir
5: Maraviroc
5: Foscarnet
5: Cidofovir
5: Letermovir; Prevymis
6: Lenacapavir; Sunlenca
6: Glecaprevir
6: Velpatasvir
6: Maribavir; Livtencity
6: Tecovirimat
6: Bulevirtide; Hepcludex

@a-route | Name a route of drug administration | drugs
1: Oral; by mouth; orally; PO
1: Intravenous; IV; into a vein
1: Intramuscular; IM; into a muscle
2: Subcutaneous; SC; subcut; SQ; under the skin
2: Inhaled; inhalation; inhaler; nebulised
2: Topical; on the skin
2: Rectal; PR; suppository
2: Sublingual; SL; under the tongue
3: Intranasal; nasal; nasal spray
3: Transdermal; patch; skin patch
3: Buccal
3: Intrathecal; IT
3: Epidural
3: Vaginal; PV; pessary
3: Intraosseous; IO
3: Ophthalmic; eye drops; ocular
4: Intradermal; ID
4: Otic; ear drops; aural
4: Intra-articular; joint injection
4: Intravitreal
4: Nasogastric tube; nasogastric; NG; NG tube
4: Intravesical
4: Intraperitoneal
5: Intracavernosal; intracavernous
5: Intrauterine
5: Intralesional
5: Intrapleural
5: Intra-arterial
5: Endotracheal; tracheal
5: Intratympanic
5: Gastrostomy; PEG; PEG tube
6: Intracameral
6: Intraventricular; intracerebroventricular
6: Intracardiac
6: Subconjunctival
6: Intraurethral; urethral
6: Intracoronary
6: Jejunostomy; PEJ
6: Perineural

@a-vaccine | Name a vaccine on the UK routine immunisation schedule | drugs
1: MMRV vaccine; MMRV; MMR; MMR vaccine; Priorix-Tetra; ProQuad
1: Flu vaccine; flu; influenza; nasal flu spray; Fluenz
1: HPV vaccine; HPV; human papillomavirus; Gardasil
2: 6-in-1 vaccine; 6-in-1; six-in-one; hexavalent vaccine; DTaP/IPV/Hib/HepB; Infanrix hexa; Vaxelis
2: Tetanus vaccine; tetanus
2: Polio vaccine; polio; IPV
2: Whooping cough vaccine; whooping cough; pertussis
2: Measles vaccine; measles
2: MenB vaccine; MenB; meningitis B; Bexsero
2: COVID-19 vaccine; COVID-19; covid; coronavirus
3: Chickenpox vaccine; chickenpox; varicella
3: Diphtheria vaccine; diphtheria
3: Rotavirus vaccine; rotavirus; Rotarix
3: Pneumococcal vaccine; pneumococcal; PCV; PCV20; Prevenar
3: MenACWY vaccine; MenACWY; meningitis ACWY; Nimenrix; MenQuadfi
3: Shingles vaccine; shingles; herpes zoster; Shingrix
3: Mumps vaccine; mumps
3: Rubella vaccine; rubella; German measles
4: BCG vaccine; BCG; tuberculosis; TB
4: Hepatitis B vaccine; hepatitis B; hep B
4: RSV vaccine; RSV; respiratory syncytial virus; Abrysvo
5: Hib vaccine; Hib; Haemophilus influenzae type b
6: 3-in-1 teenage booster; Td/IPV; Revaxis

@a-natural-drug | Name a drug that comes from, or was developed from, a plant or fungus | drugs
1: Penicillin; benzylpenicillin
1: Morphine
1: Aspirin
2: Digoxin; digitalis
2: Quinine
2: Codeine
2: Caffeine
2: Nicotine
3: Atropine
3: Paclitaxel; Taxol
3: Vincristine
3: Ciclosporin; cyclosporine
3: Artemisinin
3: Cocaine
3: Colchicine
3: Cannabidiol; CBD; Epidyolex
3: Senna; senna glycosides; Senokot
4: Vinblastine
4: Hyoscine; scopolamine
4: Galantamine
4: Warfarin
4: Metformin
4: Ergometrine; ergonovine
4: Ephedrine
4: Psilocybin
4: Lovastatin
4: Capsaicin
5: Cephalosporin C; cephalosporins; cephalosporin
5: Etoposide
5: Docetaxel
5: Ergotamine
5: Pilocarpine
5: Physostigmine
5: Tubocurarine; curare
5: Griseofulvin
6: Mycophenolic acid; mycophenolate
6: Fingolimod; Gilenya
6: Fusidic acid
6: Irinotecan
6: Topotecan

@a-mab | Name a monoclonal antibody drug | drugs
1: Rituximab; MabThera
1: Trastuzumab; Herceptin
1: Adalimumab; Humira
2: Infliximab; Remicade
2: Pembrolizumab; Keytruda
2: Bevacizumab; Avastin
2: Lecanemab; Leqembi
3: Donanemab; Kisunla
3: Nivolumab; Opdivo
3: Denosumab; Prolia; Xgeva
3: Omalizumab; Xolair
3: Tocilizumab; RoActemra
3: Ustekinumab; Stelara
3: Ipilimumab; Yervoy
3: Cetuximab; Erbitux
3: Dupilumab; Dupixent
4: Evolocumab; Repatha
4: Alirocumab; Praluent
4: Natalizumab; Tysabri
4: Ocrelizumab; Ocrevus
4: Alemtuzumab; Lemtrada; Campath
4: Secukinumab; Cosentyx
4: Mepolizumab; Nucala
4: Pertuzumab; Perjeta
4: Atezolizumab; Tecentriq
4: Vedolizumab; Entyvio
4: Nirsevimab; Beyfortus
4: Palivizumab; Synagis
5: Golimumab; Simponi
5: Erenumab; Aimovig
5: Eculizumab; Soliris
5: Daratumumab; Darzalex
5: Ranibizumab; Lucentis
5: Certolizumab pegol; certolizumab; Cimzia
5: Benralizumab; Fasenra
5: Romosozumab; Evenity
6: Idarucizumab; Praxbind
6: Emicizumab; Hemlibra
6: Basiliximab; Simulect

@a-chest-pain-cause | Name a cause of chest pain | signs
1: Heart attack; myocardial infarction; MI; STEMI; NSTEMI; acute coronary syndrome; ACS
1: Angina; angina pectoris; stable angina
2: Pulmonary embolism; PE
2: Pneumonia; chest infection
2: Acid reflux; reflux; GORD; GERD; gastro-oesophageal reflux disease; heartburn
2: Pneumothorax; collapsed lung
2: Aortic dissection
2: Pericarditis
2: Panic attack; anxiety; panic disorder
2: Costochondritis
3: Muscle strain; pulled muscle; chest wall pain; musculoskeletal chest pain
3: Rib fracture; broken rib; fractured rib
3: Shingles; herpes zoster
3: Pleurisy; pleuritis
3: Unstable angina
3: Myocarditis
3: Oesophageal spasm; esophageal spasm; diffuse oesophageal spasm
4: Peptic ulcer; stomach ulcer; duodenal ulcer
4: Aortic stenosis
4: Lung cancer
4: Hypertrophic cardiomyopathy; HCM; HOCM
4: Gallstones; biliary colic
4: Sickle cell crisis; acute chest syndrome
5: Cocaine use; cocaine
5: Coronary artery spasm; vasospastic angina; Prinzmetal angina; variant angina
5: Takotsubo cardiomyopathy; broken heart syndrome; stress cardiomyopathy
5: Oesophageal rupture; Boerhaave syndrome; Boerhaave's syndrome
5: Pulmonary hypertension
6: Bornholm disease; epidemic pleurodynia; devil's grip
6: Tietze's syndrome; Tietze syndrome
6: Mondor's disease
6: Precordial catch syndrome; Texidor's twinge
6: Pneumomediastinum

@a-breathless-cause | Name a cause of breathlessness | signs
1: Asthma
1: COPD; chronic obstructive pulmonary disease; emphysema; chronic bronchitis
1: Heart failure; HF; congestive cardiac failure; CCF; pulmonary oedema
2: Pneumonia; chest infection
2: Pulmonary embolism; PE
2: Anaemia; anemia
2: Panic attack; anxiety; hyperventilation
2: Pneumothorax; collapsed lung
2: Obesity
3: Lung cancer
3: Pleural effusion
3: Pulmonary fibrosis; idiopathic pulmonary fibrosis; IPF; interstitial lung disease; ILD
3: Anaphylaxis
3: Heart attack; myocardial infarction; MI
3: Atrial fibrillation; AF
3: COVID-19; covid
3: Bronchiectasis
3: Bronchiolitis
3: Inhaled foreign body; foreign body; choking
4: Aortic stenosis
4: Mitral stenosis
4: Pregnancy
4: Cystic fibrosis; CF
4: Pulmonary hypertension
4: Sarcoidosis
4: Diabetic ketoacidosis; DKA
4: Croup
4: Lack of fitness; deconditioning; being unfit
4: Asbestosis
5: Motor neurone disease; MND
5: Myasthenia gravis
5: Guillain-Barré syndrome; Guillain-Barre syndrome; GBS
5: Cardiac tamponade; pericardial effusion
5: Hyperthyroidism; thyrotoxicosis; overactive thyroid
5: Altitude sickness; high altitude
6: Kyphoscoliosis; scoliosis
6: Diaphragm paralysis; phrenic nerve palsy
6: Methaemoglobinaemia; methemoglobinemia
6: Epiglottitis
6: Hypersensitivity pneumonitis; extrinsic allergic alveolitis; farmer's lung

@a-headache-cause | Name a cause of headache | signs
1: Migraine
1: Tension-type headache; tension headache; stress headache
1: Dehydration
2: Meningitis
2: Subarachnoid haemorrhage; subarachnoid hemorrhage; SAH
2: Cluster headache
2: Brain tumour; brain tumor
2: Hangover; alcohol
2: Sinusitis
2: Medication overuse headache; rebound headache; analgesic overuse
3: Caffeine withdrawal
3: Giant cell arteritis; temporal arteritis; GCA
3: Intracerebral haemorrhage; haemorrhagic stroke; ICH
3: Head injury; concussion
3: Carbon monoxide poisoning; CO poisoning
3: Encephalitis
3: Acute angle-closure glaucoma; angle-closure glaucoma; glaucoma
3: Subdural haematoma; subdural hematoma; subdural
3: Flu; influenza; viral infection
3: Eye strain; refractive error
3: Brain freeze; ice cream headache; cold stimulus headache
4: Extradural haematoma; epidural haematoma; extradural
4: Idiopathic intracranial hypertension; IIH; pseudotumour cerebri; benign intracranial hypertension
4: Cerebral venous sinus thrombosis; venous sinus thrombosis; CVST
4: Pre-eclampsia; preeclampsia
4: Post-dural puncture headache; post-lumbar puncture headache
4: Severe hypertension; hypertensive emergency; malignant hypertension
4: Brain abscess; cerebral abscess
4: Hydrocephalus
5: Pituitary apoplexy
5: Phaeochromocytoma; pheochromocytoma
5: Obstructive sleep apnoea; sleep apnoea; OSA
5: Temporomandibular joint dysfunction; TMJ dysfunction; TMD
5: Cervicogenic headache
5: Hypoglycaemia; low blood sugar
6: Reversible cerebral vasoconstriction syndrome; RCVS
6: Spontaneous intracranial hypotension
6: Arterial dissection; carotid artery dissection; vertebral artery dissection
6: Colloid cyst
6: Paroxysmal hemicrania

@a-abdo-pain-cause | Name a cause of abdominal pain | signs
1: Appendicitis
1: Gastroenteritis; stomach bug; food poisoning
1: Constipation
2: Irritable bowel syndrome; IBS
2: Gallstones; biliary colic
2: Kidney stones; kidney stone; renal colic; nephrolithiasis
2: Urinary tract infection; UTI; cystitis
2: Period pain; dysmenorrhoea; dysmenorrhea; menstrual cramps
2: Peptic ulcer; stomach ulcer; duodenal ulcer; gastric ulcer
2: Pancreatitis
3: Cholecystitis
3: Diverticulitis
3: Bowel obstruction; intestinal obstruction
3: Ectopic pregnancy
3: Crohn's disease; Crohn's; Crohns
3: Ulcerative colitis; UC
3: Strangulated hernia; hernia
3: Ruptured abdominal aortic aneurysm; abdominal aortic aneurysm; AAA; triple A
3: Gastritis
3: Endometriosis
3: Pyelonephritis; kidney infection
3: Pelvic inflammatory disease; PID
3: Coeliac disease; celiac disease
4: Ovarian torsion
4: Testicular torsion
4: Mesenteric ischaemia; mesenteric ischemia; ischaemic bowel
4: Diabetic ketoacidosis; DKA
4: Volvulus
4: Intussusception
4: Bowel perforation; perforation; peritonitis
4: Lactose intolerance
5: Mesenteric adenitis
5: Lower lobe pneumonia; pneumonia
5: Inferior myocardial infarction; heart attack; MI
5: Mittelschmerz; ovulation pain
5: Sickle cell crisis
6: Adrenal crisis; Addisonian crisis
6: Acute intermittent porphyria; porphyria
6: Abdominal migraine
6: Henoch-Schönlein purpura; Henoch-Schonlein purpura; HSP; IgA vasculitis

@a-jaundice-cause | Name a cause of jaundice | signs
1: Gallstones; choledocholithiasis; common bile duct stones
1: Hepatitis; viral hepatitis
1: Cirrhosis; liver cirrhosis
2: Pancreatic cancer; cancer of the pancreas
2: Gilbert's syndrome; Gilbert syndrome; Gilberts
2: Alcohol-related liver disease; alcoholic liver disease; ARLD; alcoholic hepatitis
2: Hepatitis A; hep A
2: Hepatitis B; hep B
2: Neonatal jaundice; newborn jaundice; physiological jaundice
2: Haemolytic anaemia; haemolysis; hemolysis; hemolytic anemia
3: Hepatitis C; hep C
3: Paracetamol overdose; paracetamol poisoning
3: Sickle cell disease; sickle cell anaemia
3: Primary biliary cholangitis; primary biliary cirrhosis; PBC
3: Primary sclerosing cholangitis; PSC
3: Cholangiocarcinoma; bile duct cancer
3: Ascending cholangitis; cholangitis
3: Liver cancer; hepatocellular carcinoma; HCC
3: Glandular fever; infectious mononucleosis; EBV
3: Malaria
4: Hereditary spherocytosis
4: G6PD deficiency; favism
4: Autoimmune hepatitis
4: Liver metastases; secondary liver cancer
4: Breast milk jaundice
4: Haemolytic disease of the newborn; rhesus disease
4: Biliary atresia
5: Hepatitis E; hep E
5: Wilson's disease; Wilson disease
5: Leptospirosis; Weil's disease
5: Yellow fever
5: Flucloxacillin
6: Co-amoxiclav
6: Crigler-Najjar syndrome
6: Dubin-Johnson syndrome
6: Rotor syndrome
6: Mirizzi syndrome
6: Budd-Chiari syndrome
6: Acute fatty liver of pregnancy
6: Ampullary cancer; periampullary tumour; ampulla of Vater cancer

@a-anaemia-cause | Name a cause of anaemia | signs
1: Iron deficiency; low iron
1: Blood loss; bleeding; haemorrhage
1: Heavy periods; menorrhagia; heavy menstrual bleeding
2: Vitamin B12 deficiency; B12 deficiency
2: Folate deficiency; folic acid deficiency
2: Sickle cell disease; sickle cell anaemia
2: Thalassaemia; thalassemia
2: Pernicious anaemia; pernicious anemia
2: Chronic kidney disease; CKD; kidney failure
3: Pregnancy
3: Leukaemia; leukemia
3: Bowel cancer; colorectal cancer
3: Peptic ulcer; stomach ulcer
3: Coeliac disease; celiac disease
3: Anaemia of chronic disease; anaemia of inflammation
3: Hypothyroidism
3: Haemolytic anaemia; haemolysis
3: Aplastic anaemia
3: Myeloma; multiple myeloma
3: Chemotherapy
4: Alcohol excess; alcohol
4: Crohn's disease
4: G6PD deficiency
4: Hereditary spherocytosis
4: Malaria
4: NSAIDs; anti-inflammatory painkillers
4: Liver cirrhosis; cirrhosis
5: Hookworm
5: Autoimmune haemolytic anaemia; AIHA
5: Myelodysplastic syndrome; myelodysplasia; MDS
5: Lead poisoning
5: Lymphoma
5: Vegan diet
6: Sideroblastic anaemia
6: Parvovirus B19; slapped cheek virus
6: Paroxysmal nocturnal haemoglobinuria; PNH
6: Diamond-Blackfan anaemia
6: Fanconi anaemia
6: Hypersplenism
6: Methotrexate

@a-collapse-cause | Name a cause of collapse or blackout | signs
1: Fainting; vasovagal syncope; vasovagal; simple faint
1: Hypoglycaemia; low blood sugar; hypo
1: Dehydration
2: Epileptic seizure; seizure; epilepsy; fit
2: Postural hypotension; orthostatic hypotension
2: Heart attack; myocardial infarction; MI
2: Stroke
2: Arrhythmia; abnormal heart rhythm
2: Anaphylaxis
2: Alcohol intoxication; drunk; alcohol
3: Aortic stenosis
3: Pulmonary embolism; PE
3: Complete heart block; heart block; Stokes-Adams attack
3: Ventricular tachycardia; VT
3: Head injury; concussion
3: Sepsis
3: Haemorrhage; bleeding; blood loss
3: Drug overdose; overdose
3: Heat exhaustion; heatstroke
4: Situational syncope; cough syncope; micturition syncope
4: Hypertrophic cardiomyopathy; HCM; HOCM
4: Ruptured abdominal aortic aneurysm; ruptured AAA
4: Aortic dissection
4: Subarachnoid haemorrhage; SAH
4: Ruptured ectopic pregnancy; ectopic pregnancy
4: Anaemia
4: Hyperventilation; panic attack
5: Carotid sinus hypersensitivity
5: Long QT syndrome
5: Brugada syndrome
5: Wolff-Parkinson-White syndrome; WPW
5: Sick sinus syndrome
5: Postural tachycardia syndrome; PoTS
5: Functional seizures; dissociative seizures; non-epileptic attack disorder; NEAD
5: Adrenal crisis; Addisonian crisis
5: Carbon monoxide poisoning
6: Cardiac tamponade
6: Cataplexy
6: Subclavian steal syndrome
6: Atrial myxoma

@a-swollen-leg-cause | Name a cause of a swollen leg | signs
1: Deep vein thrombosis; DVT; blood clot
1: Cellulitis
1: Heart failure; HF
2: Sprained ankle; ankle sprain; sprain
2: Fracture; broken leg; broken ankle
2: Varicose veins; chronic venous insufficiency; venous insufficiency
2: Pregnancy
2: Lymphoedema; lymphedema
2: Ruptured Baker's cyst; Baker's cyst; popliteal cyst
3: Nephrotic syndrome
3: Chronic kidney disease; kidney failure; CKD
3: Liver cirrhosis; cirrhosis; liver failure
3: Amlodipine; calcium channel blockers
3: Insect bite; bite; sting
3: Immobility; dependent oedema; long-haul flight
3: Pre-eclampsia
4: Obesity
4: Compartment syndrome
4: Haematoma; hematoma
4: Calf muscle tear; torn calf muscle; calf strain
4: Low albumin; hypoalbuminaemia; malnutrition
4: Superficial thrombophlebitis; thrombophlebitis
4: Erysipelas
5: Hypothyroidism; myxoedema
5: Pelvic tumour; pelvic mass
5: Post-thrombotic syndrome
5: Lipoedema; lipedema
5: Achilles tendon rupture
5: Necrotising fasciitis; necrotizing fasciitis
5: NSAIDs
5: Lymphatic filariasis; filariasis; elephantiasis
6: Corticosteroids; steroids
6: May-Thurner syndrome; iliac vein compression syndrome
6: Charcot foot; Charcot arthropathy
6: Pretibial myxoedema
6: Milroy disease; congenital lymphoedema

@a-confusion-cause | Name a cause of confusion in an older person | signs
1: Urinary tract infection; UTI
1: Dementia
1: Dehydration
2: Pneumonia; chest infection
2: Stroke
2: Hypoglycaemia; low blood sugar
2: Constipation
2: Medication side effects; polypharmacy; medication
2: Hyponatraemia; hyponatremia; low sodium
2: Sepsis; infection
2: Alzheimer's disease; Alzheimer's
3: Urinary retention
3: Pain
3: Hypoxia; low oxygen
3: Head injury
3: Subdural haematoma; subdural hematoma
3: Hypercalcaemia; high calcium
3: Alcohol withdrawal; delirium tremens
3: Opioids; morphine
3: Vascular dementia
4: Benzodiazepines
4: Anticholinergic drugs; anticholinergics
4: Hypothyroidism
4: Vitamin B12 deficiency
4: Acute kidney injury; AKI; uraemia
4: Hepatic encephalopathy; liver failure
4: Heart attack; myocardial infarction; MI
4: Hypothermia
4: Brain tumour
4: Meningitis
4: Lewy body dementia; dementia with Lewy bodies
4: Seizure; postictal state; post-ictal
5: Hyperosmolar hyperglycaemic state; HHS; hyperglycaemia
5: Encephalitis
5: Normal pressure hydrocephalus; NPH
5: Wernicke's encephalopathy; thiamine deficiency
5: Hypercapnia; carbon dioxide retention; CO2 retention
5: Lithium toxicity
5: Digoxin toxicity
6: Neurosyphilis; syphilis

@a-back-pain-red-flag | Name a red flag in someone with back pain | signs
1: Saddle anaesthesia; saddle anesthesia; saddle numbness; numb bottom; perineal numbness
1: Urinary incontinence; loss of bladder control; bladder incontinence
1: Faecal incontinence; fecal incontinence; bowel incontinence; loss of bowel control
2: Unexplained weight loss; weight loss
2: Fever; high temperature
2: History of cancer; previous cancer; cancer
2: Leg weakness; progressive leg weakness; foot drop
2: Night pain; pain at night; pain that wakes you at night
2: Significant trauma; trauma; major injury
3: Urinary retention; unable to pass urine
3: New back pain over 50; onset over 50; age over 50
3: Bilateral sciatica; pain down both legs; bilateral leg pain
3: Numbness in the legs; leg numbness; sensory loss
3: Night sweats
4: Sexual dysfunction; erectile dysfunction
4: Immunosuppression; HIV
4: Long-term steroid use; steroids; corticosteroids
4: Intravenous drug use; IV drug use; injecting drugs
4: Thoracic back pain; thoracic pain
4: Osteoporosis
4: New back pain under 20; onset under 20; age under 20
5: Reduced anal tone; anal sphincter weakness
5: Gait disturbance; unsteady walking
5: Constant progressive pain; non-mechanical pain; pain not eased by rest
5: Spinal deformity; structural deformity
5: Pulsatile abdominal mass; abdominal mass
5: Systemically unwell; feeling generally unwell
6: Recent bacterial infection; recent UTI
6: Recent spinal surgery
6: Previous tuberculosis; TB
6: Widespread neurological symptoms

@a-stroke-sign | Name a symptom or sign of stroke | signs
1: Facial droop; face drooping; drooping face; facial weakness
1: Arm weakness; weak arm
1: Slurred speech; dysarthria
2: Difficulty finding words; dysphasia; aphasia; speech problems
2: One-sided weakness; hemiparesis; hemiplegia
2: Leg weakness
2: Numbness on one side; one-sided numbness; hemisensory loss; numbness
2: Sudden loss of vision; vision loss; visual loss
3: Confusion
3: Dizziness; vertigo
3: Sudden severe headache; headache
3: Difficulty swallowing; dysphagia
3: Loss of balance; unsteadiness; ataxia; clumsiness; incoordination
3: Reduced consciousness; loss of consciousness; drowsiness
3: Double vision; diplopia
3: Vomiting; nausea
4: Homonymous hemianopia; hemianopia; visual field loss
4: Neglect; hemineglect; visual neglect; inattention
4: Nystagmus
4: Extensor plantar; upgoing plantar; Babinski sign
5: Brisk reflexes; hyperreflexia
5: Gaze palsy; eye deviation; conjugate gaze deviation
5: Dysdiadochokinesia
5: Apraxia
5: Seizure
5: Urinary incontinence
6: Horner's syndrome
6: Agnosia
6: Crossed sensory loss
6: Hoarse voice; dysphonia
6: Locked-in syndrome

@a-diabetes-sign | Name a symptom or sign of diabetes | signs
1: Thirst; excessive thirst; feeling thirsty; polydipsia
1: Passing lots of urine; frequent urination; peeing a lot; polyuria
1: Tiredness; fatigue; lethargy
2: Weight loss
2: Blurred vision
2: Recurrent infections; frequent infections
2: Thrush; genital thrush; candidiasis; yeast infection
2: Slow-healing wounds; poor wound healing; cuts that heal slowly
3: Hunger; increased appetite; polyphagia
3: Nocturia; passing urine at night
3: Bedwetting; enuresis
3: Dry mouth
3: Tingling in the feet; numbness in the feet; pins and needles; peripheral neuropathy
4: Genital itching; itching around the genitals; pruritus vulvae
4: Fruity breath; pear drops breath; ketones on breath
4: Vomiting
4: Foot ulcer; diabetic foot ulcer
4: Erectile dysfunction
4: Glucose in urine; glycosuria
5: Acanthosis nigricans
5: Abdominal pain
5: Deep rapid breathing; Kussmaul breathing
5: Confusion
5: Balanitis
5: Boils; skin infections
5: Diabetic retinopathy; retinopathy
6: Necrobiosis lipoidica
6: Diabetic dermopathy; shin spots
6: Gum disease; periodontitis
6: Charcot foot

@a-sepsis-sign | Name a symptom or sign of sepsis | signs
1: Fever; high temperature; pyrexia
1: Fast heart rate; tachycardia; racing heart
1: Low blood pressure; hypotension
2: Fast breathing; tachypnoea; tachypnea; breathlessness
2: Confusion; new confusion; altered mental state; slurred speech
2: Mottled skin; mottling; blotchy skin
2: Low temperature; hypothermia
2: Not passing urine; reduced urine output; oliguria; anuria
2: Shivering; rigors; chills
3: Raised lactate; high lactate; lactate
3: Low oxygen saturation; low sats; hypoxia
3: Cold hands and feet; cold peripheries
3: Prolonged capillary refill; slow capillary refill
3: Non-blanching rash; rash that does not fade; petechiae
3: Drowsiness; reduced consciousness; lethargy
3: Raised white cell count; high white cells; leucocytosis
4: Blue lips; blue skin; cyanosis
4: Pale skin; pallor; ashen skin
4: Raised CRP; high CRP
4: Acute kidney injury; AKI; raised creatinine
4: High NEWS2 score; raised NEWS2
4: Severe muscle pain; extreme pain
5: Sense of impending doom; feeling you are going to die
5: Low white cell count; leucopenia; neutropenia
5: Low platelets; thrombocytopenia
5: High blood sugar; hyperglycaemia
5: Warm flushed skin; flushed skin; bounding pulse
5: Poor feeding
5: Grunting
6: Weak high-pitched cry
6: Nasal flaring
6: Raised bilirubin; jaundice
6: Abnormal clotting; raised INR; DIC
6: Raised procalcitonin; procalcitonin
6: Metabolic acidosis; acidosis; low pH

@a-hf-sign | Name a symptom or sign of heart failure | signs
1: Breathlessness; shortness of breath; dyspnoea; dyspnea
1: Swollen ankles; ankle swelling; ankle oedema; peripheral oedema; leg swelling
1: Tiredness; fatigue
2: Orthopnoea; orthopnea; breathless lying flat
2: Paroxysmal nocturnal dyspnoea; PND; waking breathless at night
2: Crackles; crepitations; bibasal crackles
2: Raised JVP; raised jugular venous pressure; distended neck veins
2: Reduced exercise tolerance; exercise intolerance
3: Cough; nocturnal cough
3: Weight gain
3: Fast heart rate; tachycardia
3: Wheeze; cardiac asthma
4: Pink frothy sputum
4: Third heart sound; S3; gallop rhythm
4: Displaced apex beat
4: Pleural effusion
4: Enlarged liver; hepatomegaly
4: Ascites
4: Sacral oedema
4: Palpitations
5: Cold peripheries; cold hands and feet
5: Cyanosis
5: Nocturia
5: Loss of appetite; anorexia
5: Cardiac cachexia; muscle wasting
5: Low blood pressure; hypotension
5: Cardiomegaly; enlarged heart
6: Pulsus alternans
6: Cheyne-Stokes breathing; Cheyne-Stokes respiration
6: Hepatojugular reflux; abdominojugular reflux
6: Bendopnoea; bendopnea
6: Kerley B lines
6: Confusion

@a-eponymous-sign | Name an eponymous clinical sign (named after a person) | signs
1: Babinski sign; Babinski's sign; Babinski reflex
1: Murphy's sign; Murphy sign
1: Kernig's sign; Kernig sign
2: Brudzinski's sign; Brudzinski sign
2: Trousseau's sign; Trousseau sign
2: Chvostek's sign; Chvostek sign
2: Rovsing's sign; Rovsing sign
2: Cullen's sign; Cullen sign
2: Grey Turner's sign; Grey Turner sign
2: Romberg's sign; Romberg sign
3: Kussmaul breathing; Kussmaul respiration; Kussmaul's breathing
3: Cheyne-Stokes breathing; Cheyne-Stokes respiration
3: Battle's sign; Battle sign
3: Homans' sign; Homan's sign; Homans sign
3: Tinel's sign; Tinel sign
3: Kayser-Fleischer rings; Kayser-Fleischer ring
3: Janeway lesions
3: Osler's nodes; Osler nodes
3: Roth spots
3: McBurney's sign; McBurney's point tenderness
4: Troisier's sign; Virchow's node
4: Lhermitte's sign; Lhermitte sign
4: Corrigan's sign; Corrigan's pulse
4: Courvoisier's sign; Courvoisier's law
4: Gowers' sign; Gower's sign; Gowers sign
4: Nikolsky's sign; Nikolsky sign
4: Kussmaul's sign
5: Hoffmann's sign; Hoffmann sign
5: Argyll Robertson pupil
5: Marcus Gunn pupil
5: De Musset's sign; Musset's sign
5: Quincke's sign
5: Koebner phenomenon; Köbner phenomenon
5: Blumberg's sign
5: Kehr's sign
5: Hutchinson's sign
6: Auspitz sign
6: Darier's sign
6: Carnett's sign
6: Stemmer's sign

@a-eponymous-exam-test | Name an eponymous test or manoeuvre used in clinical examination | signs
1: Romberg's test; Romberg test
1: Phalen's test; Phalen test; Phalen's manoeuvre
1: Valsalva manoeuvre; Valsalva maneuver; Valsalva
1: Rinne's test; Rinne test
2: Weber's test; Weber test
2: Trendelenburg test; Trendelenburg sign; Trendelenburg's sign
2: Thomas test; Thomas's test
2: McMurray's test; McMurray test
2: Lachman test; Lachman's test
2: Ortolani test; Ortolani manoeuvre
2: Barlow test; Barlow manoeuvre
2: Snellen chart; Snellen test
2: Tinel's test; Tinel test
3: Simmonds' test; Simmonds test; Thompson test; calf squeeze test
3: Finkelstein's test; Finkelstein test
3: Dix-Hallpike manoeuvre; Dix-Hallpike test; Hallpike test
3: Schober's test; Schober test
3: Allen's test; Allen test
3: Buerger's test; Buerger test
3: Lasègue's sign; Lasegue's sign; Lasègue's test; straight leg raise test
3: Froment's sign; Froment's test
3: Ishihara test; Ishihara plates
3: Hawkins-Kennedy test; Hawkins test
4: Neer's test; Neer test
4: Apley's test; Apley grind test; Apley scratch test
4: Galeazzi test; Galeazzi sign
4: Schirmer's test; Schirmer test
4: Mallampati score; Mallampati classification
5: Patrick's test; FABER test
5: Speed's test
5: Yergason's test
5: Spurling's test
5: Hoover's sign
5: Jobe's test; empty can test
6: Gaenslen's test
6: Unterberger test; Fukuda stepping test
6: Waddell's signs
6: Perthes test
6: Adson's test
6: Durkan's test

@a-rash-cause | Name a condition that causes a rash | signs
1: Chickenpox; chicken pox; varicella
1: Measles
1: Eczema; atopic eczema; atopic dermatitis
2: Meningococcal septicaemia; meningococcal disease; meningitis
2: Psoriasis
2: Scarlet fever; scarlatina
2: Urticaria; hives
2: Shingles; herpes zoster
2: Hand, foot and mouth disease; hand foot and mouth; HFMD
2: Rubella; German measles
3: Impetigo
3: Slapped cheek syndrome; fifth disease; parvovirus B19; erythema infectiosum
3: Roseola; roseola infantum; sixth disease
3: Lupus; systemic lupus erythematosus; SLE
3: Lyme disease; erythema migrans
3: Contact dermatitis
3: Scabies
3: Ringworm; tinea corporis; tinea
3: Kawasaki disease
3: Nappy rash; napkin dermatitis; diaper rash
3: Heat rash; prickly heat; miliaria
4: Drug eruption; drug rash; drug reaction
4: Syphilis; secondary syphilis
4: Henoch-Schönlein purpura; Henoch-Schonlein purpura; HSP; IgA vasculitis
4: Pityriasis rosea
4: Seborrhoeic dermatitis; seborrheic dermatitis
4: Stevens-Johnson syndrome; SJS
4: Rosacea
4: Mpox; monkeypox
5: Dermatomyositis
5: Erythema multiforme
5: Glandular fever; infectious mononucleosis
5: Dengue
5: Dermatitis herpetiformis
5: Lichen planus
5: Toxic shock syndrome
5: Immune thrombocytopenia; ITP
6: Typhoid; enteric fever
6: Rheumatic fever
6: Adult-onset Still's disease; Still's disease

@a-hypothyroid-sign | Name a symptom or sign of hypothyroidism | signs
1: Tiredness; fatigue; lethargy
1: Weight gain
1: Feeling cold; cold intolerance
2: Constipation
2: Dry skin
2: Hair loss; thinning hair
2: Depression; low mood
2: Slow heart rate; bradycardia
3: Goitre; goiter; swollen neck; neck swelling
3: Heavy periods; menorrhagia
3: Puffy face; facial puffiness; periorbital oedema
3: Hoarse voice; hoarseness; deep voice
3: Brain fog; poor memory; slowed thinking; poor concentration
3: Muscle aches; muscle cramps; myalgia
4: Slow-relaxing reflexes; delayed relaxation of reflexes
4: Carpal tunnel syndrome
4: Brittle nails
4: Coarse hair; dry hair
4: Slow speech
4: Loss of appetite; reduced appetite
5: Loss of the outer third of the eyebrows; thinning eyebrows; Queen Anne's sign; Hertoghe's sign
5: Infertility; reduced fertility
5: Reduced libido; low sex drive
5: Anaemia
5: Non-pitting oedema; myxoedema
5: Poor growth; short stature
6: High cholesterol; hypercholesterolaemia
6: Low sodium; hyponatraemia
6: Pericardial effusion
6: Galactorrhoea
6: Enlarged tongue; macroglossia
6: Hypothermia
6: Ataxia

@a-anxiety-symptom | Name a symptom of anxiety | signs
1: Racing heart; palpitations; fast heartbeat; pounding heart
1: Sweating
1: Excessive worry; worry; worrying
2: Shaking; trembling; tremor
2: Shortness of breath; breathlessness
2: Panic attacks; panic attack
2: Restlessness; feeling on edge
2: Difficulty sleeping; insomnia; trouble sleeping
2: Chest tightness; chest pain
2: Nausea; feeling sick; butterflies in the stomach
3: Dizziness; light-headedness; feeling faint
3: Dry mouth
3: Irritability
3: Poor concentration; difficulty concentrating
3: Muscle tension
3: Tiredness; fatigue
3: Headache
3: Hyperventilation; overbreathing
4: Avoidance; avoiding situations
4: Diarrhoea; diarrhea; needing the toilet
4: Pins and needles; tingling; paraesthesia
4: Sense of impending doom; fear of dying
5: Lump in the throat; choking sensation; globus
5: Hot flushes; chills
5: Derealisation; derealization
5: Depersonalisation; depersonalization
5: Frequent urination; needing to pass urine often
5: Fear of losing control; fear of going mad
5: Loss of appetite
6: Reassurance seeking
6: Exaggerated startle response; easily startled
6: Mind going blank
6: Hypervigilance
6: Teeth grinding; bruxism
6: Dilated pupils

@a-weight-loss-cause | Name a cause of unintentional weight loss | signs
1: Cancer; malignancy
1: Overactive thyroid; hyperthyroidism; thyrotoxicosis; Graves' disease
1: Diabetes; type 1 diabetes; uncontrolled diabetes
2: Depression
2: Anorexia nervosa; anorexia; eating disorder
2: Tuberculosis; TB
2: HIV
2: Coeliac disease; celiac disease
2: Crohn's disease; Crohn's
3: Ulcerative colitis; UC
3: Lung cancer
3: Bowel cancer; colorectal cancer
3: Stomach cancer; gastric cancer
3: Pancreatic cancer
3: Lymphoma
3: COPD
3: Alcohol misuse; alcoholism; alcohol dependence
3: Dementia
4: Oesophageal cancer; esophageal cancer
4: Leukaemia; leukemia
4: Heart failure; cardiac cachexia
4: Drug misuse; substance misuse; stimulant use
4: Liver cirrhosis; cirrhosis
4: Addison's disease; adrenal insufficiency
4: Chronic pancreatitis
4: Anxiety
5: Chronic kidney disease; CKD
5: Dental problems; ill-fitting dentures; poor dentition
5: Swallowing problems; dysphagia
5: Parkinson's disease
5: Rheumatoid arthritis
5: Poverty; food insecurity
5: Cystic fibrosis
5: Myeloma; multiple myeloma
6: Phaeochromocytoma; pheochromocytoma
6: Infective endocarditis; endocarditis
6: Chronic mesenteric ischaemia; mesenteric angina
6: Giant cell arteritis; GCA
6: Sarcoidosis
6: Intestinal worms; tapeworm; intestinal parasites

@a-blood-test | Name a blood test | tests
1: Full blood count; FBC; complete blood count; CBC; blood count
1: Blood glucose; glucose; blood sugar
1: Cholesterol; lipid profile; lipids
2: Urea and electrolytes; U&E; U&Es; kidney function; renal function; eGFR
2: Liver function tests; liver function test; LFT; LFTs
2: C-reactive protein; CRP
2: HbA1c; glycated haemoglobin; A1c
2: Thyroid function tests; thyroid function test; TFT; TFTs; TSH
2: Troponin
2: Blood cultures; blood culture
3: D-dimer
3: Group and save; G&S; blood group; blood typing
3: Cross-match; crossmatch
3: Clotting screen; coagulation screen; clotting
3: INR; international normalised ratio; prothrombin time; PT
3: Arterial blood gas; ABG; blood gas
3: ESR; erythrocyte sedimentation rate
3: Ferritin
3: Vitamin B12; B12
3: Folate; folic acid
3: Vitamin D
3: PSA; prostate-specific antigen
3: HIV test; HIV
3: Amylase
3: BNP; NT-proBNP; brain natriuretic peptide
3: Lactate
4: Iron studies; serum iron; transferrin saturation
4: Calcium; bone profile
4: Magnesium
4: Creatine kinase; CK
4: Urate; uric acid
4: Blood ketones; ketones; beta-hydroxybutyrate
4: Blood film; blood smear
4: Rheumatoid factor; RF
5: Paracetamol level; paracetamol concentration
5: Cortisol
5: Reticulocyte count; reticulocytes
5: Coeliac serology; anti-tTG; tissue transglutaminase antibody
6: Ammonia
6: Haptoglobin

@a-tumour-marker | Name a tumour marker | tests
1: PSA; prostate-specific antigen
1: CA-125; CA125; CA 125; cancer antigen 125
1: CEA; carcinoembryonic antigen
2: AFP; alpha-fetoprotein; alpha fetoprotein
2: CA 19-9; CA19-9
2: hCG; beta-hCG; human chorionic gonadotrophin; human chorionic gonadotropin
2: HER2; HER-2; HER2/neu
3: CA 15-3; CA15-3
3: LDH; lactate dehydrogenase
3: Calcitonin
3: Thyroglobulin
3: Paraprotein; M protein; monoclonal protein
3: Bence Jones protein; urinary light chains
3: Oestrogen receptor; estrogen receptor; ER
4: Beta-2 microglobulin; B2M
4: Chromogranin A; CgA
4: Metanephrines; plasma metanephrines; urinary metanephrines
4: 5-HIAA; 5-hydroxyindoleacetic acid
4: Serum free light chains; free light chains
4: Circulating tumour DNA; circulating tumor DNA; ctDNA
5: Neuron-specific enolase; NSE
5: S100; S100B
5: Inhibin
5: HE4; human epididymis protein 4
5: Gastrin
5: Vanillylmandelic acid; VMA
6: CA 72-4; CA72-4
6: SCC antigen; squamous cell carcinoma antigen
6: CYFRA 21-1
6: Placental alkaline phosphatase; PLAP
6: PIVKA-II; des-gamma-carboxy prothrombin; DCP
6: ProGRP; pro-gastrin-releasing peptide

@a-abcde | Name something checked in an ABCDE assessment | tests
1: Airway; airway patency
1: Breathing
1: Circulation
2: Disability
2: Exposure
2: Respiratory rate; breathing rate; RR
2: Oxygen saturation; sats; SpO2; pulse oximetry
2: Heart rate; pulse; HR
2: Blood pressure; BP
2: Temperature
3: Blood glucose; capillary blood glucose; BM; blood sugar
3: Capillary refill time; capillary refill; cap refill; CRT
3: AVPU; ACVPU
3: Glasgow Coma Scale; GCS
3: Pupils; pupil size; pupil reaction
3: Breath sounds; chest auscultation; auscultation of the chest
3: Urine output; fluid balance
3: Colour; skin colour; cyanosis; pallor
3: Signs of airway obstruction; stridor; noisy breathing; gurgling; snoring
4: Heart sounds
4: Chest expansion
4: Tracheal position; trachea
4: Percussion note; chest percussion
4: Work of breathing; accessory muscle use; recession
4: Jugular venous pressure; JVP
4: Peripheral temperature; warmth of hands and feet; cold peripheries
4: ECG; cardiac monitoring; heart rhythm
4: Arterial blood gas; ABG
4: Bleeding; signs of bleeding; blood loss
4: Rash
5: Abdominal examination; abdomen
5: Calves; calf swelling
5: Pain
5: Wounds; injuries
5: Seizure activity; fitting
5: Ability to talk; talking; speech
5: Pulse volume; pulse character; peripheral pulses
6: Drug chart; medications
6: Mucous membranes; hydration
6: Posture; limb movements; lateralising signs

@a-fbc-ue-lft | Name something measured in a full blood count, U&E or liver function tests | tests
1: Haemoglobin; hemoglobin; Hb; Hgb
1: White cell count; white blood cells; white count; WCC; WBC
1: Platelets; platelet count; PLT
1: Sodium; Na
2: Potassium; K
2: Creatinine
2: Urea
2: Bilirubin
2: Neutrophils; neutrophil count
2: Red cell count; red blood cell count; red blood cells; RBC
3: Mean cell volume; mean corpuscular volume; MCV
3: Lymphocytes; lymphocyte count
3: eGFR; estimated glomerular filtration rate; GFR
3: ALT; alanine aminotransferase; alanine transaminase
3: Albumin
3: ALP; alkaline phosphatase
3: Haematocrit; hematocrit; packed cell volume; Hct; PCV
4: Eosinophils
4: Monocytes
4: AST; aspartate aminotransferase; aspartate transaminase
4: GGT; gamma-GT; gamma-glutamyl transferase
4: Mean cell haemoglobin; MCH
5: Basophils
5: Mean cell haemoglobin concentration; MCHC
5: Total protein
6: Red cell distribution width; RDW

@a-urine-test | Name something tested for in a urine sample | tests
1: Glucose; sugar; glycosuria
1: Protein; proteinuria
1: Blood; haematuria; hematuria
1: Pregnancy hormone; pregnancy; pregnancy test; hCG
2: Leucocytes; leukocytes; white blood cells; white cells
2: Nitrites
2: Ketones
2: Bacteria; urine culture; infection; MSU; MC&S
2: Drugs; drug screen; urine drug screen
3: pH; acidity
3: Specific gravity
3: Bilirubin
3: Urobilinogen
3: Albumin:creatinine ratio; albumin creatinine ratio; ACR; microalbuminuria
3: Chlamydia
3: Gonorrhoea; gonorrhea
3: Bence Jones protein; light chains
4: Protein:creatinine ratio; protein creatinine ratio; PCR
4: Legionella antigen; Legionella
4: Pneumococcal antigen
4: Osmolality; urine osmolality
4: Sodium; urine sodium
4: Metanephrines; catecholamines
4: Cortisol; urinary free cortisol
4: Casts; red cell casts
4: Crystals
4: Cancer cells; urine cytology; cytology
5: 5-HIAA; 5-hydroxyindoleacetic acid
5: Porphobilinogen; porphyrins
5: Myoglobin
5: Creatinine
5: Cotinine; nicotine
5: Alcohol; ethyl glucuronide
6: Calcium; urinary calcium
6: Copper; urinary copper
6: Schistosoma eggs; schistosomiasis
6: Cytomegalovirus; CMV
6: Tuberculosis; TB; early morning urine
6: Oxalate

@a-biopsy | Name a type of biopsy | tests
1: Core needle biopsy; core biopsy; needle biopsy
1: Skin biopsy
1: Bone marrow biopsy; bone marrow aspirate; bone marrow trephine
2: Fine-needle aspiration; fine needle aspiration; FNA; FNAC
2: Excision biopsy; excisional biopsy
2: Punch biopsy
2: Liver biopsy
2: Endoscopic biopsy
2: Incision biopsy; incisional biopsy
3: Kidney biopsy; renal biopsy
3: Shave biopsy
3: Sentinel lymph node biopsy; sentinel node biopsy; SLNB
3: Lymph node biopsy
3: Prostate biopsy; transperineal biopsy; TRUS biopsy
3: Breast biopsy
3: Lung biopsy
3: Cervical biopsy; colposcopic biopsy
3: Endometrial biopsy; pipelle biopsy
3: Image-guided biopsy; ultrasound-guided biopsy; CT-guided biopsy
4: Temporal artery biopsy
4: Muscle biopsy
4: Liquid biopsy
4: Duodenal biopsy; small bowel biopsy
4: Cone biopsy
4: Surgical biopsy; open biopsy
4: Bone biopsy
5: Brain biopsy; stereotactic biopsy
5: Transbronchial biopsy
5: EBUS-TBNA; endobronchial ultrasound biopsy; EBUS
5: Pleural biopsy
5: Chorionic villus sampling; placental biopsy; CVS
5: Vacuum-assisted biopsy
6: Endomyocardial biopsy
6: Rectal suction biopsy
6: Nerve biopsy; sural nerve biopsy
6: Lip biopsy; minor salivary gland biopsy
6: Testicular biopsy
6: Synovial biopsy
6: Embryo biopsy

@a-ecg-feature | Name a feature or abnormality seen on an ECG | tests
1: P wave
1: QRS complex; QRS
1: T wave
1: ST elevation; ST segment elevation
2: ST depression; ST segment depression
2: PR interval
2: QT interval; QTc; prolonged QT; long QT
2: Atrial fibrillation; AF; irregularly irregular rhythm
2: Sinus tachycardia
2: T wave inversion; inverted T waves
2: Q waves; pathological Q waves
3: Sinus bradycardia
3: U wave
3: Left bundle branch block; LBBB
3: Right bundle branch block; RBBB
3: First-degree heart block; first-degree AV block
3: Complete heart block; third-degree heart block
3: Ventricular tachycardia; VT
3: Ventricular fibrillation; VF
3: Asystole
4: Atrial flutter; flutter waves; sawtooth flutter waves
4: Tall tented T waves; peaked T waves
4: Delta wave
4: Left axis deviation
4: Right axis deviation
4: Left ventricular hypertrophy; LVH
4: Ventricular ectopics; ectopic beats; extrasystoles; premature ventricular contractions
4: Mobitz type 2; Mobitz II
4: Wenckebach; Mobitz type 1; Mobitz I
5: J wave; Osborn wave
5: Torsades de pointes
5: P mitrale; bifid P wave
5: P pulmonale; peaked P wave
5: Brugada pattern
5: S1Q3T3
5: Pacing spikes
6: Epsilon wave
6: Electrical alternans
6: Wellens' syndrome; Wellens sign
6: De Winter T waves

@a-imaging | Name a type of medical imaging | tests
1: X-ray; radiograph; plain film; plain X-ray
1: CT scan; CT; computed tomography; CAT scan
1: MRI scan; MRI; magnetic resonance imaging
1: Ultrasound; ultrasound scan; sonography; USS
2: PET scan; PET; PET-CT; positron emission tomography
2: Echocardiogram; echocardiography; echo
2: Mammogram; mammography
2: Angiography; angiogram
2: Fluoroscopy
2: DEXA scan; DEXA; DXA; bone densitometry
3: Doppler ultrasound; Doppler
3: CT pulmonary angiogram; CTPA
3: Bone scan; isotope bone scan; bone scintigraphy
3: Barium swallow
3: CT angiogram; CT angiography; CTA
3: Nuclear medicine scan; isotope scan; scintigraphy; gamma camera
4: Barium enema
4: MRCP; magnetic resonance cholangiopancreatography
4: ERCP
4: V/Q scan; VQ scan; ventilation-perfusion scan
4: Transoesophageal echocardiogram; transesophageal echo; TOE
4: CT colonography; virtual colonoscopy
4: Orthopantomogram; OPG; dental X-ray
4: Cardiac MRI; cardiac magnetic resonance; CMR
5: SPECT; single-photon emission computed tomography
5: Functional MRI; fMRI
5: Optical coherence tomography; OCT
5: Retinal photography; fundus photography
5: Intravenous urogram; IVU
5: DaTscan
5: MR angiography; magnetic resonance angiography; MRA
5: Hysterosalpingogram; HSG
5: Venogram; venography
5: Myocardial perfusion scan; thallium scan
6: Micturating cystourethrogram; MCUG
6: Digital breast tomosynthesis; tomosynthesis
6: Cone beam CT; CBCT
6: Contrast-enhanced ultrasound; CEUS
6: MUGA scan; multigated acquisition scan
6: Sialogram; sialography

@a-score | Name a clinical scoring system used in UK medicine | tests
1: Glasgow Coma Scale; GCS
1: NEWS2; National Early Warning Score; NEWS
1: Apgar score; Apgar
2: CURB-65; CURB65; CRB-65
2: Wells score; Wells criteria
2: CHA2DS2-VASc; CHA2DS2VASc; CHADS-VASc
2: QRISK3; QRISK
3: ORBIT score; ORBIT
3: HAS-BLED; HASBLED
3: Glasgow-Blatchford score; Blatchford score
3: Rockall score
3: Child-Pugh score; Child-Pugh
3: Centor criteria; Centor score
3: FeverPAIN score; FeverPAIN
3: PHQ-9
3: GAD-7
3: AUDIT; AUDIT-C
3: Clinical Frailty Scale; Rockwood frailty scale; CFS
3: Bishop score
3: MUST; Malnutrition Universal Screening Tool
4: MELD score; MELD
4: Waterlow score
4: Gleason score
4: Modified Glasgow score; Glasgow-Imrie score; Imrie score
4: NIHSS; National Institutes of Health Stroke Scale
4: PEWS; Paediatric Early Warning Score
4: ASA grade; ASA physical status
4: Abbreviated Mental Test Score; AMTS; AMT
4: FRAX
5: Nottingham Prognostic Index; NPI
5: Edinburgh Postnatal Depression Scale; EPDS
5: 4AT
5: Epworth Sleepiness Scale
5: STOP-BANG
5: Barthel index
5: DAS28; Disease Activity Score
5: CIWA-Ar; CIWA
5: Modified Rankin Scale; mRS
6: SOFA score; SOFA; qSOFA
6: APACHE II; APACHE

@a-lung-function | Name a lung function or breathing test | tests
1: Spirometry
1: Peak flow; peak expiratory flow rate; peak flow meter; PEFR; PEF
2: FEV1; forced expiratory volume in one second
2: FVC; forced vital capacity
2: FEV1/FVC ratio; FEV1:FVC; Tiffeneau index
2: Arterial blood gas; ABG; blood gas
2: Pulse oximetry; oxygen saturation; SpO2
3: FeNO; fractional exhaled nitric oxide; exhaled nitric oxide
3: Bronchodilator reversibility test; reversibility testing; reversibility
3: Transfer factor; gas transfer; diffusing capacity; TLCO; DLCO
3: Body plethysmography; body box
3: Total lung capacity; TLC
3: Residual volume; RV
3: Vital capacity; slow vital capacity; VC
3: Six-minute walk test; 6-minute walk test; 6MWT
3: Methacholine challenge test; methacholine challenge
4: Flow-volume loop
4: Sleep study; polysomnography
4: Overnight oximetry
4: Shuttle walk test; incremental shuttle walk test
4: Cardiopulmonary exercise test; CPET; CPEX
4: Exercise challenge test
4: Functional residual capacity; FRC
4: Tidal volume
5: Mannitol challenge test; mannitol challenge
5: Capnography; end-tidal CO2; ETCO2
5: Helium dilution
5: KCO; transfer coefficient
5: Hypoxic challenge test; fitness to fly test
6: Nitrogen washout; multiple breath washout; lung clearance index
6: Maximal inspiratory pressure; MIP; mouth pressures
6: Sniff nasal inspiratory pressure; SNIP
6: Impulse oscillometry; oscillometry; forced oscillation technique
6: FEF25-75; mid-expiratory flow
6: Histamine challenge test; histamine challenge

@a-screening | Name a condition screened for in a UK national screening programme | tests
1: Breast cancer
1: Bowel cancer; colorectal cancer
1: Cervical cancer; HPV; human papillomavirus
2: Abdominal aortic aneurysm; AAA; triple A
2: Diabetic eye disease; diabetic retinopathy
2: Lung cancer
2: Down's syndrome; Down syndrome; trisomy 21
2: Sickle cell disease; sickle cell
2: Cystic fibrosis; CF
2: Hearing loss; deafness; permanent hearing loss
3: Phenylketonuria; PKU
3: Congenital hypothyroidism
3: Thalassaemia; thalassemia
3: Developmental dysplasia of the hip; hip dysplasia; clicky hips; DDH
3: Edwards' syndrome; Edwards syndrome; trisomy 18
3: Patau's syndrome; Patau syndrome; trisomy 13
3: HIV
3: Hepatitis B; hep B
3: Syphilis
3: Congenital heart disease; heart defects
3: Spina bifida; open spina bifida; neural tube defect
4: Undescended testes; undescended testicles; cryptorchidism
4: Congenital cataracts; cataract; eye abnormalities
4: MCADD; medium-chain acyl-CoA dehydrogenase deficiency
4: Anencephaly
4: Cleft lip
4: Gastroschisis
4: Exomphalos; omphalocele
4: Reduced vision in children; amblyopia; lazy eye
4: Chlamydia
5: Maple syrup urine disease; MSUD
5: Homocystinuria; HCU
5: Isovaleric acidaemia; isovaleric acidemia; IVA
5: Glutaric aciduria type 1; glutaric acidaemia type 1; GA1
5: Congenital diaphragmatic hernia; diaphragmatic hernia; CDH
6: Bilateral renal agenesis
6: Lethal skeletal dysplasia

@a-autoantibody | Name an autoantibody used in diagnosis | tests
1: Rheumatoid factor; RF
1: Antinuclear antibody; antinuclear antibodies; ANA
1: Anti-CCP; anti-cyclic citrullinated peptide; ACPA
2: Anti-dsDNA; anti-double-stranded DNA; dsDNA
2: Anti-tTG; anti-tissue transglutaminase; tissue transglutaminase antibody; tTG
2: Anti-TPO; anti-thyroid peroxidase; thyroid peroxidase antibodies; TPO antibodies
2: ANCA; antineutrophil cytoplasmic antibody
2: Acetylcholine receptor antibody; anti-AChR; AChR antibody
2: Anti-GAD; GAD antibodies; GAD65
3: TSH receptor antibody; thyroid-stimulating immunoglobulin; TRAb; TSI
3: Anti-endomysial antibody; endomysial antibody; EMA
3: Anti-mitochondrial antibody; AMA
3: Anti-smooth muscle antibody; ASMA
3: Intrinsic factor antibody; anti-intrinsic factor
3: Gastric parietal cell antibody; anti-parietal cell
3: Anti-Ro; anti-SSA
3: Anti-La; anti-SSB
3: Anti-Sm; anti-Smith
3: Anti-GBM; anti-glomerular basement membrane
4: Anticardiolipin antibody; anticardiolipin; aCL
4: Lupus anticoagulant
4: Anti-centromere antibody; anti-centromere
4: Anti-Scl-70; anti-topoisomerase I
4: Anti-histone antibody; anti-histone
4: Anti-thyroglobulin antibody; thyroglobulin antibodies
4: c-ANCA; PR3-ANCA; anti-PR3; anti-proteinase 3
4: p-ANCA; MPO-ANCA; anti-MPO; anti-myeloperoxidase
5: Anti-Jo-1; Jo-1
5: Anti-MuSK; MuSK antibody
5: Anti-aquaporin-4; AQP4 antibody; NMO-IgG
5: Anti-NMDA receptor antibody; NMDA receptor antibody; anti-NMDA
5: Anti-PLA2R; phospholipase A2 receptor antibody
5: Anti-desmoglein; desmoglein antibodies
5: Anti-LKM1; anti-liver kidney microsomal
5: Anti-VGCC; voltage-gated calcium channel antibody
5: Anti-U1 RNP; anti-RNP
6: Anti-GQ1b
6: Anti-Hu; ANNA-1
6: Anti-MOG; MOG antibody
6: Anti-beta-2 glycoprotein I; anti-beta2GPI

@a-heart-test | Name a test used to investigate the heart | tests
1: ECG; electrocardiogram; EKG
1: Echocardiogram; echo
1: Troponin
2: Chest X-ray; CXR
2: Blood pressure; BP
2: 24-hour ECG; Holter monitor; ambulatory ECG; 24-hour tape
2: Exercise tolerance test; exercise ECG; treadmill test; stress test; ETT
2: Coronary angiogram; coronary angiography; angiogram; cardiac catheterisation
3: CT coronary angiography; CT coronary angiogram; CTCA
3: BNP; NT-proBNP; brain natriuretic peptide; natriuretic peptide
3: Cardiac MRI; cardiac magnetic resonance; CMR
3: Ambulatory blood pressure monitoring; 24-hour blood pressure; ABPM
3: Lipid profile; cholesterol
4: Transoesophageal echocardiogram; transesophageal echo; TOE; TEE
4: Stress echocardiogram; stress echo
4: Myocardial perfusion scan; nuclear stress test; thallium scan; SPECT
4: Event recorder; cardiac event monitor; patch monitor
4: Implantable loop recorder; loop recorder; ILR
4: Tilt-table test; tilt test
4: Blood cultures
5: Creatine kinase; CK; CK-MB
5: Electrophysiology study; EP study
5: Coronary artery calcium score; calcium score; CAC
5: Genetic testing
5: Bubble echo; bubble contrast echocardiogram
5: Right heart catheterisation
6: Fractional flow reserve; FFR
6: Intravascular ultrasound; IVUS
6: MUGA scan
6: Endomyocardial biopsy
6: Ajmaline challenge; flecainide challenge
6: Cardiac PET; PET scan

@a-infection-test | Name a test used to diagnose an infection | tests
1: Blood cultures; blood culture
1: Swab; throat swab; wound swab; nose swab
1: Urine culture; MSU; midstream urine
1: PCR; PCR test; polymerase chain reaction
2: Lateral flow test; lateral flow; rapid antigen test
2: Urine dipstick
2: Lumbar puncture; spinal tap; CSF analysis; LP
2: Sputum culture; sputum sample
2: Stool culture; stool sample; faecal culture
2: HIV test
3: Chest X-ray; CXR
3: Gram stain
3: Mantoux test; tuberculin skin test
3: Interferon-gamma release assay; IGRA; QuantiFERON; T-SPOT.TB
3: Malaria blood film; thick and thin blood films; thick and thin films
3: Serology; antibody test
3: Monospot test; monospot; Paul-Bunnell test
3: C. difficile toxin test; C diff toxin; Clostridioides difficile toxin
4: Rapid malaria antigen test; malaria RDT
4: Urinary Legionella antigen; Legionella antigen
4: Urea breath test; H. pylori breath test; C-13 breath test
4: H. pylori stool antigen test; stool antigen test
4: NAAT; nucleic acid amplification test
4: Skin scrapings; nail clippings; fungal scrapings
4: Rapid strep test; strep A test
4: High vaginal swab; HVS
5: Ziehl-Neelsen stain; ZN stain; acid-fast bacilli smear; AFB smear
5: Syphilis serology; RPR; VDRL; TPPA
5: Urinary pneumococcal antigen; pneumococcal antigen
5: Wood's lamp
5: Antistreptolysin O titre; ASO titre; ASOT
5: Viral load
5: Stool microscopy for ova, cysts and parasites; ova cysts and parasites; OCP
5: Bronchoalveolar lavage; BAL
5: Joint aspiration; arthrocentesis
6: Cryptococcal antigen; CrAg; India ink stain
6: Galactomannan
6: Beta-D-glucan
6: Dark-field microscopy; dark ground microscopy
6: Whole genome sequencing; WGS

@a-gut-test | Name a test used to investigate the digestive system or liver | tests
1: Colonoscopy
1: Endoscopy; gastroscopy; upper GI endoscopy; OGD
1: Faecal immunochemical test; FIT; FIT test
2: Liver function tests; LFTs; LFT
2: Abdominal ultrasound; ultrasound
2: CT abdomen; CT scan; CT
2: Faecal calprotectin; calprotectin
2: Flexible sigmoidoscopy; sigmoidoscopy; flexi sig
2: Coeliac serology; anti-tTG; tTG; tissue transglutaminase
3: H. pylori breath test; urea breath test
3: H. pylori stool antigen test; stool antigen
3: MRCP
3: ERCP
3: Capsule endoscopy; pill camera
3: CT colonography; virtual colonoscopy
3: Barium swallow
3: Abdominal X-ray; AXR
3: Stool culture; stool sample
3: Amylase
4: Endoscopic ultrasound; EUS
4: Lipase
4: Oesophageal manometry; esophageal manometry; manometry
4: 24-hour pH monitoring; pH study; oesophageal pH monitoring
4: Hydrogen breath test
4: Faecal elastase
4: FibroScan; transient elastography
4: Liver biopsy
4: Ascitic tap; diagnostic paracentesis; paracentesis
4: Proctoscopy
5: Gastric emptying study
5: Enhanced liver fibrosis test; ELF test
5: MR enterography; MRI small bowel
5: Anorectal manometry
5: Alpha-fetoprotein; AFP
5: CA 19-9; CA19-9
6: SeHCAT scan; SeHCAT
6: Defecating proctogram; defaecography
6: Colonic transit study
6: Double-balloon enteroscopy; enteroscopy

`);
