import type { Problem } from "../problem-types";
import { getProblemsForTrack } from "../problems";

export interface ThermodynamicModule {
  slug: string;
  title: string;
  week: 1 | 2 | 3 | 4;
  index: number;
  objectives: string[];
  content: string;
  example: {
    title: string;
    problem: string;
    steps: string[];
    result: string;
  };
  checkYourself: string[];
  moduleRef: string;
}

export const thermodynamicModules: ThermodynamicModule[] = [
  {
    slug: "entropy-information-heat",
    title: "Entropy, Information and Heat",
    week: 1,
    index: 1,
    moduleRef: "Entropy, information and heat",
    objectives: [
      "Define entropy in both thermodynamic and information-theoretic terms, and explain why these definitions are equivalent.",
      "Derive the Boltzmann distribution from the principle of maximum entropy.",
      "Calculate the free energy of a system and explain why systems minimize it at equilibrium.",
    ],
    content: `Statistical mechanics and information theory meet at a single concept: **entropy**. Understanding this connection is the foundation of thermodynamic computing.

## Microstates and Macrostates

A physical system can be in many different microscopic configurations (microstates) that all look the same at the macroscopic level (same temperature, pressure, etc.). The number of microstates \\(W\\) corresponding to a given macrostate determines how likely that macrostate is.

**Boltzmann's entropy** connects microscopic counting to macroscopic thermodynamics:

$$S = k_B \\ln W$$

where \\(k_B = 1.38 \\times 10^{-23}\\) J/K is Boltzmann's constant.

## The Boltzmann Distribution

When a system is in thermal contact with a heat bath at temperature \\(T\\), the probability of finding it in a state with energy \\(E_i\\) is given by the **Boltzmann distribution**:

$$P(i) = \\frac{e^{-E_i/k_BT}}{Z}$$

where the **partition function** \\(Z = \\sum_j e^{-E_j/k_BT}\\) normalizes the probabilities.

This distribution emerges from maximizing entropy subject to a fixed average energy. Lower energy states are more probable, but thermal fluctuations allow the system to explore higher-energy configurations.

**Temperature controls the spread:**
- At \\(T \\to 0\\): system freezes into the ground state
- At \\(T \\to \\infty\\): all states become equally likely

## Entropy as Missing Information

Shannon independently defined **information entropy** for a probability distribution \\(\\{P_i\\}\\):

$$H = -\\sum_i P_i \\log_2 P_i \\quad \\text{(in bits)}$$

This measures our uncertainty about which state the system is in. The connection to Boltzmann's entropy is:

$$S = k_B H \\ln 2$$

This equivalence is profound: **thermodynamic entropy is information entropy**, measured in natural units (joules per kelvin) rather than bits.

**Key properties of entropy:**
- Maximum when all states equally likely: \\(S_{\\max} = k_B \\ln N\\)
- Zero for a pure state (complete certainty)
- Always non-negative
- Additive for independent systems

## Free Energy and Equilibrium

The **Helmholtz free energy** combines energy and entropy:

$$F = E - TS$$

where \\(E\\) is the average energy and \\(S\\) is entropy.

At fixed temperature, systems evolve to **minimize free energy**. This balances two competing drives:
- Minimizing energy (favors ordered, low-energy states)
- Maximizing entropy (favors disordered, high-probability states)

The equilibrium distribution (the Boltzmann distribution) is precisely the one that minimizes \\(F\\).

**Variational principle**: For any distribution \\(Q\\) over states:

$$F[Q] = \\langle E \\rangle_Q - TS[Q] \\geq F_{\\text{eq}}$$

Equality holds only when \\(Q\\) equals the Boltzmann distribution. This principle underlies variational inference in machine learning.

## The Connection to Computing

Why does this matter for computing?

1. **Information has physical cost**: Erasing one bit of information requires dissipating at least \\(k_BT \\ln 2\\) of heat (Landauer's principle, next module).

2. **Sampling is natural**: Physical systems at thermal equilibrium sample from the Boltzmann distribution automatically.

3. **Free energy minimization is computation**: Finding low-energy states is equivalent to solving optimization problems.

The partition function \\(Z\\) encodes everything about the system but is typically intractable to compute directly. Much of statistical physics and machine learning is about approximating it.`,
    example: {
      title: "Two-State System at Thermal Equilibrium",
      problem: "A bit is implemented as a two-state system with energies \\(E_0 = 0\\) (state 0) and \\(E_1 = \\epsilon\\) (state 1). Find the probability of each state at temperature \\(T\\), and calculate the entropy.",
      steps: [
        "**Step 1: Write the partition function.** Sum over both states:\\[Z = e^{-E_0/k_BT} + e^{-E_1/k_BT} = e^0 + e^{-\\epsilon/k_BT} = 1 + e^{-\\beta\\epsilon}\\]where \\(\\beta = 1/k_BT\\).",
        "**Step 2: Calculate probabilities.** Using the Boltzmann distribution:\\[P(0) = \\frac{1}{Z} = \\frac{1}{1 + e^{-\\beta\\epsilon}}\\]\\[P(1) = \\frac{e^{-\\beta\\epsilon}}{Z} = \\frac{e^{-\\beta\\epsilon}}{1 + e^{-\\beta\\epsilon}} = \\frac{1}{1 + e^{\\beta\\epsilon}}\\]Notice that \\(P(1)\\) is the sigmoid function \\(\\sigma(-\\beta\\epsilon)\\).",
        "**Step 3: Calculate entropy.** Using the Gibbs formula:\\[S = -k_B[P(0)\\ln P(0) + P(1)\\ln P(1)]\\]At high temperature (\\(\\beta\\epsilon \\ll 1\\)): \\(P(0) \\approx P(1) \\approx 1/2\\), so \\(S \\approx k_B \\ln 2\\).\\\\At low temperature (\\(\\beta\\epsilon \\gg 1\\)): \\(P(0) \\approx 1\\), \\(P(1) \\approx 0\\), so \\(S \\approx 0\\).",
        "**Step 4: Numerical example.** At room temperature (\\(T = 300\\) K), \\(k_BT \\approx 26\\) meV. For \\(\\epsilon = 100\\) meV:\\[P(1) = \\frac{1}{1 + e^{100/26}} = \\frac{1}{1 + e^{3.85}} \\approx \\frac{1}{48} \\approx 2\\%\\]The system strongly favors the ground state, with entropy \\(S \\approx 0.12 k_B\\).",
      ],
      result: "The two-state system follows the Boltzmann distribution, with the excited state probability given by a sigmoid. At room temperature with \\(\\epsilon = 100\\) meV, the system spends about 98% of its time in the ground state.",
    },
    checkYourself: [
      "Why does maximizing entropy give you the Boltzmann distribution when average energy is constrained? What physical principle does this represent?",
      "If you know the exact microstate of a system, what is its entropy? Why does this make sense from an information-theoretic perspective?",
      "How does free energy balance the competing demands of low energy and high entropy? Give a physical example.",
    ],
  },
  {
    slug: "landauer-principle",
    title: "Landauer's Principle and the Cost of Computation",
    week: 1,
    index: 2,
    moduleRef: "Landauer's principle and the cost of computation",
    objectives: [
      "Derive Landauer's limit on the energy cost of erasing one bit of information.",
      "Explain why irreversible logic operations necessarily dissipate heat.",
      "Compare the energy efficiency of modern computers to the fundamental thermodynamic limits.",
    ],
    content: `Every time a computer erases information, it must dissipate heat. This fundamental connection between information and thermodynamics sets the ultimate limit on computing efficiency.

## The Minimum Cost of Erasure

**Landauer's principle** (1961): Erasing one bit of information requires dissipating at least \\(k_BT \\ln 2\\) of heat to the environment.

**Derivation from thermodynamics:**

Consider a bit that could be 0 or 1 with equal probability. Before erasure:
- The bit has 1 bit of entropy: \\(S_{\\text{before}} = k_B \\ln 2\\)

After erasure (reset to 0):
- The bit is in a known state: \\(S_{\\text{after}} = 0\\)

By the second law, total entropy cannot decrease:
$$\\Delta S_{\\text{total}} = \\Delta S_{\\text{bit}} + \\Delta S_{\\text{env}} \\geq 0$$
$$\\Delta S_{\\text{env}} \\geq k_B \\ln 2$$

If the environment is at temperature \\(T\\), the heat transferred is:
$$Q = T \\cdot \\Delta S_{\\text{env}} \\geq k_BT \\ln 2$$

This is the **Landauer limit**: approximately \\(2.9 \\times 10^{-21}\\) J (or 18 meV) per bit at room temperature.

## Why Standard Logic Gates Are Irreversible

Consider an AND gate: it takes 2 input bits and produces 1 output bit. 

| Input | Output |
|-------|--------|
| 00    | 0      |
| 01    | 0      |
| 10    | 0      |
| 11    | 1      |

If the output is 0, we cannot determine whether the input was 00, 01, or 10. **Information is lost**—one bit of information is erased per AND operation.

Similarly, OR gates, NAND gates, and most standard logic gates are **logically irreversible**: multiple inputs map to the same output. Each such operation must dissipate at least \\(k_BT \\ln 2\\).

## Reversible Computing

**Reversible gates** avoid Landauer's limit by preserving information. The key example is the **Toffoli gate** (controlled-controlled-NOT):

$$\\text{CCNOT}(a, b, c) = (a, b, c \\oplus (a \\land b))$$

Properties:
- 3 bits in, 3 bits out (no information loss)
- Each output is unique → gate is invertible
- Self-inverse: applying it twice returns the original state
- **Universal**: can simulate any classical computation

The challenge: to compute irreversibly using reversible gates, you must carry "garbage bits" that record the information you would have discarded. These must eventually be uncomputed or erased.

## How Far Are We from the Limit?

Modern processors operate enormously above the Landauer limit:

**Modern CPU transistor (2024):**
- Energy per switch: ~10–100 aJ (attojoules) = \\(10^{-17}\\) to \\(10^{-16}\\) J
- Landauer limit: ~\\(3 \\times 10^{-21}\\) J

**Gap: 3,000 to 30,000× above the fundamental limit**

Where does the extra energy go?
- Charging and discharging parasitic capacitances
- Leakage currents through transistors
- Signal transmission and synchronization
- Operating far from equilibrium for speed

## Implications for Computing

**The energy cost of AI**: A large language model inference involves billions of operations. Even at current efficiency:
- GPT-4 scale inference: ~0.001–0.01 kWh per query
- Annual datacenter AI energy: hundreds of TWh and growing

**Fundamental headroom**: In principle, we could reduce energy per operation by a factor of thousands. In practice:
- Noise margins require signals well above \\(k_BT\\)
- Speed requires fast (non-equilibrium) switching
- Reliability requires error margins

**Thermodynamic computing** asks: can we build computers that operate closer to these limits by embracing noise rather than fighting it?`,
    example: {
      title: "Energy Analysis of a Logic Gate",
      problem: "A NAND gate operates at room temperature (300 K). Calculate the Landauer limit for this operation and compare it to a typical real gate that dissipates 50 aJ per operation.",
      steps: [
        "**Step 1: Determine information loss.** A NAND gate has 2 inputs and 1 output. The output 1 could come from inputs 00, 01, or 10; the output 0 comes only from 11. On average, we lose \\(H(2 \\text{ bits}) - H(1 \\text{ bit}) = 1\\) bit of information per operation.",
        "**Step 2: Calculate Landauer limit.** At \\(T = 300\\) K:\\[E_{\\text{min}} = k_BT \\ln 2 = (1.38 \\times 10^{-23})(300)(0.693)\\]\\[= 2.87 \\times 10^{-21}\\text{ J} \\approx 2.9 \\text{ zJ (zeptojoules)}\\]",
        "**Step 3: Compare to real gate.**\\[\\text{Efficiency ratio} = \\frac{E_{\\text{real}}}{E_{\\text{Landauer}}} = \\frac{50 \\times 10^{-18}}{2.9 \\times 10^{-21}} \\approx 17{,}000\\]The real gate dissipates about 17,000× the fundamental limit.",
        "**Step 4: Interpret the gap.** The excess energy goes to: (1) charging gate capacitances, (2) maintaining voltage margins above thermal noise (\\(\\sim 20 k_BT\\) typical), (3) driving the gate quickly (nanoseconds vs. equilibrium), (4) overcoming leakage and other losses.",
      ],
      result: "A single NAND operation has a Landauer limit of about 2.9 zJ at room temperature, but real gates dissipate roughly 50 aJ—about 17,000× more. This gap represents both fundamental engineering trade-offs and potential room for efficiency improvement.",
    },
    checkYourself: [
      "Why does erasing a bit require heat dissipation, while copying a bit does not? What is the key difference in terms of information?",
      "If reversible gates can compute anything without heat dissipation, why don't we build computers from them?",
      "A datacenter processes 1 trillion operations per second. What is the theoretical minimum power consumption according to Landauer's principle? Why is the actual power consumption millions of times higher?",
    ],
  },
  {
    slug: "stochastic-computing-sampling",
    title: "Stochastic Computing and Sampling",
    week: 2,
    index: 3,
    moduleRef: "Stochastic computing and sampling",
    objectives: [
      "Explain how numbers can be encoded as probabilities in bit streams.",
      "Implement Metropolis-Hastings and Gibbs sampling to draw from complex distributions.",
      "Analyze mixing times and convergence of Markov chain Monte Carlo methods.",
    ],
    content: `Instead of fighting randomness, thermodynamic computing embraces it. This module covers how to encode computation in probabilities and how to sample from complex distributions.

## Stochastic Computing

In **stochastic computing**, a number \\(p \\in [0, 1]\\) is represented by a random bit stream where each bit is 1 with probability \\(p\\).

**Example**: To represent \\(p = 0.7\\), generate a stream like: 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, ...

**Multiplication is trivial**: To multiply \\(p_1\\) and \\(p_2\\), use an AND gate!
$$P(X \\land Y = 1) = P(X = 1) \\cdot P(Y = 1) = p_1 \\cdot p_2$$

**Advantages**:
- Extremely simple circuits for some operations
- Fault tolerant (bit errors cause small accuracy loss)
- Low power consumption

**Disadvantages**:
- Precision requires long streams: for 1% accuracy, need ~10,000 bits
- Random number generation has its own cost
- Not all operations are easy

## Markov Chain Monte Carlo

Suppose we want to sample from a distribution \\(P(x)\\) that we can evaluate (up to normalization) but cannot sample directly. **MCMC** constructs a random walk that converges to \\(P(x)\\).

### Metropolis-Hastings Algorithm

Given target distribution \\(P(x)\\) and proposal distribution \\(Q(x'|x)\\):

1. Start at some state \\(x_0\\)
2. Propose a move: \\(x' \\sim Q(x'|x)\\)
3. Accept with probability:
$$A(x \\to x') = \\min\\left(1, \\frac{P(x')Q(x|x')}{P(x)Q(x'|x)}\\right)$$
4. If accepted, \\(x_{t+1} = x'\\); otherwise \\(x_{t+1} = x_t\\)
5. Repeat

**Key insight**: This satisfies **detailed balance**:
$$P(x)T(x \\to x') = P(x')T(x' \\to x)$$

which guarantees convergence to \\(P(x)\\).

For **symmetric proposals** (\\(Q(x'|x) = Q(x|x')\\)), the acceptance simplifies:
$$A(x \\to x') = \\min\\left(1, \\frac{P(x')}{P(x)}\\right)$$

Always accept uphill moves in probability; accept downhill moves with probability proportional to the ratio.

### Gibbs Sampling

For multivariate distributions \\(P(x_1, \\ldots, x_n)\\), **Gibbs sampling** updates one variable at a time from its conditional distribution:

For each variable \\(i\\):
$$x_i^{(t+1)} \\sim P(x_i | x_1^{(t+1)}, \\ldots, x_{i-1}^{(t+1)}, x_{i+1}^{(t)}, \\ldots, x_n^{(t)})$$

**When it works well**:
- Conditionals are easy to sample
- Variables are not too strongly correlated

**When it fails**:
- Strong correlations create slow mixing
- Multimodal distributions trap the sampler

## Mixing Time and Convergence

A critical question: **how long until the chain converges to the target distribution?**

The **mixing time** \\(\\tau_{\\text{mix}}\\) is the number of steps until the distribution is close to equilibrium. It depends on:

**Spectral gap**: The chain's transition matrix has eigenvalues \\(1 = \\lambda_1 > \\lambda_2 \\geq \\ldots\\). The gap \\(\\gamma = 1 - \\lambda_2\\) controls mixing:
$$\\tau_{\\text{mix}} = O(1/\\gamma)$$

**Energy barriers**: To move between modes separated by an energy barrier \\(\\Delta E\\), the probability is \\(\\sim e^{-\\Delta E/k_BT}\\). High barriers cause exponentially slow mixing.

**Diagnosis**: Monitor autocorrelation, run multiple chains from different starting points, track energy over time.

## Simulated Annealing

For **optimization** (finding the minimum-energy state), use **simulated annealing**:

Start at high temperature, slowly cool:
$$T(t) = T_0 / \\log(1 + t)$$

**Why it works**: 
- High \\(T\\): explores broadly, escapes local minima
- Low \\(T\\): concentrates on low-energy states
- Logarithmic cooling guarantees convergence to global optimum (but very slowly)

In practice, faster cooling schedules work for most problems, though without theoretical guarantees.`,
    example: {
      title: "Metropolis Sampling from a Boltzmann Distribution",
      problem: "Implement Metropolis sampling for a particle in a double-well potential \\(E(x) = (x^2 - 1)^2\\) at temperature \\(T = 0.5\\) (in units where \\(k_B = 1\\)).",
      steps: [
        "**Step 1: Define the target.** We want to sample from:\\[P(x) \\propto e^{-E(x)/T} = e^{-(x^2-1)^2/0.5} = e^{-2(x^2-1)^2}\\]This has two modes at \\(x = \\pm 1\\) with a barrier at \\(x = 0\\).",
        "**Step 2: Choose proposal.** Use Gaussian proposals centered at current position:\\[Q(x'|x) = \\mathcal{N}(x, \\sigma^2)\\]with \\(\\sigma = 0.5\\). This is symmetric, so acceptance simplifies.",
        "**Step 3: Acceptance probability.** For proposed \\(x'\\):\\[A = \\min\\left(1, \\frac{P(x')}{P(x)}\\right) = \\min\\left(1, e^{-2[(x'^2-1)^2 - (x^2-1)^2]}\\right)\\]",
        "**Step 4: Run the chain.** Starting at \\(x_0 = 0\\), propose \\(x' = x + \\sigma z\\) where \\(z \\sim \\mathcal{N}(0,1)\\). Accept if \\(u < A\\) for uniform \\(u \\sim [0,1]\\). After burn-in, the samples cluster around \\(x = \\pm 1\\).",
        "**Step 5: Analyze mixing.** The barrier height is \\(E(0) - E(1) = 1\\). Barrier crossing rate \\(\\sim e^{-2 \\cdot 1} \\approx 0.14\\). The chain should switch between wells roughly once every 7–10 steps on average.",
      ],
      result: "The Metropolis algorithm generates samples from the double-well distribution. At \\(T = 0.5\\), the chain explores both wells but spends most time near \\(x = \\pm 1\\). Lower temperatures make barrier crossings exponentially rarer.",
    },
    checkYourself: [
      "Why does the Metropolis-Hastings acceptance probability guarantee that the chain converges to the target distribution?",
      "What determines how quickly a Markov chain mixes? Give an example of a distribution where mixing would be very slow.",
      "In stochastic computing, multiplication is easy (AND gate) but addition is harder. Why? What does this suggest about the natural operations for probabilistic hardware?",
    ],
  },
  {
    slug: "energy-based-models",
    title: "Energy-Based Models",
    week: 2,
    index: 4,
    moduleRef: "Energy-based models",
    objectives: [
      "Define energy functions for distributions and explain the role of the partition function.",
      "Derive learning rules for energy-based models using contrastive methods.",
      "Connect energy-based models to modern generative approaches like diffusion models.",
    ],
    content: `Energy-based models define probability distributions through energy functions. They provide a unified framework for understanding Boltzmann machines, modern generative models, and thermodynamic hardware.

## Energy Functions and Probabilities

An **energy-based model** (EBM) defines a probability distribution via an energy function \\(E(x)\\):

$$P(x) = \\frac{e^{-E(x)/T}}{Z}$$

where the **partition function** \\(Z = \\sum_x e^{-E(x)/T}\\) normalizes the distribution.

**Key property**: Lower energy = higher probability. The model assigns high probability to configurations that minimize \\(E(x)\\).

This is exactly the Boltzmann distribution, now used as a modeling tool rather than a physical law.

## The Partition Function Problem

The partition function is the central challenge of energy-based models:

$$Z = \\sum_x e^{-E(x)/T}$$

For continuous \\(x\\) or large state spaces, this sum/integral is intractable. We cannot compute:
- The normalized probability \\(P(x) = e^{-E(x)/T}/Z\\)
- The likelihood of training data
- Proper gradients for learning

**What we can compute**:
- Unnormalized scores: \\(\\tilde{P}(x) = e^{-E(x)/T}\\)
- Ratios: \\(P(x)/P(y) = e^{-(E(x)-E(y))/T}\\)
- Samples via MCMC

## Learning in Energy-Based Models

To train an EBM, we want to maximize the likelihood of data:
$$\\mathcal{L} = \\sum_{x \\in \\text{data}} \\log P(x) = \\sum_{x \\in \\text{data}} [-E(x)/T - \\log Z]$$

The gradient with respect to parameters \\(\\theta\\):
$$\\frac{\\partial \\mathcal{L}}{\\partial \\theta} = -\\frac{1}{T}\\left(\\mathbb{E}_{\\text{data}}\\left[\\frac{\\partial E}{\\partial \\theta}\\right] - \\mathbb{E}_{\\text{model}}\\left[\\frac{\\partial E}{\\partial \\theta}\\right]\\right)$$

This is a **contrastive learning rule**:
- **Positive phase**: Lower energy on data points
- **Negative phase**: Raise energy on model samples

The challenge is computing \\(\\mathbb{E}_{\\text{model}}\\), which requires sampling from the current model—expensive when \\(Z\\) is intractable.

## Contrastive Divergence

**Contrastive divergence (CD)** approximates the negative phase with short MCMC runs:

1. Start from a data point \\(x_0\\)
2. Run \\(k\\) steps of MCMC to get \\(x_k\\)
3. Use \\(x_k\\) as the "model sample"

**CD-1 update** (single MCMC step):
$$\\Delta \\theta \\propto \\frac{\\partial E(x_0)}{\\partial \\theta} - \\frac{\\partial E(x_1)}{\\partial \\theta}$$

This is biased but works well in practice. The intuition: push down energy at data, push up energy at reconstructions.

## Score Matching and Diffusion

An alternative avoids sampling entirely. The **score function** is the gradient of log probability:
$$s(x) = \\nabla_x \\log P(x) = -\\nabla_x E(x)/T$$

Notice: this doesn't depend on \\(Z\\)!

**Score matching** trains the model to match the score of the data distribution:
$$\\mathcal{L}_{\\text{SM}} = \\mathbb{E}_{\\text{data}}\\left[\\|s_{\\theta}(x) - \\nabla_x \\log P_{\\text{data}}(x)\\|^2\\right]$$

This can be rewritten (with some calculus) into a form that doesn't require knowing \\(P_{\\text{data}}\\).

**Diffusion models** are essentially score-based: they learn to denoise data at various noise levels, which is equivalent to learning the score function at different temperatures.

## Free Energy as Objective

The **variational free energy** provides another view:
$$F[Q] = \\mathbb{E}_Q[E(x)] + T \\cdot H[Q]$$

where \\(H[Q]\\) is the entropy of distribution \\(Q\\).

Minimizing \\(F[Q]\\) is equivalent to making \\(Q\\) match the Boltzmann distribution. This connects:
- Statistical physics (equilibrium = minimum free energy)
- Machine learning (VAEs minimize variational free energy)
- Bayesian inference (posterior = minimum KL divergence)`,
    example: {
      title: "Training a Simple Energy-Based Model",
      problem: "Consider a 1D energy function \\(E(x; \\mu) = (x - \\mu)^2\\) with learnable parameter \\(\\mu\\). Derive the contrastive divergence update given data point \\(x_0\\).",
      steps: [
        "**Step 1: Compute gradient of energy.**\\[\\frac{\\partial E}{\\partial \\mu} = \\frac{\\partial}{\\partial \\mu}(x - \\mu)^2 = -2(x - \\mu)\\]",
        "**Step 2: Positive phase (data).** At data point \\(x_0\\):\\[\\left.\\frac{\\partial E}{\\partial \\mu}\\right|_{x_0} = -2(x_0 - \\mu)\\]",
        "**Step 3: Negative phase (model sample).** Run one Metropolis step from \\(x_0\\) with proposal \\(x' = x_0 + \\epsilon\\), \\(\\epsilon \\sim \\mathcal{N}(0, \\sigma^2)\\). Accept with probability \\(\\min(1, e^{-\\Delta E/T})\\). Call the result \\(x_1\\).\\[\\left.\\frac{\\partial E}{\\partial \\mu}\\right|_{x_1} = -2(x_1 - \\mu)\\]",
        "**Step 4: CD-1 update.**\\[\\Delta \\mu \\propto -\\frac{\\partial E(x_0)}{\\partial \\mu} + \\frac{\\partial E(x_1)}{\\partial \\mu} = 2(x_0 - \\mu) - 2(x_1 - \\mu) = 2(x_0 - x_1)\\]The parameter moves toward data and away from model samples.",
        "**Step 5: Interpretation.** If \\(x_1 \\approx x_0\\) (reconstruction close to data), the update is small. If \\(x_1\\) drifts away from \\(x_0\\), the model pushes to bring them closer. At convergence, \\(\\mu\\) equals the data mean.",
      ],
      result: "The contrastive divergence update \\(\\Delta \\mu = 2\\eta(x_0 - x_1)\\) moves the energy minimum toward data points. For a Gaussian energy, this recovers maximum likelihood estimation of the mean.",
    },
    checkYourself: [
      "Why is the partition function the central difficulty in energy-based models? What operations does it prevent us from computing directly?",
      "Explain the two phases of contrastive learning. Why does pushing down energy on data and pushing up energy on model samples lead to learning?",
      "How do score-based methods avoid the partition function problem? What is the relationship between score functions and energy gradients?",
    ],
  },
  {
    slug: "ising-boltzmann-machines",
    title: "Ising Models and Boltzmann Machines",
    week: 3,
    index: 5,
    moduleRef: "Ising models and Boltzmann machines",
    objectives: [
      "Define the Ising model energy function and explain its use in physics and machine learning.",
      "Derive the learning rule for restricted Boltzmann machines.",
      "Analyze the computational complexity of inference and sampling in Boltzmann machines.",
    ],
    content: `The Ising model, originally developed to understand magnets, provides the foundation for Boltzmann machines and modern generative models.

## The Ising Model

The **Ising model** describes interacting binary variables (spins) \\(s_i \\in \\{-1, +1\\}\\):

$$E(s) = -\\sum_{i < j} J_{ij} s_i s_j - \\sum_i h_i s_i$$

where:
- \\(J_{ij}\\): coupling strength between spins \\(i\\) and \\(j\\)
- \\(h_i\\): external field on spin \\(i\\)

The probability of a configuration follows Boltzmann:
$$P(s) = \\frac{e^{-E(s)/T}}{Z}$$

**Physical interpretation**:
- \\(J_{ij} > 0\\): ferromagnetic, spins prefer alignment
- \\(J_{ij} < 0\\): antiferromagnetic, spins prefer opposition
- Low \\(T\\): ordered phases
- High \\(T\\): disordered phases

## Boltzmann Machines

A **Boltzmann machine** uses the Ising model for machine learning. Variables split into:
- **Visible units** \\(v\\): observed data
- **Hidden units** \\(h\\): latent features

Energy:
$$E(v, h) = -\\sum_{i < j} w_{ij} s_i s_j - \\sum_i b_i s_i$$

The model distribution over visible units:
$$P(v) = \\frac{1}{Z} \\sum_h e^{-E(v,h)/T}$$

This marginalizes over hidden states, letting hidden units capture structure in the data.

## Restricted Boltzmann Machines

A **restricted Boltzmann machine (RBM)** simplifies by removing within-layer connections:
- No connections between visible units
- No connections between hidden units
- Only visible-hidden connections

Energy:
$$E(v, h) = -\\sum_{i,j} w_{ij} v_i h_j - \\sum_i a_i v_i - \\sum_j b_j h_j$$

**Key property**: Given \\(v\\), hidden units are independent:
$$P(h_j = 1 | v) = \\sigma\\left(b_j + \\sum_i w_{ij} v_i\\right)$$

where \\(\\sigma(x) = 1/(1 + e^{-x})\\) is the sigmoid function.

Similarly, given \\(h\\), visible units are independent:
$$P(v_i = 1 | h) = \\sigma\\left(a_i + \\sum_j w_{ij} h_j\\right)$$

This makes Gibbs sampling easy: alternate between sampling all hidden units (given visible) and all visible units (given hidden).

## Learning Rule

The gradient of log-likelihood for weight \\(w_{ij}\\):
$$\\frac{\\partial \\log P(v)}{\\partial w_{ij}} = \\langle v_i h_j \\rangle_{\\text{data}} - \\langle v_i h_j \\rangle_{\\text{model}}$$

**Interpretation**:
- \\(\\langle v_i h_j \\rangle_{\\text{data}}\\): correlation when hidden units sample from data
- \\(\\langle v_i h_j \\rangle_{\\text{model}}\\): correlation in model's fantasies

Learning rule: strengthen connections that appear in data, weaken connections the model imagines.

**Contrastive divergence (CD-k)**:
1. Clamp \\(v\\) to data, sample \\(h \\sim P(h|v)\\)
2. Reconstruct: sample \\(v' \\sim P(v|h)\\), then \\(h' \\sim P(h|v')\\)
3. Repeat \\(k\\) times
4. Update: \\(\\Delta w_{ij} = \\eta(\\langle v_i h_j \\rangle_{\\text{data}} - \\langle v_i' h_j' \\rangle_{\\text{recon}})\\)

CD-1 (one step) often works well in practice.

## Computational Complexity

**General Boltzmann machines** are hard:
- Computing \\(Z\\) is #P-complete
- Sampling is NP-hard for worst-case couplings
- Learning requires equilibrium samples (slow)

**RBMs** are easier:
- Conditional sampling is easy (factored)
- But full model sampling still requires MCMC
- CD approximations make learning tractable

**Deep Boltzmann machines**: Stack multiple RBM layers. Training is harder (need better approximations), but they can learn richer representations.

## Connection to Hardware

Why does this matter for thermodynamic computing?

A physical Ising system **naturally samples from the Boltzmann distribution**. If we can build hardware where:
- Spins are physical bistable elements
- Couplings \\(J_{ij}\\) are programmable
- Temperature is controlled

Then sampling happens at physical timescales (nanoseconds), not algorithmic timescales (milliseconds to seconds). This could dramatically accelerate:
- Boltzmann machine training (natural negative phase)
- Optimization (annealing to ground state)
- Probabilistic inference (direct sampling)`,
    example: {
      title: "Training a 4-Unit RBM",
      problem: "An RBM has 2 visible units (\\(v_1, v_2\\)) and 2 hidden units (\\(h_1, h_2\\)). Given a data point \\(v = (1, 0)\\), compute one CD-1 update for weight \\(w_{11}\\) (connecting \\(v_1\\) to \\(h_1\\)).",
      steps: [
        "**Step 1: Setup.** Current weights and biases (all starting at 0 for simplicity):\\[w_{11} = w_{12} = w_{21} = w_{22} = 0, \\quad a_1 = a_2 = b_1 = b_2 = 0\\]Data: \\(v_1 = 1, v_2 = 0\\).",
        "**Step 2: Positive phase—sample hidden given visible.** Input to \\(h_1\\):\\[z_1 = b_1 + w_{11}v_1 + w_{21}v_2 = 0 + 0 \\cdot 1 + 0 \\cdot 0 = 0\\]\\[P(h_1 = 1|v) = \\sigma(0) = 0.5\\]Sample \\(h_1\\): say we get \\(h_1 = 1\\). Similarly \\(h_2 = 0\\) (sampled).\\\\Positive phase statistic: \\(v_1 h_1 = 1 \\cdot 1 = 1\\).",
        "**Step 3: Negative phase—reconstruct visible given hidden.**\\[z_{v_1} = a_1 + w_{11}h_1 + w_{12}h_2 = 0 + 0 \\cdot 1 + 0 \\cdot 0 = 0\\]\\[P(v_1' = 1|h) = \\sigma(0) = 0.5\\]Sample \\(v_1'\\): say we get \\(v_1' = 0\\). Similarly \\(v_2' = 0\\).",
        "**Step 4: Sample hidden from reconstruction.**\\[P(h_1' = 1|v') = \\sigma(0 + 0 \\cdot 0 + 0 \\cdot 0) = 0.5\\]Sample \\(h_1'\\): say \\(h_1' = 1\\).\\\\Negative phase statistic: \\(v_1' h_1' = 0 \\cdot 1 = 0\\).",
        "**Step 5: Compute update.**\\[\\Delta w_{11} = \\eta(\\langle v_1 h_1 \\rangle_{\\text{data}} - \\langle v_1' h_1' \\rangle_{\\text{recon}}) = \\eta(1 - 0) = \\eta\\]The weight increases, strengthening the connection between \\(v_1\\) and \\(h_1\\) because the data has \\(v_1 = 1\\) activating \\(h_1\\).",
      ],
      result: "After one CD-1 step, \\(w_{11}\\) increases by \\(\\eta\\). Over many updates with data where \\(v_1 = 1\\) tends to co-occur with certain patterns, the RBM learns to associate \\(h_1\\) with that feature.",
    },
    checkYourself: [
      "Why does the restriction in RBMs (no within-layer connections) make sampling tractable? What would happen if we added visible-visible connections?",
      "The learning rule updates weights based on data correlations minus model correlations. Explain intuitively why this causes the model to learn the data distribution.",
      "How could physical hardware that naturally thermalizes to Boltzmann distributions accelerate RBM training? What operations would it make faster?",
    ],
  },
  {
    slug: "sampling-hardware",
    title: "Sampling Hardware",
    week: 3,
    index: 6,
    moduleRef: "Sampling hardware",
    objectives: [
      "Describe physical systems that naturally sample from Boltzmann distributions.",
      "Analyze the trade-offs between noise, precision, and sampling speed in probabilistic hardware.",
      "Evaluate proposals for thermodynamic computing devices based on their physical constraints.",
    ],
    content: `Physical systems naturally sample from probability distributions. This module examines how to harness this for computation.

## Natural Samplers

Any physical system in thermal equilibrium samples from its Boltzmann distribution:
$$P(\\text{state}) \\propto e^{-E(\\text{state})/k_BT}$$

**Examples**:
- Magnetic domains in a ferromagnet
- Atom positions in a crystal lattice
- Voltage fluctuations in a resistor

The key insight: nature does sampling for free. We just need to:
1. Engineer a system with the right energy function
2. Let it equilibrate
3. Read out the state

## p-Bits: Probabilistic Bits

A **p-bit** is a building block for probabilistic computing: a device that fluctuates between 0 and 1 with controllable probability.

**Implementation approaches**:
- **Magnetic tunnel junctions (MTJs)**: Nanomagnets that flip between states due to thermal noise
- **Memristive devices**: Resistive switching with stochastic behavior
- **CMOS-based**: Ring oscillators or metastable latches

**Key equations**: For a p-bit with input \\(I\\):
$$P(m = +1) = \\sigma(I) = \\frac{1}{1 + e^{-I}}$$

where the "input" combines bias and coupling to other p-bits:
$$I_i = h_i + \\sum_j J_{ij} m_j$$

This directly implements the Boltzmann machine update!

## Coupling p-Bits

To build an Ising machine:

**Hardware graph**: Each p-bit couples to others through weighted connections
$$E(m) = -\\sum_{i<j} J_{ij} m_i m_j - \\sum_i h_i m_i$$

**Dynamics**: Each p-bit updates according to its input, which depends on neighbors' current states. Asynchronous updates lead to Gibbs-like sampling.

**Challenges**:
- **Connectivity**: Dense graphs require many physical connections
- **Precision**: Weights must be set accurately
- **Speed**: Update rate depends on device physics

## Noise as a Feature

Traditional computing fights noise with:
- Large voltage swings (~1V) vs thermal noise (~26mV)
- Error correction
- Deterministic logic

Thermodynamic computing uses noise:
- Operate near thermal noise level
- Let fluctuations explore state space
- Energy per operation approaches Landauer limit

**Trade-off**: Lower energy means more noise, which means longer sampling times for a given accuracy.

## Physical Constraints

Real hardware faces practical limits:

**Precision**: 
- Weights can only be set to finite precision (say 8 bits)
- This limits the complexity of representable distributions
- Some problems need high precision

**Temperature control**:
- Sampling rate depends on \\(T\\)
- Too hot: uniform distribution (no information)
- Too cold: stuck in local minima
- Annealing requires precise temperature ramps

**Read-out**:
- Measuring state takes time and energy
- Many samples needed for statistics
- Bandwidth limits throughput

**Connectivity**:
- Full connectivity requires \\(O(n^2)\\) connections
- Physical layouts limit to sparse graphs
- May need embedding for dense problems

## Current Hardware Approaches

**D-Wave quantum annealers**:
- Superconducting qubits as "quantum p-bits"
- Solves optimization via quantum tunneling + annealing
- 5000+ qubits, but sparse connectivity

**Coherent Ising machines (CIMs)**:
- Optical parametric oscillators represent spins
- All-to-all connectivity via optical feedback
- Operates at room temperature

**CMOS p-bit arrays**:
- Standard chip fabrication
- Low cost, easy integration
- Limited by interconnect density

**Memristive crossbars**:
- Resistive elements store weights
- In-memory computing for matrix operations
- Challenges with variability and endurance

## Energy Estimates

For a probabilistic computer operating near thermal equilibrium:

**Per sample**: Few \\(k_BT\\) per spin flip
**For \\(n\\) spins, \\(s\\) samples**: \\(\\sim n \\cdot s \\cdot k_BT \\cdot c\\)

where \\(c\\) accounts for overhead (read-out, control, etc.).

**Compare to digital MCMC**: 
- CPU: ~pJ per spin update
- Thermodynamic hardware: ~aJ per spin update (1000× better in principle)

The challenge is achieving this in practice while maintaining accuracy and speed.`,
    example: {
      title: "Analyzing a p-Bit Array",
      problem: "A 100-p-bit array implements an Ising model at room temperature (300 K). Each p-bit updates at 1 GHz. Estimate: (a) the energy per update, (b) samples per second, and (c) total power consumption.",
      steps: [
        "**Step 1: Energy per update.** At thermal equilibrium, each p-bit flip involves energy on order of \\(k_BT\\):\\[E_{\\text{flip}} \\sim k_BT = (1.38 \\times 10^{-23})(300) \\approx 4 \\times 10^{-21}\\text{ J} = 4\\text{ zJ}\\]With overhead for read-out and control, estimate \\(\\sim 100\\text{ zJ} = 0.1\\text{ aJ}\\) per update.",
        "**Step 2: Updates per sample.** For the system to decorrelate and produce an independent sample, need roughly \\(n \\cdot \\tau\\) updates, where \\(\\tau\\) is the autocorrelation time. For a weakly coupled system, \\(\\tau \\sim 10\\).\\[\\text{Updates per sample} \\approx 100 \\times 10 = 1000\\]",
        "**Step 3: Samples per second.** At 1 GHz update rate:\\[\\text{Updates/second} = 100 \\times 10^9 = 10^{11}\\]\\[\\text{Samples/second} = \\frac{10^{11}}{1000} = 10^8\\]That's 100 million independent samples per second.",
        "**Step 4: Power consumption.** \\[P = \\text{updates/sec} \\times E_{\\text{update}} = 10^{11} \\times 10^{-19}\\text{ J} = 10^{-8}\\text{ W} = 10\\text{ nW}\\]This is for the core sampling; control and read-out add significantly more.",
        "**Step 5: Compare to digital.** A CPU running MCMC at 100 million samples/second for 100 spins would use roughly:\\[P_{\\text{CPU}} \\sim 10^8 \\times 10^3 \\times 10^{-12}\\text{ J} = 0.1\\text{ W} = 100\\text{ mW}\\]The thermodynamic hardware is ~10,000× more efficient in principle, though real implementations have significant overhead.",
      ],
      result: "A 100-p-bit thermal sampler could theoretically produce 100M samples/second at nanowatt power levels for the core computation—vastly more efficient than digital MCMC. Real implementations face overhead that reduces but doesn't eliminate this advantage.",
    },
    checkYourself: [
      "Why does operating at lower energy (closer to Landauer limit) require accepting more noise? What is the fundamental trade-off?",
      "Compare two Ising machine implementations: one with 8-bit weight precision and one with 4-bit. What types of problems would each handle better or worse?",
      "If a physical sampler operates at 1 GHz but needs 1000 updates to produce an independent sample, while a CPU runs at 3 GHz but needs only 10 updates, which produces samples faster? What other factors matter?",
    ],
  },
  {
    slug: "ai-efficiency",
    title: "Connections to AI Efficiency",
    week: 4,
    index: 7,
    moduleRef: "Connections to AI efficiency",
    objectives: [
      "Estimate the energy cost of inference and training for large neural networks.",
      "Identify where sampling operations dominate AI workloads and how they could benefit from thermodynamic hardware.",
      "Critically evaluate claims about the potential efficiency gains from probabilistic computing.",
    ],
    content: `AI systems consume enormous amounts of energy. This module examines where thermodynamic computing could help—and where it cannot.

## The Energy Cost of AI

**Training a large language model**:
- GPT-3 (175B parameters): ~1,300 MWh
- GPT-4: estimated 50,000+ MWh
- This is a one-time cost, amortized over all inference

**Inference**:
- GPT-4 query: ~0.001–0.01 kWh
- 1 billion queries/day: ~10,000 MWh/day
- Inference dominates once the model is deployed

**Global AI energy**:
- Datacenters: ~200–300 TWh/year (1–1.5% of global electricity)
- AI specifically: estimated 10–30 TWh/year (and growing rapidly)

## Where Does the Energy Go?

**Training** (transformer example):
- Matrix multiplications (attention, FFN): ~90%
- Memory transfers: ~8%
- Other (activations, normalization): ~2%

**Inference**:
- Matrix multiplications: ~80–90%
- Memory bandwidth: ~10–20%
- Sampling (for autoregressive generation): <1%

**Key observation**: Matrix operations dominate. These are deterministic and benefit from specialized hardware (GPUs, TPUs), not from thermodynamic computing.

## Where Sampling Matters

Thermodynamic computing accelerates **sampling**, not matrix multiplication. Where does sampling dominate?

**Explicitly sampling-heavy workloads**:
- Diffusion models: 20–1000 denoising steps, each involving score estimation + sampling
- Monte Carlo methods: Drug discovery, materials simulation
- Bayesian inference: Posterior sampling, uncertainty quantification
- Combinatorial optimization: Satisfiability, scheduling, routing

**Implicit sampling**:
- Dropout during training (random masks)
- Stochastic gradient descent (random minibatches)
- Data augmentation (random transformations)

**Potential impact**: For diffusion models, 10–100× faster sampling could translate to similar speedups in image generation. For standard transformers, the impact is minimal.

## Energy-Based Models in AI

The connection between thermodynamic computing and AI is strongest for **energy-based models**:

**Boltzmann machines** (the original connection):
- Weights encode pairwise relationships
- Sampling from the model is exactly what thermodynamic hardware does
- But: largely replaced by feed-forward networks

**Modern energy-based models**:
- Denoising autoencoders
- Diffusion models (can be viewed as score-based EBMs)
- Hopfield networks (associative memory)

**Potential applications**:
- Accelerating diffusion sampling
- More efficient MCMC for complex posteriors
- Combinatorial optimization (protein folding, chip design)

## Realistic Efficiency Gains

Let's estimate what thermodynamic computing could achieve:

**Best case** (sampling-dominated workload):
- Digital MCMC: ~1 pJ per sample per variable
- Thermodynamic: ~1 aJ per sample per variable
- Improvement: ~1,000,000×

**Realistic case** (control overhead):
- Control, read-out, weight programming: ~10–100× overhead
- Realistic improvement: ~10,000–100,000×

**System-level** (for a diffusion model):
- Sampling is ~10% of compute
- 100× faster sampling → ~1.5× overall speedup
- Energy reduction: ~1.3× (less exciting)

**Where it really matters**:
- Pure sampling problems: combinatorial optimization, sampling from complex distributions
- Not: standard deep learning inference

## Critical Evaluation

**What thermodynamic computing can do**:
- Sample from programmable Boltzmann distributions efficiently
- Solve certain optimization problems via annealing
- Potentially accelerate specific AI workloads (diffusion, MCMC)

**What it cannot do**:
- Speed up matrix multiplication (the bulk of deep learning)
- Replace GPUs/TPUs for standard training
- Magically reduce all AI energy costs

**Key questions for any proposal**:
1. What fraction of the workload is sampling?
2. Can the problem be mapped to the hardware's native energy function?
3. What is the overhead for control, read-out, and weight programming?
4. How does sampling speed compare to mixing time?

The energy efficiency of thermodynamic computing is real but targeted. Claims of revolutionizing all AI should be viewed skeptically.`,
    example: {
      title: "Energy Analysis for Diffusion Model Sampling",
      problem: "A diffusion model generates images using 50 denoising steps. Each step requires a neural network forward pass (10 TFLOP) plus sampling. Compare the energy for (a) GPU-based sampling vs (b) hypothetical thermodynamic sampler.",
      steps: [
        "**Step 1: Neural network energy.** GPU at 200 TFLOP/s, 300W:\\[E_{\\text{NN}} = \\frac{10 \\times 10^{12}}{200 \\times 10^{12}} \\times 300\\text{ J} = 15\\text{ J per forward pass}\\]For 50 steps: \\(50 \\times 15 = 750\\text{ J}\\).",
        "**Step 2: Digital sampling.** Generate \\(64 \\times 64 \\times 3 \\approx 12{,}000\\) samples from Gaussian. GPU random number generation: ~1 pJ per sample.\\[E_{\\text{sample}} = 12{,}000 \\times 10^{-12}\\text{ J} \\times 50 = 0.6\\text{ μJ}\\]Completely negligible!",
        "**Step 3: What if sampling were expensive?** For certain generative models (discrete state, multimodal), MCMC might need 1000 iterations per step:\\[E_{\\text{MCMC}} = 12{,}000 \\times 1000 \\times 50 \\times 1\\text{ pJ} = 0.6\\text{ J}\\]Now sampling is ~0.1% of total energy.",
        "**Step 4: Thermodynamic sampler.** If thermodynamic hardware samples at 1 aJ/sample with 100× overhead:\\[E_{\\text{thermo}} = 12{,}000 \\times 1000 \\times 50 \\times 100\\text{ aJ} = 60\\text{ μJ}\\]That's 10,000× less than MCMC—but MCMC was already tiny.",
        "**Step 5: Conclusion.** For this workload: neural network dominates at 750 J, sampling (either method) is <1 J. Thermodynamic computing helps only if sampling becomes the bottleneck (more complex distributions, larger images, constrained generation).",
      ],
      result: "For standard diffusion models, the neural network computation dominates energy use, and sampling is negligible. Thermodynamic computing would provide dramatic efficiency gains only for workloads where sampling from complex distributions is the primary operation.",
    },
    checkYourself: [
      "Why does thermodynamic computing help with sampling but not matrix multiplication? What is fundamentally different about these operations?",
      "A researcher claims their thermodynamic chip will reduce GPT-4 inference energy by 100×. What questions should you ask to evaluate this claim?",
      "For which AI applications is thermodynamic computing most promising? What characteristics make a workload suitable for this approach?",
    ],
  },
  {
    slug: "capstone",
    title: "Capstone: A Thermodynamic Workload",
    week: 4,
    index: 8,
    moduleRef: "Capstone: a thermodynamic workload",
    objectives: [
      "Design a complete study evaluating thermodynamic computing for a specific problem.",
      "Build a simulation comparing thermodynamic and conventional approaches.",
      "Analyze and present results with appropriate energy and performance metrics.",
    ],
    content: `The capstone project integrates everything from the course: pick a sampling or optimization problem and analyze how it would run on probabilistic hardware.

## Project Structure

A strong capstone project has four parts:

### 1. Problem Selection and Formulation

Choose a problem where sampling or optimization is central:
- **Combinatorial optimization**: MAX-SAT, graph coloring, traveling salesman
- **Machine learning**: Boltzmann machine training, Bayesian inference
- **Scientific computing**: Molecular simulation, Monte Carlo integration
- **Probabilistic models**: Generative modeling, uncertainty quantification

**Formulate as an energy function**:
- Define variables \\(x\\) and energy \\(E(x)\\)
- Identify the target distribution or optimization objective
- Determine relevant temperatures or annealing schedules

### 2. Conventional Baseline

Implement the problem using standard methods:
- MCMC (Metropolis-Hastings, Gibbs sampling)
- Simulated annealing
- Specialized solvers (if available)

**Measure**:
- Time to solution (or time per sample)
- Energy consumption (operations × energy/operation)
- Solution quality (for optimization)
- Convergence diagnostics (for sampling)

### 3. Thermodynamic Hardware Model

Build a realistic model of probabilistic hardware:

**Device parameters**:
- Number of p-bits/spins
- Update rate (Hz)
- Energy per update
- Weight precision (bits)
- Connectivity (sparse/dense)
- Noise characteristics

**Operational constraints**:
- Mixing time (how long to decorrelate)
- Annealing schedule (for optimization)
- Read-out overhead
- Weight programming time

**Simulate**:
- Run your problem on the hardware model
- Compare to conventional baseline
- Identify where hardware constraints bind

### 4. Analysis and Trade-offs

**Energy comparison**:
$$\\text{Energy ratio} = \\frac{E_{\\text{conventional}}}{E_{\\text{thermodynamic}}}$$

Break down by operation type:
- Core sampling/update
- Read-out and control
- Weight programming (amortized)

**Performance comparison**:
- Samples or solutions per second
- Time to target quality

**Identify crossovers**:
- At what problem size does thermodynamic computing win?
- Under what parameter settings?
- What are the limiting factors?

## Example Project: MAX-SAT

**Problem**: Find variable assignments satisfying the most clauses in a Boolean formula.

**Energy function**: Encode unsatisfied clauses as energy penalty
$$E(x) = \\sum_{c \\in \\text{clauses}} \\mathbb{1}[c \\text{ unsatisfied by } x]$$

**Conventional approach**: Simulated annealing with WalkSAT-style moves.

**Thermodynamic model**: 
- Each variable is a p-bit
- Clause penalties become couplings
- Anneal temperature from high to low

**Interesting questions**:
- How does clause density affect mixing time?
- What annealing schedule works best?
- Where does hardware precision limit solution quality?

## Example Project: Boltzmann Machine Training

**Problem**: Train an RBM on MNIST digits.

**Energy function**: Standard RBM energy with visible/hidden units.

**Conventional approach**: CD-k on CPU/GPU.

**Thermodynamic model**:
- Visible and hidden units as p-bits
- Weights as programmed couplings
- Each CD step uses physical equilibration

**Interesting questions**:
- How many physical samples equal one MCMC step?
- What weight precision is needed for MNIST?
- Energy comparison: digital CD vs thermodynamic CD?

## Evaluation Criteria

A strong capstone will:

1. **Clear problem formulation** with explicit energy function
2. **Honest baseline** using reasonable conventional methods
3. **Realistic hardware model** with justified parameters
4. **Rigorous comparison** with appropriate metrics
5. **Critical analysis** of limitations and assumptions
6. **Reproducible implementation** with documented code

The goal is not to prove thermodynamic computing is always better—it's to understand precisely when and why it helps.`,
    example: {
      title: "Capstone Structure: Ising Model Ground State",
      problem: "Outline a capstone project finding ground states of random Ising models using simulated annealing vs thermodynamic hardware.",
      steps: [
        "**Step 1: Problem setup.** Generate random Ising instances with \\(N\\) spins, sparse connectivity, Gaussian couplings.\\[E(s) = -\\sum_{\\langle i,j \\rangle} J_{ij} s_i s_j, \\quad J_{ij} \\sim \\mathcal{N}(0, 1)\\]Vary \\(N \\in \\{50, 100, 200, 500, 1000\\}\\) and connectivity \\(k \\in \\{3, 6, \\text{all-to-all}\\}\\).",
        "**Step 2: Conventional baseline.** Implement simulated annealing in Python/NumPy. Annealing schedule: \\(T(t) = T_0 (1 - t/t_{\\text{max}})\\). Measure: sweeps to reach ground state (or best found energy), wall-clock time, estimated CPU energy.",
        "**Step 3: Hardware model.** Model a 1000-p-bit array: update rate 100 MHz, 8-bit weights, sparse connectivity matching problem graph. Mixing time: estimate from spectral gap. Energy: \\(10^{-18}\\) J per update (including overhead).",
        "**Step 4: Run comparison.** For each instance: (a) Run SA until energy stops improving, record sweeps and energy. (b) Simulate thermodynamic annealing with equivalent schedule, record updates and energy. Compare solution quality at equal wall-clock time.",
        "**Step 5: Analysis.** Plot: solution quality vs problem size, energy vs problem size, speedup vs connectivity. Identify where thermodynamic wins (large N, sparse graphs?) vs where conventional wins (small N, dense graphs?). Discuss precision limitations for instances with similar-energy configurations.",
      ],
      result: "A complete capstone includes the energy function formulation, baseline implementation, hardware model with realistic parameters, side-by-side comparison across problem sizes, and analysis identifying the crossover points where thermodynamic computing provides advantages.",
    },
    checkYourself: [
      "What makes a problem suitable for thermodynamic computing? Give criteria you would use to evaluate whether a new problem is a good fit.",
      "In comparing conventional and thermodynamic approaches, what metrics should you use? Why is it not enough to just compare wall-clock time?",
      "What assumptions in a thermodynamic hardware model are most likely to be optimistic? How would you stress-test your conclusions against more pessimistic assumptions?",
    ],
  },
];

export function getThermodynamicModule(slug: string): ThermodynamicModule | undefined {
  return thermodynamicModules.find((m) => m.slug === slug);
}

export function getThermodynamicModuleProblems(moduleRef: string): Problem[] {
  const problems = getProblemsForTrack("thermodynamic-computing");
  return problems.filter((p) => p.moduleRef === moduleRef);
}

export function getAllThermodynamicModuleSlugs(): string[] {
  return thermodynamicModules.map((m) => m.slug);
}
