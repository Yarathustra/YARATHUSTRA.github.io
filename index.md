---
layout: home
title: Zhangrui Yang (杨章睿) | Tongji University
---

<div id="academic-profile">
  <div class="hero">
    <div class="wrap introduction">
      {% include skyline.svg %}
      <div class="identity">
        <h1><b lang="en">Zhangrui Yang</b> <span lang="zh-CN">杨章睿</span></h1>
        <p class="role" data-zh="同济大学本科生">Undergraduate Researcher at Tongji University</p>
        <p class="school"><span data-locale="en">Computer Science and Technology (<strong>Elite Program</strong>)</span><span data-locale="zh">计算机科学与技术（<strong>精英班</strong>）</span><br><a href="https://ghc.tongji.edu.cn/" data-zh="国豪书院">Guohao College</a></p>
        <div class="contact">
          <a href="mailto:jerry.zryang@hotmail.com" title="jerry.zryang@hotmail.com"><svg class="icon"><use href="#mail"/></svg><span data-zh="邮箱">Email</span></a>
          <a href="https://github.com/Yarathustra"><svg class="icon"><use href="#github"/></svg>GitHub</a>
          <a href="https://scholar.google.com/citations?user=1io0foEAAAAJ"><svg class="icon"><use href="#scholar"/></svg><span data-zh="谷歌学术">Google Scholar</span></a>
        </div>
      </div>
      <img class="portrait" src="{{ '/assets/images/profile.jpg' | relative_url }}" width="1064" height="1063" alt="Zhangrui Yang" data-zh-alt="杨章睿">
    </div>
  </div>

  <div class="wrap content">
    <section id="about">
      <h2 data-zh="个人简介">About</h2>
      <p><span data-locale="en">I’m interested in <strong>spatial intelligence</strong> and <strong>3D generative modeling</strong>. I want to build models that let us step into the scenes we imagine and explore them.</span><span data-locale="zh">我关注<strong>空间智能</strong>与<strong>三维生成建模</strong>。我希望借助生成模型，让人走进自己想象中的场景，自由探索。</span></p>
    </section>

    <section id="publications">
      <h2 data-zh="论文发表">Publications</h2>
      <article class="publication">
        <button type="button" class="teaser" data-dialog="figure" aria-label="Enlarge wheat segmentation results" data-zh-aria-label="放大麦穗分割结果图" aria-haspopup="dialog">
          <span class="sample">
            <img class="results" src="{{ '/assets/images/wheat-segmentation.webp' | relative_url }}" alt="Wheat image alongside the ground truth and model prediction" data-zh-alt="麦穗原图、人工标注与模型预测对比" width="2560" height="1600">
            <span class="enlarge"><svg class="icon"><use href="#zoom"/></svg></span>
          </span>
          <span class="sample-labels"><span data-zh="原图">Input</span><span data-zh="人工标注">Ground truth</span><span data-zh="模型预测">Prediction</span></span>
        </button>
        <div>
          <h3><a href="https://arxiv.org/abs/2512.11874" data-zh="面向鲁棒麦穗分割的两阶段混合训练与伪标签优化">Pseudo-Label Refinement for Robust Wheat Head Segmentation via Two-Stage Hybrid Training</a></h3>
          <p class="authors">Jiahao Jiang*, <strong lang="en">Zhangrui Yang*</strong>, Xuanhan Wang, Jingkuan Song</p>
          <p class="venue"><a href="https://cvppa2025.github.io/programme/#competition-session"><em data-zh="ICCV 2025 · CVPPA 研讨会">CVPPA Workshop, ICCV 2025</em></a> <span data-zh="（扩展摘要）">(Extended Abstract)</span></p>
          <p class="finding"><span data-locale="en">We trained on pseudo-labels and fine-tuned on 99 annotated images, achieving <strong>70.99% mIoU</strong> on the GWFSS test set.</span><span data-locale="zh">我们先用伪标签训练模型，再用 99 张人工标注图像微调，GWFSS 测试集上的 mIoU 达到 <strong>70.99%</strong>。</span></p>
          <div class="resources">
            <a href="https://arxiv.org/pdf/2512.11874"><svg class="icon"><use href="#pdf"/></svg>PDF</a>
            <a href="https://arxiv.org/abs/2512.11874"><svg class="icon"><use href="#external"/></svg>arXiv</a>
            <button type="button" data-dialog="citation" aria-haspopup="dialog"><svg class="icon"><use href="#quote"/></svg>BibTeX</button>
            <small data-zh="* 共同第一作者">* Equal contribution</small>
          </div>
        </div>
      </article>
    </section>

    <section id="research">
      <h2 data-zh="科研经历">Research Experience</h2>
      <div class="exp-card">
        <div class="card-heading">
          <strong>BF-Attack</strong>
          <span class="meta" data-zh="2025 年 9 月至 2026 年 4 月">Sep 2025 – Apr 2026</span>
        </div>
        <div class="card-body">
          <strong data-zh="项目负责人兼开源维护者">Project Lead &amp; Open-Source Maintainer</strong>
          <p style="margin:6px 0 0;" data-zh="这是一个研究对抗攻击迁移性的开源项目。我负责算法研发、代码实现和仓库维护。">An open-source research project on transferable adversarial attacks. Responsible for algorithm development, implementation, and repository maintenance.</p>
        </div>
        <div class="badge-row">
          <a href="https://github.com/Yarathustra/BF-Attack" class="pill pill-gray" data-zh="GitHub / 源码">GitHub / Code</a>
        </div>
      </div>
      <article class="entry">
        <div class="entry-head">
          <h3 data-zh="全球小麦全语义分割竞赛（GWFSS）">Global Wheat Full Semantic Segmentation (GWFSS)</h3>
          <span class="date" data-zh="2025 年 3 月至 6 月">Mar 2025 – Jun 2025</span>
        </div>
        <p class="position" data-zh="联合队长、核心研究成员">Co-Team Leader &amp; Core Researcher</p>
        <p><span data-locale="en">We ranked <strong>2nd out of 26 teams worldwide</strong> with a two-stage method for refining pseudo-labels through iterative teacher–student training. I led data augmentation, ablation studies and hyperparameter tuning.</span><span data-locale="zh">我们通过两阶段训练和师生模型迭代优化伪标签，在全球 26 支参赛队伍中获得<strong>第二名</strong>。我主要负责数据增强、消融实验和超参数调优。</span></p>
      </article>
    </section>

    <section id="projects">
      <h2 data-zh="代表项目">Selected Projects</h2>
      <article class="entry">
        <div class="entry-head">
          <h3>SurgeryMind <span data-zh="智能手术辅助系统">— Intelligent Surgical Assistance System</span></h3>
          <span class="date" data-zh="2025 年 9 月至 2026 年 8 月">Sep 2025 – Aug 2026</span>
        </div>
        <p class="position" data-zh="技术负责人">Technical Lead</p>
        <p data-zh="我负责智能手术辅助系统的全栈开发，设计了支持多模态输入和参数交互式可视化的网页界面。">I led the full-stack development of a surgical assistance system and designed a web interface that combines multimodal inputs with interactive parameter visualization.</p>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 data-zh="全国大学生数学建模竞赛">China Undergraduate Mathematical Contest in Modeling</h3>
          <span class="date" data-zh="2025 年 9 月">Sep 2025</span>
        </div>
        <p class="position" data-zh="队长">Team Leader</p>
        <p data-zh="我们结合混合效应模型、生存分析与树模型集成方法，研究无创产前检测问题。">Our team used mixed-effects models, survival analysis and tree-based ensembles to study non-invasive prenatal testing.</p>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 data-zh="协作机器人项目">Collaborative Robot Project</h3>
          <span class="date" data-zh="2025 年 4 月至 5 月">Apr 2025 – May 2025</span>
        </div>
        <p class="position" data-zh="实习生 · 上海">Intern · Shanghai</p>
        <p data-zh="我通过遥操作机械臂采集具身智能数据，标注视频，并协助在计算集群上运行训练任务。">I collected embodied AI data through robotic arm teleoperation, annotated videos and helped run training jobs on a compute cluster.</p>
      </article>
    </section>

    <section id="honors">
      <h2 data-zh="荣誉与奖项">Selected Honors &amp; Awards</h2>
      <ul class="awards">
        <li><span><strong data-zh="本科优秀学生一等奖学金">First-Class Undergraduate Scholarship for Outstanding Students</strong> · <span data-zh="同济大学">Tongji University</span></span><span class="date">2025–2026</span></li>
        <li><span><strong data-zh="全球第二名">Global Second Place</strong> · <span data-zh="全球小麦全语义分割竞赛（GWFSS）">Global Wheat Full Semantic Segmentation Competition</span></span><span class="date">2025</span></li>
        <li><span><strong data-zh="学业奖学金">Academic Scholarship</strong> · <span data-zh="同济大学国豪书院">Guohao College, Tongji University</span></span><span class="date">2023–2024</span></li>
      </ul>
      <details>
        <summary data-zh="其他荣誉">Additional honors</summary>
        <ul class="awards">
          <li><span><strong data-zh="全国一等奖">National First Prize</strong> · <span data-zh="iCAN 人工智能挑战赛（SurgeryMind）">iCAN AI Challenge (SurgeryMind)</span></span><span class="date">2026</span></li>
          <li><span><strong data-zh="校级银奖">University-Level Silver Award</strong> · <span data-zh="中国国际大学生创新大赛">China International College Students’ Innovation Competition</span></span><span class="date">2026</span></li>
          <li><span><strong data-zh="校级二等奖">University-Level Second Prize</strong> · <span data-zh="“挑战杯”中国大学生创业计划竞赛">Challenge Cup College Students’ Entrepreneurship Competition</span></span><span class="date">2026</span></li>
          <li><span><strong data-zh="上海市二等奖">Shanghai Second Prize</strong> · <span data-zh="全国大学生数学建模竞赛">China Undergraduate Mathematical Contest in Modeling</span></span><span class="date">2025</span></li>
        </ul>
      </details>
    </section>

    <section id="education">
      <h2 data-zh="教育背景">Education</h2>
      <article class="degree">
        <div class="entry-head">
          <h3 data-zh="同济大学">Tongji University</h3>
          <span class="date" data-zh="2027.09 – 预计 2032">Sep. 2027 – Expected 2032</span>
        </div>
        <p class="college" data-zh="计算机科学与技术学院">School of Computer Science and Technology</p>
        <p data-zh="计算机科学与技术 · 直博（已预录取）">Direct-entry Ph.D. in Computer Science and Technology (provisional admission)</p>
      </article>
      <article class="degree">
        <div class="entry-head">
          <h3 data-zh="同济大学">Tongji University</h3>
          <span class="date" data-zh="2023.09 – 2027.06">Sep. 2023 – Jun. 2027</span>
        </div>
        <p class="college" data-zh="国豪书院（拔尖创新人才培养）">Guohao College</p>
        <p><span data-locale="en">B.Eng. in Computer Science and Technology (<strong>Elite Program</strong>)</span><span data-locale="zh">计算机科学与技术（<strong>精英班</strong>）· 工学学士</span></p>
      </article>
      <details>
        <summary data-zh="课程与技术技能">Coursework &amp; technical skills</summary>
        <p><strong data-zh="主要课程">Selected coursework</strong> · <span data-zh="数学分析、高等代数、概率论与数理统计、数据结构与算法、数据库系统、模式识别">Mathematical Analysis, Advanced Algebra, Probability &amp; Statistics, Data Structures &amp; Algorithms, Database Systems, Pattern Recognition</span></p>
        <p><strong data-zh="编程语言">Programming</strong> · Python, C++, Verilog HDL, SQL</p>
        <p><strong data-zh="框架与工具">Frameworks &amp; tools</strong> · PyTorch, Linux, Git, LaTeX</p>
      </details>
    </section>
  </div>

  <dialog id="figure" aria-labelledby="figure-heading">
    <div class="dialog-head">
      <h3 id="figure-heading" data-zh="麦穗分割结果">Wheat head segmentation</h3>
      <button class="square close" type="button" aria-label="Close figure" data-zh-aria-label="关闭图片"><svg class="icon"><use href="#close"/></svg></button>
    </div>
    <figure>
      <img alt="Eight test samples, each shown with ground truth and prediction." data-zh-alt="八组测试样本的原图、人工标注与模型预测。" width="2560" height="1600">
      <figcaption><a href="https://arxiv.org/pdf/2512.11874#page=2" data-zh="图 2">Figure 2</a> · <span data-zh="每组从左到右依次为输入图像、人工标注和模型预测。">Each group shows the input image, ground truth and prediction from left to right.</span></figcaption>
    </figure>
  </dialog>

  <dialog id="citation" aria-labelledby="cite-heading">
    <div class="dialog-head">
      <h3 id="cite-heading">BibTeX</h3>
      <button class="square close" type="button" aria-label="Close citation" data-zh-aria-label="关闭引用"><svg class="icon"><use href="#close"/></svg></button>
    </div>
    <pre id="bibtex">@misc{jiang2025pseudolabel,
  title = {Pseudo-Label Refinement for Robust Wheat Head Segmentation via Two-Stage Hybrid Training},
  author = {Jiang, Jiahao and Yang, Zhangrui and Wang, Xuanhan and Song, Jingkuan},
  year = {2025},
  eprint = {2512.11874},
  archivePrefix = {arXiv},
  primaryClass = {cs.CV},
  url = {https://arxiv.org/abs/2512.11874}
}</pre>
    <button id="copy" type="button" aria-live="polite" data-zh="复制 BibTeX">Copy BibTeX</button>
  </dialog>
</div>
